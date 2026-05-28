"""Render the hero scene (hiker + mountain) in Blender with material params from CLI.
Mimics Three.js setup from Canvas.BPYIbQDw.js:
  - spotLight at [-14, 0.55, -0.5], color gold[400] #facc15, intensity 1200, penumbra 0.4, angle 0.15
  - fog: color gold[400], near=2, far=6
  - bloom postprocessing (lumThreshold 0.3, smoothing 0.5, intensity 1)
  - camera fov=50
  - group scale 1.4, position [~0.6, -0.6, 1.7], rotation [-.2, -.2, -.55]
  - hiker child rotation [Math.PI/2, 0, -Math.PI/2], scale 0.01
  - mountain child rotation [0, Math.PI/2, 0]

Usage:
  blender --background --python hero-iterate.py -- <params.json> <out.png>

params.json schema:
  {
    "hiker":    {"color":"#facc15","metalness":0,"roughness":1,"emissive":"#000000","emissiveIntensity":0},
    "mountain": {"color":"#facc15","metalness":0,"roughness":1,"emissive":"#facc15","emissiveIntensity":1},
    "frame": 30
  }
"""
import bpy
import sys
import json
import math
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:]
params_path = argv[0]
out_path    = argv[1]

with open(params_path) as f:
    p = json.load(f)

HIKER_GLB = 'C:/dgd-v2/public/sandia/models/hiker.glb'

def hex_to_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) / 255.0 for i in (0,2,4))

def srgb_to_linear(c):
    return tuple((x / 12.92 if x <= 0.04045 else ((x + 0.055)/1.055) ** 2.4) for x in c)

def color_for_bsdf(hex_str):
    rgb = hex_to_rgb(hex_str)
    lin = srgb_to_linear(rgb)
    return (*lin, 1.0)

# === Reset ===
bpy.ops.wm.read_factory_settings(use_empty=True)

# === Import hiker (contains hiker mesh + mountain.001 mesh + armature + climbing anim) ===
bpy.ops.import_scene.gltf(filepath=HIKER_GLB)

armature = next((o for o in bpy.data.objects if o.type == 'ARMATURE'), None)
hiker_mesh    = next((o for o in bpy.data.objects if o.type == 'MESH' and 'hiker' in o.name.lower()), None)
mountain_mesh = next((o for o in bpy.data.objects if o.type == 'MESH' and 'mountain' in o.name.lower()), None)

print(f'Armature: {armature.name if armature else "NONE"}')
print(f'Hiker mesh: {hiker_mesh.name if hiker_mesh else "NONE"}')
print(f'Mountain mesh: {mountain_mesh.name if mountain_mesh else "NONE"}')

# === Apply transforms matching Three.js group hierarchy ===
# Three.js does: group(scale=1.4, pos=[O*.9,-.6,1.7], rot=[-.2,-.2,-.55])
#   -> inner group(rot=[PI/2, 0, -PI/2], scale=.01)  (hiker)
#   -> inner group(rot=[0, PI/2, 0])                  (mountain)
# But since the GLB already has its own armature transforms, we don't need to replicate the inner-group rot.
# We'll just place the armature at world origin and use a camera positioned to match the visual.

# === Set animation frame ===
scene = bpy.context.scene
frame = int(p.get('frame', 30))
scene.frame_set(frame)

# === Apply materials ===
def make_material(name, params):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(bsdf.outputs[0], out.inputs[0])
    bsdf.inputs['Base Color'].default_value = color_for_bsdf(params.get('color', '#ffffff'))
    bsdf.inputs['Metallic'].default_value   = float(params.get('metalness', 0))
    bsdf.inputs['Roughness'].default_value  = float(params.get('roughness', 1))
    # Emissive
    em_col = color_for_bsdf(params.get('emissive', '#000000'))
    em_int = float(params.get('emissiveIntensity', 0))
    # In Principled BSDF: 'Emission Color' + 'Emission Strength'
    if 'Emission Color' in bsdf.inputs:
        bsdf.inputs['Emission Color'].default_value = em_col
        bsdf.inputs['Emission Strength'].default_value = em_int
    elif 'Emission' in bsdf.inputs:
        # Older Blender API
        scaled = tuple(c * em_int for c in em_col[:3]) + (1.0,)
        bsdf.inputs['Emission'].default_value = scaled
    return mat

hiker_mat = make_material('HiKERmat', p.get('hiker', {}))
mtn_mat   = make_material('MOUNTmat', p.get('mountain', {}))

if hiker_mesh:
    hiker_mesh.data.materials.clear()
    hiker_mesh.data.materials.append(hiker_mat)
if mountain_mesh:
    mountain_mesh.data.materials.clear()
    mountain_mesh.data.materials.append(mtn_mat)

