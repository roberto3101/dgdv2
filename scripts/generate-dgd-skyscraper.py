"""Generate mountain.glb replacement: a DGD-branded low-poly skyscraper scene.

Original Sandia mountain.glb has 4 meshes the JS reads by name:
  - LandscapeFarAway   → distant background (far horizon)
  - LandscapeDetailed  → close-up detailed surface (with smear effect)
  - Landscape          → medium foreground (with shader fog)
  - LandscapeEdge      → outline/edge mask

We rebuild these as a stylized skyscraper district.
All geometry is 100% original (procedural in Blender).

Output: C:/dgd-v2/public/sandia/models/mountain.glb
"""
import bpy
import bmesh
import math
import random
from mathutils import Vector

OUT = 'C:/dgd-v2/public/sandia/models/mountain.glb'
random.seed(42)  # reproducible

# Reset
bpy.ops.wm.read_factory_settings(use_empty=True)

# ============================================================
# Helpers
# ============================================================
def new_mesh(name):
    m = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, m)
    bpy.context.scene.collection.objects.link(obj)
    return obj, m

def bm_to_mesh(bm, mesh):
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()

def add_building(bm, x, y, base_w, base_d, height, taper=0.85, floors=12,
                 step_at=None, mullion_inset=0.04):
    """Add a stylized skyscraper to the bmesh.
    - x, y: ground center position
    - base_w, base_d: width and depth at ground
    - height: total height
    - taper: top size ratio (0.85 = top is 85% of base)
    - floors: number of horizontal divisions (window bands)
    - step_at: optional fraction (0..1) where building tapers in
    """
    # Base box
    half_w = base_w * 0.5
    half_d = base_d * 0.5
    top_w  = base_w * taper * 0.5
    top_d  = base_d * taper * 0.5

    # If step_at is set, two segments: lower full-width, upper tapered
    if step_at is None:
        # Single tapered tower
        bottom = [
            (x - half_w, y - half_d, 0),
            (x + half_w, y - half_d, 0),
            (x + half_w, y + half_d, 0),
            (x - half_w, y + half_d, 0),
        ]
        top = [
            (x - top_w, y - top_d, height),
            (x + top_w, y - top_d, height),
            (x + top_w, y + top_d, height),
            (x - top_w, y + top_d, height),
        ]
        verts_b = [bm.verts.new(p) for p in bottom]
        verts_t = [bm.verts.new(p) for p in top]
        # Side faces
        for i in range(4):
            j = (i + 1) % 4
            bm.faces.new([verts_b[i], verts_b[j], verts_t[j], verts_t[i]])
        # Top face
        bm.faces.new(verts_t)
    else:
        # Two-segment: lower box + upper tapered
        step_h = height * step_at
        bottom = [(x - half_w, y - half_d, 0), (x + half_w, y - half_d, 0),
                  (x + half_w, y + half_d, 0), (x - half_w, y + half_d, 0)]
        step = [(x - half_w, y - half_d, step_h), (x + half_w, y - half_d, step_h),
                (x + half_w, y + half_d, step_h), (x - half_w, y + half_d, step_h)]
        # Step has setback on the upper portion
        setback = 0.85
        upper_half_w = half_w * setback
        upper_half_d = half_d * setback
        step_inner = [(x - upper_half_w, y - upper_half_d, step_h),
                      (x + upper_half_w, y - upper_half_d, step_h),
                      (x + upper_half_w, y + upper_half_d, step_h),
                      (x - upper_half_w, y + upper_half_d, step_h)]
        top = [(x - top_w, y - top_d, height), (x + top_w, y - top_d, height),
               (x + top_w, y + top_d, height), (x - top_w, y + top_d, height)]
        vb = [bm.verts.new(p) for p in bottom]
        vs = [bm.verts.new(p) for p in step]
        vsi = [bm.verts.new(p) for p in step_inner]
        vt = [bm.verts.new(p) for p in top]
        # Lower box sides
        for i in range(4):
            j = (i + 1) % 4
            bm.faces.new([vb[i], vb[j], vs[j], vs[i]])
        # Step ring (between vs and vsi at same z)
        for i in range(4):
            j = (i + 1) % 4
            bm.faces.new([vs[i], vs[j], vsi[j], vsi[i]])
        # Upper tower sides
        for i in range(4):
            j = (i + 1) % 4
            bm.faces.new([vsi[i], vsi[j], vt[j], vt[i]])
        # Top
        bm.faces.new(vt)

