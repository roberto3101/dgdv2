"""Mesh transplant preview — v2 with robust auto-framing.
"""
import bpy
import sys
from mathutils import Vector

HIKER       = 'C:/dgd-v2/public/sandia/models/hiker.glb'
BUSINESSMAN = 'C:/dgd-v2/scripts/character-candidates/quaternius-businessman.glb'
OUT         = 'C:/dgd-v2/scripts/character-candidates/transplant-preview.png'

NAVY   = (0.020, 0.030, 0.090, 1.0)
GOLD   = (0.906, 0.702, 0.400, 1.0)
CREAM  = (0.961, 0.937, 0.878, 1.0)
SKIN   = (0.85, 0.66, 0.50, 1.0)
HAIR   = (0.20, 0.14, 0.10, 1.0)
DARK   = (0.10, 0.10, 0.10, 1.0)

bpy.ops.wm.read_factory_settings(use_empty=True)

# === Hiker ===
print('Importing hiker…')
bpy.ops.import_scene.gltf(filepath=HIKER)
hiker_armature = next((o for o in bpy.data.objects if o.type == 'ARMATURE'), None)
print('Hiker armature:', hiker_armature.name, 'scale:', hiker_armature.scale, 'loc:', hiker_armature.location)

# Print armature world bbox
def world_bbox(objs):
    pts = []
    for o in objs:
        for v in o.bound_box:
            pts.append(o.matrix_world @ Vector(v))
    if not pts: return None, None
    mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    return mn, mx

# Delete original hiker mesh + mountain
hiker_meshes = [o for o in bpy.data.objects if o.type == 'MESH']
hiker_mn, hiker_mx = world_bbox(hiker_meshes)
print(f'Hiker meshes bbox: {hiker_mn} → {hiker_mx}')
hiker_height = (hiker_mx - hiker_mn).z if hiker_mn else 1.0
hiker_center = (hiker_mn + hiker_mx) * 0.5 if hiker_mn else Vector((0,0,0))
print(f'Hiker height (world): {hiker_height:.3f}, center: {hiker_center}')

for o in list(hiker_meshes):
    bpy.data.objects.remove(o, do_unlink=True)

# === Business Man ===
print('Importing Business Man…')
before = set(bpy.data.objects)
bpy.ops.import_scene.gltf(filepath=BUSINESSMAN)
imported = set(bpy.data.objects) - before
business_meshes    = [o for o in imported if o.type == 'MESH']
business_armatures = [o for o in imported if o.type == 'ARMATURE']
business_others    = [o for o in imported if o.type not in ('MESH','ARMATURE')]
print(f'Imported {len(business_meshes)} meshes, {len(business_armatures)} armatures')

b_mn, b_mx = world_bbox(business_meshes)
business_height = (b_mx - b_mn).z
print(f'Business Man bbox: {b_mn} → {b_mx}, height: {business_height:.3f}')

scale = hiker_height / business_height
print(f'Scale: {scale:.3f}')

# Detach meshes from business armature
for m in business_meshes:
    bpy.ops.object.select_all(action='DESELECT')
    m.select_set(True)
    bpy.context.view_layer.objects.active = m
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    for mod in list(m.modifiers):
        if mod.type == 'ARMATURE':
            m.modifiers.remove(mod)
    m.vertex_groups.clear()

# Delete business armature + extras
for o in business_armatures + business_others:
    bpy.data.objects.remove(o, do_unlink=True)

# Apply scale
for m in business_meshes:
    m.scale = (scale, scale, scale)
    bpy.ops.object.select_all(action='DESELECT')
    m.select_set(True)
    bpy.context.view_layer.objects.active = m
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

# Translate Business Man to overlap with hiker center
b_mn2, b_mx2 = world_bbox(business_meshes)
b_center2 = (b_mn2 + b_mx2) * 0.5
shift = hiker_center - b_center2
print(f'Shifting Business Man by {shift}')
for m in business_meshes:
    m.location += shift

# Bind to hiker armature with auto-weights
for m in business_meshes:
    bpy.ops.object.select_all(action='DESELECT')
    m.select_set(True)
    hiker_armature.select_set(True)
    bpy.context.view_layer.objects.active = hiker_armature
    bpy.ops.object.parent_set(type='ARMATURE_AUTO')

