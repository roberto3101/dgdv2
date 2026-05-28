"""Render Business Man with DGD palette in a climbing-like pose.
Uses the character's own rig so the preview is faithful to what the mesh
actually looks like. Real production will use Mixamo Upload Character to
get him onto the mixamorig rig with the climbing animation.
"""
import bpy
from mathutils import Vector
import math

BUSINESSMAN = 'C:/dgd-v2/scripts/character-candidates/quaternius-businessman.glb'
OUT         = 'C:/dgd-v2/scripts/character-candidates/businessman-dgd-preview.png'

NAVY    = (0.020, 0.030, 0.090, 1.0)
GOLD    = (0.906, 0.702, 0.400, 1.0)
CREAM   = (0.961, 0.937, 0.878, 1.0)
SKIN    = (0.85, 0.66, 0.50, 1.0)
HAIR    = (0.20, 0.14, 0.10, 1.0)
DARK    = (0.10, 0.10, 0.10, 1.0)

bpy.ops.wm.read_factory_settings(use_empty=True)

# Import
print('Importing Business Man…')
bpy.ops.import_scene.gltf(filepath=BUSINESSMAN)

armature = next((o for o in bpy.data.objects if o.type == 'ARMATURE'), None)
meshes   = [o for o in bpy.data.objects if o.type == 'MESH']
print(f'Armature: {armature.name if armature else "NONE"}')
print(f'Meshes: {[m.name for m in meshes]}')

# Use "Interact" animation (frame 15 — character reaching up, similar to climbing)
scene = bpy.context.scene
if armature and armature.animation_data:
    # Find Interact action
    interact_action = None
    for action in bpy.data.actions:
        if 'Interact' in action.name:
            interact_action = action
            break
    if interact_action:
        armature.animation_data.action = interact_action
        scene.frame_set(15)
        print(f'Applied animation "{interact_action.name}" frame 15')
    else:
        # Manual pose: raise right arm up (climbing pose)
        bpy.context.view_layer.objects.active = armature
        bpy.ops.object.mode_set(mode='POSE')
        # Right arm reach up
        for bone_name in ['UpperArm_R', 'arm_R_upper', 'Shoulder_R']:
            b = armature.pose.bones.get(bone_name)
            if b:
                b.rotation_mode = 'XYZ'
                b.rotation_euler = (math.radians(-120), 0, 0)
        bpy.ops.object.mode_set(mode='OBJECT')

# DGD materials
def tint(name, color, m=0.1, r=0.5):
    mat = bpy.data.materials.get(name)
    if not mat: return
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get('Principled BSDF')
    if bsdf:
        bsdf.inputs['Base Color'].default_value = color
        bsdf.inputs['Metallic'].default_value = m
        bsdf.inputs['Roughness'].default_value = r

tint('Suit',     NAVY,  m=0.05, r=0.45)
tint('Black',    DARK,  m=0.0,  r=0.7)
tint('White',    CREAM, m=0.0,  r=0.5)
tint('Tie',      GOLD,  m=0.7,  r=0.25)
tint('Skin',     SKIN,  m=0.0,  r=0.6)
tint('Hair',     HAIR,  m=0.0,  r=0.45)
tint('Eyebrows', HAIR)
tint('Eye',      (0.05,0.05,0.05,1), r=0.2)

# Compute pose bbox to frame camera
deps = bpy.context.evaluated_depsgraph_get()
pts = []
for m in meshes:
    eobj = m.evaluated_get(deps)
    emesh = eobj.to_mesh()
    for v in emesh.vertices:
        pts.append(eobj.matrix_world @ v.co)
    eobj.to_mesh_clear()
mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
center = (mn + mx) * 0.5
size = mx - mn
max_dim = max(size.x, size.y, size.z)
print(f'Bbox: {mn} → {mx}, max_dim={max_dim:.3f}, center={center}')

# Camera 3/4 angle
cam_data = bpy.data.cameras.new('cam')
cam_data.lens = 60
cam_obj  = bpy.data.objects.new('cam', cam_data)
scene.collection.objects.link(cam_obj)
dist = max_dim * 1.4
cam_obj.location = (center.x + dist*0.7, center.y - dist*0.95, center.z + max_dim*0.1)
direction = center - cam_obj.location
cam_obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
scene.camera = cam_obj

# Lighting matching hero (warm gold key + cool fill + warm rim)
def add_light(name, kind, loc, energy, color=(1,1,1), size=2):
    data = bpy.data.lights.new(name, kind)
    data.energy = energy
    data.color = color
    if hasattr(data, 'size'): data.size = size
    obj = bpy.data.objects.new(name, data)
    obj.location = loc
    scene.collection.objects.link(obj)
    direction = center - obj.location
    obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
    return obj

add_light('key',  'AREA', (center.x + max_dim*1.8, center.y - max_dim*1.8, center.z + max_dim*1.5),
          energy=300, color=(1.0, 0.82, 0.50), size=max_dim*0.8)
add_light('fill', 'AREA', (center.x - max_dim*1.5, center.y - max_dim*0.5, center.z + max_dim*0.3),
          energy=80,  color=(0.55, 0.65, 0.95), size=max_dim*0.8)
add_light('rim',  'AREA', (center.x + max_dim*0.3, center.y + max_dim*1.5, center.z + max_dim*1.3),
          energy=200, color=(1.0, 0.7, 0.35), size=max_dim*0.8)

# Dark navy world
scene.world = bpy.data.worlds.new('w')
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes.get('Background')
if bg:
    bg.inputs[0].default_value = (0.015, 0.020, 0.040, 1)
    bg.inputs[1].default_value = 0.4

# Render
engines = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in engines else 'BLENDER_EEVEE'
scene.render.resolution_x = 900
scene.render.resolution_y = 1200
scene.render.filepath = OUT
scene.render.image_settings.file_format = 'PNG'
scene.eevee.taa_render_samples = 64

print('Rendering…')
bpy.ops.render.render(write_still=True)
print(f'DONE -> {OUT}')