# ============================================================
# Build LandscapeDetailed: close-up tower (the climbable face)
# ============================================================
detailed_obj, detailed_mesh = new_mesh('LandscapeDetailed')
bm = bmesh.new()

# A tall slim skyscraper with stepped setbacks (Art Deco / NYC style)
# Camera looks at this from ~3/4 angle, climbing animation grips its surface
# Scale ratio similar to original mountain (height ~1, depth ~1)
H = 1.0
W = 0.55
D = 0.55

# Floors with mullion grid — extrude segments to give texture for the JS scanner shader
# Build as stacked tapered boxes with subtle horizontal break lines
segments = 18
for i in range(segments):
    seg_z0 = H * (i / segments)
    seg_z1 = H * ((i + 1) / segments)
    # Taper: width decreases slightly with height
    t0 = 1.0 - 0.18 * (i / segments)
    t1 = 1.0 - 0.18 * ((i + 1) / segments)
    half_w0 = W * 0.5 * t0
    half_d0 = D * 0.5 * t0
    half_w1 = W * 0.5 * t1
    half_d1 = D * 0.5 * t1
    bottom = [
        bm.verts.new((-half_w0, -half_d0, seg_z0)),
        bm.verts.new(( half_w0, -half_d0, seg_z0)),
        bm.verts.new(( half_w0,  half_d0, seg_z0)),
        bm.verts.new((-half_w0,  half_d0, seg_z0)),
    ]
    top = [
        bm.verts.new((-half_w1, -half_d1, seg_z1)),
        bm.verts.new(( half_w1, -half_d1, seg_z1)),
        bm.verts.new(( half_w1,  half_d1, seg_z1)),
        bm.verts.new((-half_w1,  half_d1, seg_z1)),
    ]
    for j in range(4):
        k = (j + 1) % 4
        bm.faces.new([bottom[j], bottom[k], top[k], top[j]])

# Spire on top
spire_base_z = H
spire_h = 0.18
spire_base_size = W * 0.18
sb = [
    bm.verts.new((-spire_base_size, -spire_base_size, spire_base_z)),
    bm.verts.new(( spire_base_size, -spire_base_size, spire_base_z)),
    bm.verts.new(( spire_base_size,  spire_base_size, spire_base_z)),
    bm.verts.new((-spire_base_size,  spire_base_size, spire_base_z)),
]
tip = bm.verts.new((0, 0, spire_base_z + spire_h))
for j in range(4):
    k = (j + 1) % 4
    bm.faces.new([sb[j], sb[k], tip])

# Cap base of building
bm.verts.ensure_lookup_table()
# (skip the cap for simplicity — bottom is hidden)

bm_to_mesh(bm, detailed_mesh)

# ============================================================
# Build Landscape: medium-distance same tower geometry (slightly different scale)
# ============================================================
landscape_obj, landscape_mesh = new_mesh('Landscape')
bm = bmesh.new()
# Reuse same tower style but smaller
for i in range(segments):
    seg_z0 = H * (i / segments)
    seg_z1 = H * ((i + 1) / segments)
    t0 = 1.0 - 0.18 * (i / segments)
    t1 = 1.0 - 0.18 * ((i + 1) / segments)
    half_w0 = W * 0.5 * t0
    half_d0 = D * 0.5 * t0
    half_w1 = W * 0.5 * t1
    half_d1 = D * 0.5 * t1
    bottom = [bm.verts.new((-half_w0, -half_d0, seg_z0)), bm.verts.new((half_w0, -half_d0, seg_z0)),
              bm.verts.new((half_w0, half_d0, seg_z0)),    bm.verts.new((-half_w0, half_d0, seg_z0))]
    top = [bm.verts.new((-half_w1, -half_d1, seg_z1)),    bm.verts.new((half_w1, -half_d1, seg_z1)),
           bm.verts.new((half_w1, half_d1, seg_z1)),      bm.verts.new((-half_w1, half_d1, seg_z1))]
    for j in range(4):
        k = (j + 1) % 4
        bm.faces.new([bottom[j], bottom[k], top[k], top[j]])
# Add spire
sb = [bm.verts.new((-spire_base_size, -spire_base_size, H)),
      bm.verts.new(( spire_base_size, -spire_base_size, H)),
      bm.verts.new(( spire_base_size,  spire_base_size, H)),
      bm.verts.new((-spire_base_size,  spire_base_size, H))]