# === Light: warm gold spotlight matching Three.js ===
# Three.js: position [-14, 0.55, -0.5], color #facc15, intensity 1200, angle 0.15 (rad), penumbra 0.4
# Note: Three.js intensity uses different units than Blender. We approximate.
GOLD = color_for_bsdf('#facc15')

spot_data = bpy.data.lights.new('spot', 'SPOT')
spot_data.energy = 4000   # tuned empirically for similar look
spot_data.color = GOLD[:3]
spot_data.spot_size = 0.6   # ~angle*2*4 (Three.js angle 0.15 is half-angle in rad ~8.6°)
spot_data.spot_blend = 0.4  # penumbra
spot_data.shadow_soft_size = 0.5
spot_obj = bpy.data.objects.new('spot', spot_data)
spot_obj.location = (-14, -0.5, 0.55)  # Three.js [x, z=up_in_threejs] → Blender [x, y_depth, z_up]
# Actually Three.js uses Y-up. To convert to Blender Z-up: (x_threejs, -z_threejs, y_threejs)
# Three.js pos: [-14, 0.55, -0.5] → Blender pos: (-14, 0.5, 0.55)
spot_obj.location = (-14, 0.5, 0.55)
# Aim at scene origin (0,0,0) area where hiker is
direction = Vector((0, 0, 0)) - Vector(spot_obj.location)
spot_obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
scene.collection.objects.link(spot_obj)

# Ambient (very low — Three.js scene relies on the spotlight + bloom)
amb = bpy.data.lights.new('amb', 'SUN')
amb.energy = 0.4
amb.color = (1.0, 0.85, 0.55)
amb_obj = bpy.data.objects.new('amb', amb)
amb_obj.rotation_euler = (math.radians(45), math.radians(30), 0)
scene.collection.objects.link(amb_obj)

# === Camera matching Three.js fov=50 ===
cam_data = bpy.data.cameras.new('cam')
cam_data.lens_unit = 'FOV'
cam_data.angle = math.radians(50)
cam_obj = bpy.data.objects.new('cam', cam_data)

# Frame the hiker+mountain. Pose-eval bbox.
deps = bpy.context.evaluated_depsgraph_get()
pts = []
for m in [hiker_mesh, mountain_mesh]:
    if not m: continue
    em = m.evaluated_get(deps).to_mesh()
    for v in em.vertices:
        pts.append(m.matrix_world @ v.co)
    m.evaluated_get(deps).to_mesh_clear()
if pts:
    mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    center = (mn + mx) * 0.5
    size = mx - mn
    max_dim = max(size.x, size.y, size.z)
else:
    center = Vector((0,0,0))
    max_dim = 5

dist = max_dim * 1.3
cam_obj.location = (center.x + dist*0.5, center.y - dist*1.1, center.z + max_dim*0.05)
direction = center - Vector(cam_obj.location)
cam_obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
scene.collection.objects.link(cam_obj)
scene.camera = cam_obj
print(f'Bbox center: {center}, max_dim: {max_dim:.2f}, cam: {cam_obj.location}')

# === World: dark backdrop (Three.js bg is transparent over the page bg which is dark navy) ===
scene.world = bpy.data.worlds.new('w')
scene.world.use_nodes = True
bg = scene.world.node_tree.nodes.get('Background')
if bg:
    bg.inputs[0].default_value = (0.04, 0.045, 0.07, 1)
    bg.inputs[1].default_value = 0.15

# === Fog: gold tint via volume scatter in world (cheap approximation) ===
# Skip volume fog (slow) — gold tint baked via slight emissive ambient

# === EEVEE settings ===
engines = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in engines else 'BLENDER_EEVEE'
scene.render.resolution_x = 900
scene.render.resolution_y = 700
scene.render.filepath = out_path
scene.render.image_settings.file_format = 'PNG'

# Enable bloom (Three.js uses bloom postprocess)
if hasattr(scene, 'eevee'):
    e = scene.eevee
    e.taa_render_samples = 64
    # Bloom (deprecated in 5.x EEVEE Next, but try)
    if hasattr(e, 'use_bloom'):
        e.use_bloom = True
        e.bloom_threshold = 0.3
        e.bloom_intensity = 0.6

# Color management: Filmic for similar tone-mapping to Three.js
scene.view_settings.view_transform = 'AgX' if 'AgX' in [t.identifier for t in bpy.types.ColorManagedViewSettings.bl_rna.properties['view_transform'].enum_items] else 'Filmic'
scene.view_settings.look = 'AgX - Base Contrast' if 'AgX - Base Contrast' in [l.identifier for l in bpy.types.ColorManagedViewSettings.bl_rna.properties['look'].enum_items] else 'None'

print(f'Rendering with params: {json.dumps(p, indent=2)}')
bpy.ops.render.render(write_still=True)
print(f'DONE -> {out_path}')
