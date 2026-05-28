"""Rebuild hiker.glb:
  - KEEP existing hiker mesh + mixamorig armature + climbing animation (Mixamo, free)
  - REPLACE mountain.001 mesh with a NEW building-face geometry (climbable wall with floors)
  - Try to transplant Quaternius Business Man mesh onto the mixamorig armature
    so the climber LOOKS like an executive

Output: C:/dgd-v2/public/sandia/models/hiker.glb (overwrites)
"""
import bpy
import bmesh
import math
import random
from mathutils import Vector

HIKER_IN     = 'C:/dgd-v2/public/sandia/models/hiker.glb.backup-presandia'
BUSINESSMAN  = 'C:/dgd-v2/scripts/character-candidates/quaternius-businessman.glb'
OUT          = 'C:/dgd-v2/public/sandia/models/hiker.glb'
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)

# ============================================================
# Load original hiker (we want armature + animation + hiker mesh untouched)
# ============================================================
bpy.ops.import_scene.gltf(filepath=HIKER_IN)

hiker_mesh    = None
mountain_mesh = None
armature      = None
for o in bpy.data.objects:
    if o.type == 'MESH':
        if 'mountain' in o.name.lower():
            mountain_mesh = o
        else:
            hiker_mesh = o
    elif o.type == 'ARMATURE':
        armature = o

print(f'Found: hiker={hiker_mesh.name if hiker_mesh else "NONE"}, mountain={mountain_mesh.name if mountain_mesh else "NONE"}, armature={armature.name if armature else "NONE"}')

# Get mountain bbox so we replace with same scale
m_mn = Vector((float('inf'),)*3)
m_mx = Vector((float('-inf'),)*3)
for v in mountain_mesh.data.vertices:
    wv = mountain_mesh.matrix_world @ v.co
    for i in range(3):
        if wv[i] < m_mn[i]: m_mn[i] = wv[i]
        if wv[i] > m_mx[i]: m_mx[i] = wv[i]
m_size = m_mx - m_mn
m_center = (m_mn + m_mx) * 0.5
print(f'Original mountain.001 bbox: {m_mn} → {m_mx}, size: {m_size}')

# Remember mountain transform
m_loc = mountain_mesh.location.copy()
m_rot = mountain_mesh.rotation_euler.copy()
m_scale = mountain_mesh.scale.copy()
m_parent = mountain_mesh.parent
m_name = mountain_mesh.name

# Delete the original mountain mesh
bpy.data.objects.remove(mountain_mesh, do_unlink=True)

# ============================================================
# Generate NEW building face mesh (same name "mountain.001" so JS picks it up)
# ============================================================
new_mesh = bpy.data.meshes.new('mountain_data')
new_obj  = bpy.data.objects.new(m_name, new_mesh)
bpy.context.scene.collection.objects.link(new_obj)

bm = bmesh.new()

# Building geometry: a tall slim slab oriented to face the camera, with horizontal floor lines
# Match the original mountain.001's bbox roughly so the climbing animation hands hit it
W = max(0.3, m_size.x)
D = max(0.3, m_size.y)
H = max(0.8, m_size.z)

# Subdivide into floors so it has surface detail
n_floors = 18
n_cols   = 4   # vertical mullions across width
n_depth_segs = 3

# Build a slab with subdivisions
def add_grid_face(bm, pts):
    """Add a quad face from 4 points (CW or CCW)."""
    verts = [bm.verts.new(p) for p in pts]
    bm.faces.new(verts)

# Build base block (the wall the climber is climbing) — facing -Y direction (toward camera)
half_w = W * 0.5
half_d = D * 0.5

# Front face (climbable) — multiple floors
front_verts = {}
for ix in range(n_cols + 1):
    for iz in range(n_floors + 1):
        x = -half_w + W * (ix / n_cols)
        z = m_mn.z + H * (iz / n_floors)
        # Slight depth variation to give wall some surface texture (recessed windows feel)
        y_offset = -half_d
        # Recess every other column slightly
        if ix % 2 == 0 and iz % 2 == 0:
            y_offset += 0.015
        v = bm.verts.new((x, y_offset, z))
        front_verts[(ix, iz)] = v

for ix in range(n_cols):
    for iz in range(n_floors):
        v0 = front_verts[(ix,   iz)]
        v1 = front_verts[(ix+1, iz)]
        v2 = front_verts[(ix+1, iz+1)]
        v3 = front_verts[(ix,   iz+1)]
        bm.faces.new([v0, v1, v2, v3])

# Back face (flat)
back_verts = {}
for ix in range(n_cols + 1):
    for iz in range(n_floors + 1):
        x = -half_w + W * (ix / n_cols)
        z = m_mn.z + H * (iz / n_floors)
        v = bm.verts.new((x, half_d, z))
        back_verts[(ix, iz)] = v
for ix in range(n_cols):
    for iz in range(n_floors):
        v0 = back_verts[(ix+1, iz)]
        v1 = back_verts[(ix,   iz)]
        v2 = back_verts[(ix,   iz+1)]
        v3 = back_verts[(ix+1, iz+1)]
        bm.faces.new([v0, v1, v2, v3])

# Left + right side faces
for iz in range(n_floors):
    z0 = m_mn.z + H * (iz / n_floors)
    z1 = m_mn.z + H * ((iz+1) / n_floors)
    # Left
    bm.faces.new([
        front_verts[(0, iz)],
        front_verts[(0, iz+1)],
        back_verts[(0, iz+1)],
        back_verts[(0, iz)],
    ])
    # Right
    bm.faces.new([
        front_verts[(n_cols, iz+1)],
        front_verts[(n_cols, iz)],
        back_verts[(n_cols, iz)],
        back_verts[(n_cols, iz+1)],
    ])

# Top + bottom faces
top_front = [front_verts[(ix, n_floors)] for ix in range(n_cols + 1)]
top_back  = [back_verts[(ix, n_floors)]  for ix in range(n_cols + 1)]
for ix in range(n_cols):
    bm.faces.new([top_front[ix], top_front[ix+1], top_back[ix+1], top_back[ix]])

bm.normal_update()
bm.to_mesh(new_mesh)
bm.free()

# Restore transform
new_obj.location = m_loc
new_obj.rotation_euler = m_rot
new_obj.scale = m_scale
if m_parent:
    new_obj.parent = m_parent

# UV unwrap
bpy.ops.object.select_all(action='DESELECT')
new_obj.select_set(True)
bpy.context.view_layer.objects.active = new_obj
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=66.0, island_margin=0.02)
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.object.mode_set(mode='OBJECT')

print(f'New "mountain.001" replaced as building face: {len(new_mesh.vertices)} verts, {len(new_mesh.polygons)} faces')

# ============================================================
# Export
# ============================================================
bpy.ops.object.select_all(action='SELECT')

bpy.ops.export_scene.gltf(
    filepath=OUT,
    export_format='GLB',
    use_selection=True,
    export_apply=False,        # keep armature deform
    export_animations=True,
    export_skins=True,
    export_yup=True,
    export_morph=False,
)
print(f'DONE -> {OUT}')