# === DGD Materials ===
def tint(name, color, m=0.1, r=0.5):
    mat = bpy.data.materials.get(name)
    if not mat: return
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get('Principled BSDF')
    if bsdf:
        bsdf.inputs['Base Color'].default_value = color
        bsdf.inputs['Metallic'].default_value = m
        bsdf.inputs['Roughness'].default_value = r

tint('Suit',     NAVY)
tint('Black',    DARK,  r=0.7)
tint('White',    CREAM)
tint('Tie',      GOLD,  m=0.7, r=0.3)
tint('Skin',     SKIN,  r=0.6)
tint('Hair',     HAIR)
tint('Eyebrows', HAIR)
tint('Eye',      (0.05,0.05,0.05,1), r=0.2)

# === Pose ===
scene = bpy.context.scene
scene.frame_set(30)

# Compute pose-deformed bbox using evaluated mesh
deps = bpy.context.evaluated_depsgraph_get()
pose_pts = []
for m in business_meshes:
    eval_obj = m.evaluated_get(deps)
    eval_mesh = eval_obj.to_mesh()
    for v in eval_mesh.vertices:
        pose_pts.append(eval_obj.matrix_world @ v.co)
    eval_obj.to_mesh_clear()

if pose_pts:
    pose_mn = Vector((min(p.x for p in pose_pts), min(p.y for p in pose_pts), min(p.z for p in pose_pts)))
    pose_mx = Vector((max(p.x for p in pose_pts), max(p.y for p in pose_pts), max(p.z for p in pose_pts)))
    pose_center = (pose_mn + pose_mx) * 0.5
    pose_size = pose_mx - pose_mn
    max_dim = max(pose_size.x, pose_size.y, pose_size.z)
    print(f'Posed bbox: {pose_mn} → {pose_mx}, max_dim: {max_dim:.3f}')
else:
    pose_center = hiker_center
    max_dim = hiker_height

# === Camera with explicit framing ===
cam_data = bpy.data.cameras.new('cam')
cam_data.lens = 50
cam_obj  = bpy.data.objects.new('cam', cam_data)
scene.collection.objects.link(cam_obj)
dist = max_dim * 2.0
cam_obj.location = (pose_center.x + dist*0.7, pose_center.y - dist*0.9, pose_center.z + max_dim*0.1)
direction = pose_center - cam_obj.location
cam_obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
scene.camera = cam_obj
print(f'Cam at {cam_obj.location}, looking at {pose_center}')

# === Lighting ===
def add_light(name, kind, loc, energy, color=(1,1,1), size=2):
    data = bpy.data.lights.new(name, kind)
    data.energy = energy
    data.color = color
    if hasattr(data, 'size'): data.size = size
    obj = bpy.data.objects.new(name, data)
    obj.location = loc
    scene.collection.objects.link(obj)
    direction = pose_center - obj.location
    obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
    return obj

add_light('key',  'AREA', (pose_center.x + max_dim*2, pose_center.y - max_dim*2, pose_center.z + max_dim*2),
          energy=max_dim*max_dim*500, color=(1.0, 0.85, 0.55), size=max_dim)
add_light('fill', 'AREA', (pose_center.x - max_dim*2, pose_center.y - max_dim, pose_center.z + max_dim*0.5),
          energy=max_dim*max_dim*100, color=(0.6, 0.7, 1.0), size=max_dim)
add_light('rim',  'AREA', (pose_center.x, pose_center.y + max_dim*2, pose_center.z + max_dim*2),
          energy=max_dim*max_dim*300, color=(1.0, 0.7, 0.4), size=max_dim)

# World
scene.world = bpy.data.worlds.new('w')
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes.get('Background')
if bg:
    bg.inputs[0].default_value = (0.020, 0.025, 0.045, 1)
    bg.inputs[1].default_value = 0.5

# Render
engines = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in engines else 'BLENDER_EEVEE'
scene.render.resolution_x = 900
scene.render.resolution_y = 1100
scene.render.filepath = OUT
scene.render.image_settings.file_format = 'PNG'

print('Rendering…')
bpy.ops.render.render(write_still=True)
print(f'DONE -> {OUT}')
