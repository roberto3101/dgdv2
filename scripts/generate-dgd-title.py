# Blender headless script: generates sandia-title.glb that replaces PIXILA with
# "DGD" 3D text matching the original bounding box exactly.
#
# Target bounds (from original PIXILA model):
#   width  ≈ 1.81 (X: -0.88 → 0.93)
#   height ≈ 0.49 (Y: 0.00  → 0.49)
#   depth  ≈ 0.38 (Z: -0.10 → 0.28)
# Aspect ratio width/height ≈ 3.7  →  "DGD" alone has a similar ratio when
# the letters are tall and bold. We render only "DGD" in 3D (matches PIXILA
# proportions) and an HTML overlay handles "ENTERPRISE" smaller below.
#
# Mesh names MUST be:
#   * sandia_title          (low-poly,  decimated)
#   * sandia_title_detailed (high-poly, smooth)
#
# Run: blender --background --python C:\dgd-v2\scripts\generate-dgd-title.py

import bpy
import os

OUT_PATH = r"C:\dgd-v2\public\sandia\models\sandia-title.glb"
TARGET_WIDTH = 1.81
TARGET_HEIGHT = 0.49
TARGET_DEPTH = 0.38

bpy.ops.wm.read_factory_settings(use_empty=True)

# ---------------------------------------------------------------------------
# 1. Create "DGD" 3D text. We pick a slightly condensed sans look via spacing.
# ---------------------------------------------------------------------------
bpy.ops.object.text_add()
txt_obj = bpy.context.active_object
txt_obj.name = "DGD_text"
t = txt_obj.data
t.body = "DGD"
t.size = 0.6
t.extrude = 0.18
t.bevel_depth = 0.012
t.bevel_resolution = 1
t.align_x = "CENTER"
t.align_y = "BOTTOM_BASELINE"
# Tighten the letter spacing slightly so "DGD" has a denser, more PIXILA-like look
t.space_character = 0.92

# Convert curve → mesh
bpy.ops.object.select_all(action="DESELECT")
txt_obj.select_set(True)
bpy.context.view_layer.objects.active = txt_obj
bpy.ops.object.convert(target="MESH")

# In Blender: text X=width, Y=height, Z=extrude (depth).
# Original PIXILA glTF has: X=width, Y=height (0..0.49), Z=depth (0..0.28).
# After yup export, Blender (X,Y,Z) maps to glTF (X, Z, -Y).
# So I need: Blender X → width (already), Blender Y → -depth, Blender Z → height.
# That means I need to rotate text 90° so height ends up in Blender Z and
# depth ends up in Blender -Y. A +90° X-axis rotation swaps Y→Z and Z→-Y.
# Result: height (was Y) → Z, extrude (was Z) → -Y. Perfect.
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
# Apply rotation by directly transforming vertex coordinates so it definitely
# survives the export (some Blender ops can lose pending object rotations).
for v in txt_obj.data.vertices:
    # +90° X-axis rotation: (x,y,z) → (x, -z, y)
    y, z = v.co.y, v.co.z
    v.co.y = -z
    v.co.z = y

base = bpy.context.active_object
base.name = "DGD_base"


# ---------------------------------------------------------------------------
# 2. Fit geometry to target bounding box (stretch INDEPENDENTLY per axis so
#    we hit exactly the PIXILA dimensions).
# ---------------------------------------------------------------------------
def get_bbox(obj):
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    return (min(xs), min(ys), min(zs)), (max(xs), max(ys), max(zs))


bb_min, bb_max = get_bbox(base)
cur_w = bb_max[0] - bb_min[0]
cur_y = bb_max[1] - bb_min[1]  # in Blender: depth (after rotation)
cur_z = bb_max[2] - bb_min[2]  # in Blender: height (after rotation)
print(f"Initial bounds (post-rotation Blender axes): X={cur_w:.3f} (width), Y={cur_y:.3f} (depth), Z={cur_z:.3f} (height)")

