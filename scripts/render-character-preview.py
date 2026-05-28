"""Render a quick EEVEE preview of a candidate GLB character.
Usage: blender --background --python render-character-preview.py -- <input.glb> <output.png>
"""
import bpy
import sys
import math

argv = sys.argv[sys.argv.index('--') + 1:]
glb_path = argv[0]
out_path = argv[1]

# Reset
bpy.ops.wm.read_factory_settings(use_empty=True)

# Import GLB
bpy.ops.import_scene.gltf(filepath=glb_path)

# Frame the imported objects
bpy.ops.object.select_all(action='SELECT')
mesh_objs = [o for o in bpy.data.objects if o.type == 'MESH']
if not mesh_objs:
    print("ERROR: no mesh imported")
    sys.exit(1)

# Center pivot, get bbox
import mathutils
min_co = mathutils.Vector((float('inf'),)*3)
max_co = mathutils.Vector((float('-inf'),)*3)
for obj in mesh_objs:
    for v in obj.bound_box:
        wv = obj.matrix_world @ mathutils.Vector(v)
        for i in range(3):
            if wv[i] < min_co[i]: min_co[i] = wv[i]
            if wv[i] > max_co[i]: max_co[i] = wv[i]
center = (min_co + max_co) * 0.5
size = max_co - min_co
max_dim = max(size.x, size.y, size.z)

# Camera (3/4 angle from front-right, slightly above)
cam_data = bpy.data.cameras.new('cam')
cam_obj = bpy.data.objects.new('cam', cam_data)
bpy.context.scene.collection.objects.link(cam_obj)
dist = max_dim * 2.2
cam_obj.location = (center.x + dist * 0.7, center.y - dist * 0.9, center.z + max_dim * 0.4)
# Point camera at center
import math
direction = center - cam_obj.location
rot_quat = direction.to_track_quat('-Z', 'Y')
cam_obj.rotation_euler = rot_quat.to_euler()
bpy.context.scene.camera = cam_obj

# Lights: 3-point setup
def add_light(name, kind, loc, energy, color=(1,1,1)):
    data = bpy.data.lights.new(name, kind)
    data.energy = energy
    data.color = color
    obj = bpy.data.objects.new(name, data)
    obj.location = loc
    bpy.context.scene.collection.objects.link(obj)
    return obj

add_light('key', 'AREA', (center.x + max_dim*2, center.y - max_dim*2, center.z + max_dim*2), 1200, (1.0, 0.92, 0.72))
add_light('fill', 'AREA', (center.x - max_dim*2, center.y - max_dim, center.z + max_dim), 400, (0.6, 0.7, 1.0))
add_light('rim', 'AREA', (center.x, center.y + max_dim*2, center.z + max_dim*2), 800, (1.0, 0.85, 0.55))

# Background dark
bpy.context.scene.world = bpy.data.worlds.new('w')
bpy.context.scene.world.use_nodes = True
bg = bpy.context.scene.world.node_tree.nodes.get('Background')
if bg:
    bg.inputs[0].default_value = (0.05, 0.05, 0.07, 1)
    bg.inputs[1].default_value = 0.3

# Render settings
scene = bpy.context.scene
scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE'
scene.render.resolution_x = 800
scene.render.resolution_y = 800
scene.render.filepath = out_path
scene.render.image_settings.file_format = 'PNG'
scene.render.film_transparent = False

# Render
bpy.ops.render.render(write_still=True)
print(f"DONE -> {out_path}")