tip = bm.verts.new((0, 0, H + spire_h))
for j in range(4):
    k = (j + 1) % 4
    bm.faces.new([sb[j], sb[k], tip])
bm_to_mesh(bm, landscape_mesh)

# ============================================================
# Build LandscapeEdge: silhouette outline (slightly thicker)
# ============================================================
edge_obj, edge_mesh = new_mesh('LandscapeEdge')
bm = bmesh.new()
# Single block outline, slightly larger than the tower
edge_W = W * 1.02
edge_D = D * 1.02
for i in range(segments):
    seg_z0 = H * (i / segments)
    seg_z1 = H * ((i + 1) / segments)
    t0 = 1.0 - 0.18 * (i / segments)
    t1 = 1.0 - 0.18 * ((i + 1) / segments)
    half_w0 = edge_W * 0.5 * t0
    half_d0 = edge_D * 0.5 * t0
    half_w1 = edge_W * 0.5 * t1
    half_d1 = edge_D * 0.5 * t1
    bottom = [bm.verts.new((-half_w0, -half_d0, seg_z0)), bm.verts.new((half_w0, -half_d0, seg_z0)),
              bm.verts.new((half_w0, half_d0, seg_z0)),    bm.verts.new((-half_w0, half_d0, seg_z0))]
    top = [bm.verts.new((-half_w1, -half_d1, seg_z1)),    bm.verts.new((half_w1, -half_d1, seg_z1)),
           bm.verts.new((half_w1, half_d1, seg_z1)),      bm.verts.new((-half_w1, half_d1, seg_z1))]
    for j in range(4):
        k = (j + 1) % 4
        bm.faces.new([bottom[j], bottom[k], top[k], top[j]])
bm_to_mesh(bm, edge_mesh)

# ============================================================
# Build LandscapeFarAway: distant city skyline (multiple buildings)
# ============================================================
far_obj, far_mesh = new_mesh('LandscapeFarAway')
bm = bmesh.new()
# 7-10 buildings of varying heights and widths spread along x axis
n_buildings = 9
for i in range(n_buildings):
    bx = (i - n_buildings / 2) * 0.6 + random.uniform(-0.15, 0.15)
    by = random.uniform(-0.6, -0.2)  # in z=depth axis behind
    bw = random.uniform(0.18, 0.40)
    bd = random.uniform(0.18, 0.40)
    bh = random.uniform(0.45, 0.95)
    half_w = bw * 0.5
    half_d = bd * 0.5
    bottom = [bm.verts.new((bx - half_w, by - half_d, 0)),
              bm.verts.new((bx + half_w, by - half_d, 0)),
              bm.verts.new((bx + half_w, by + half_d, 0)),
              bm.verts.new((bx - half_w, by + half_d, 0))]
    top = [bm.verts.new((bx - half_w * 0.9, by - half_d * 0.9, bh)),
           bm.verts.new((bx + half_w * 0.9, by - half_d * 0.9, bh)),
           bm.verts.new((bx + half_w * 0.9, by + half_d * 0.9, bh)),
           bm.verts.new((bx - half_w * 0.9, by + half_d * 0.9, bh))]
    for j in range(4):
        k = (j + 1) % 4
        bm.faces.new([bottom[j], bottom[k], top[k], top[j]])
    bm.faces.new(top)
bm_to_mesh(bm, far_mesh)

# ============================================================
# UV unwrap all meshes — REQUIRED by Sandia shaders (raycast picks .uv from intersection)
# ============================================================
for obj in [detailed_obj, landscape_obj, edge_obj, far_obj]:
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=66.0, island_margin=0.02)
    bpy.ops.object.mode_set(mode='OBJECT')

# Recompute normals (also needed by lighting/shaders)
for obj in [detailed_obj, landscape_obj, edge_obj, far_obj]:
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode='OBJECT')

# ============================================================
# Export
# ============================================================
bpy.ops.object.select_all(action='DESELECT')
for o in [detailed_obj, landscape_obj, edge_obj, far_obj]:
    o.select_set(True)
bpy.context.view_layer.objects.active = detailed_obj

bpy.ops.export_scene.gltf(
    filepath=OUT,
    export_format='GLB',
    use_selection=True,
    export_apply=True,
    export_yup=True,
)
print(f'DONE -> {OUT}')
print(f'Meshes exported: LandscapeDetailed, Landscape, LandscapeEdge, LandscapeFarAway')