# Independent scale per axis. After yup export:
#   Blender X (width)  → glTF X (width)    target 1.81
#   Blender Y (depth)  → glTF -Z (depth)   target 0.38
#   Blender Z (height) → glTF Y (height)   target 0.49
sx = TARGET_WIDTH  / cur_w if cur_w > 0 else 1
sy = TARGET_DEPTH  / cur_y if cur_y > 0 else 1   # Blender Y holds depth now
sz = TARGET_HEIGHT / cur_z if cur_z > 0 else 1   # Blender Z holds height now
for v in base.data.vertices:
    v.co.x *= sx
    v.co.y *= sy
    v.co.z *= sz

# Re-center.  Bottom of letters should be at glTF Y=0 (so in Blender Z=0).
# Depth: original PIXILA had Z 0..0.28 (mostly forward). Our Blender Y after
# rotation is negative-side depth, which after yup → +Z glTF. Center Y on 0
# so depth straddles 0 a bit (close enough to original look).
bb_min, bb_max = get_bbox(base)
cx = (bb_min[0] + bb_max[0]) / 2.0
cy = (bb_min[1] + bb_max[1]) / 2.0
cz_bottom = bb_min[2]   # bottom of text in Blender Z (height axis)
for v in base.data.vertices:
    v.co.x -= cx
    v.co.y -= cy
    v.co.z -= cz_bottom

# ---------------------------------------------------------------------------
# 3. Duplicate → smooth-shaded "sandia_title_detailed"
# ---------------------------------------------------------------------------
bpy.ops.object.select_all(action="DESELECT")
base.select_set(True)
bpy.context.view_layer.objects.active = base
bpy.ops.object.duplicate(linked=False)
detailed = bpy.context.active_object
detailed.name = "sandia_title_detailed"
detailed.data.name = "mesh_detailed"
for p in detailed.data.polygons:
    p.use_smooth = True

bpy.ops.object.select_all(action="DESELECT")
base.select_set(True)
bpy.context.view_layer.objects.active = base
bpy.ops.object.delete()

# ---------------------------------------------------------------------------
# 4. Decimated low-poly "sandia_title" with flat shading
# ---------------------------------------------------------------------------
bpy.ops.object.select_all(action="DESELECT")
detailed.select_set(True)
bpy.context.view_layer.objects.active = detailed
bpy.ops.object.duplicate(linked=False)
lowpoly = bpy.context.active_object
lowpoly.name = "sandia_title"
lowpoly.data.name = "mesh_lowpoly"

mod = lowpoly.modifiers.new(name="Decimate", type="DECIMATE")
mod.decimate_type = "COLLAPSE"
mod.ratio = 0.10
bpy.context.view_layer.objects.active = lowpoly
bpy.ops.object.modifier_apply(modifier="Decimate")
for p in lowpoly.data.polygons:
    p.use_smooth = False

# ---------------------------------------------------------------------------
# 5. Report and export
# ---------------------------------------------------------------------------
print("\n=== FINAL SCENE ===")
for obj in bpy.context.scene.objects:
    if obj.type == "MESH":
        bb_min, bb_max = get_bbox(obj)
        print(f"  {obj.name}: verts={len(obj.data.vertices)}, "
              f"bounds=[{bb_min[0]:.3f},{bb_min[1]:.3f},{bb_min[2]:.3f}] "
              f"to [{bb_max[0]:.3f},{bb_max[1]:.3f},{bb_max[2]:.3f}]")

bpy.ops.object.select_all(action="SELECT")
os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
bpy.ops.export_scene.gltf(
    filepath=OUT_PATH,
    export_format="GLB",
    use_selection=True,
    export_apply=True,
    export_yup=True,
    export_materials="NONE",
    export_animations=False,
    export_extras=False,
    export_normals=True,
    export_texcoords=True,
)
print(f"\n>>> Exported to {OUT_PATH}")
print(f">>> File size: {os.path.getsize(OUT_PATH)} bytes")
