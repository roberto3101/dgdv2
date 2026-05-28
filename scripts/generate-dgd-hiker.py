# Blender headless script — generates hiker.glb as a low-poly business
# professional figure (consultant looking out toward the summit) that
# replaces the Sandia hiker.
#
# Target bounding box (matches the original Mixamo hiker rig):
#   X (width):  [-0.16, 0.17] ≈ 0.33
#   Y (height): [-0.50, 0.50] ≈ 1.00
#   Z (depth):  [-0.47, 0.47] ≈ 0.94
#
# Required for React Three Fiber compatibility:
#   * Mesh node named "hiker"  (component does b.hiker.geometry)
#   * A skeleton (armature) attached to the mesh — single root bone is OK
#     because the original animations reference Mixamo bones which no longer
#     exist; the component uses optional chaining and the missing animation
#     silently no-ops.
#
# Style: low-poly faceted, business-professional silhouette:
#   * head (cube), torso (jacket block), arms (cylinders), legs (cylinders)
#   * stylized briefcase next to one hand
#   * pose: standing, looking up at the summit (subtle contemplation)
#
# Run: blender --background --python C:\dgd-v2\scripts\generate-dgd-hiker.py

import bpy
import bmesh
import math
import os

OUT_PATH = r"C:\dgd-v2\public\sandia\models\hiker.glb"

bpy.ops.wm.read_factory_settings(use_empty=True)


def add_box(name, size_xyz, location, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size_xyz
    bpy.ops.object.transform_apply(scale=True)
    if parent:
        obj.parent = parent
    return obj


def add_cyl(name, radius, depth, location, axis="Z", parent=None):
    bpy.ops.mesh.primitive_cylinder_add(
        radius=radius, depth=depth, vertices=8, location=location
    )
    obj = bpy.context.active_object
    obj.name = name
    if axis == "X":
        obj.rotation_euler[1] = math.pi / 2
    elif axis == "Y":
        obj.rotation_euler[0] = math.pi / 2
    bpy.ops.object.transform_apply(rotation=True)
    if parent:
        obj.parent = parent
    return obj


# ---------------------------------------------------------------------------
# Build the figure in Blender's default coord system (Z-up).
# We'll rotate -90° on X at the end so it stands upright after yup export.
#
# In Blender Z-up: head at top (+Z), feet at bottom (-Z), facing -Y direction.
# After yup export (Blender Y→glTF -Z, Z→glTF Y): figure stands along glTF Y,
# faces glTF +Z.
# ---------------------------------------------------------------------------

# Approximate dimensions (in meters as Blender units)
HEAD_SIZE = 0.13
TORSO_W   = 0.22
TORSO_H   = 0.32
TORSO_D   = 0.14
HIP_OFFSET = 0.15
LEG_RADIUS = 0.055
LEG_LEN    = 0.42
ARM_RADIUS = 0.045
ARM_LEN    = 0.30

# Head (cube, slightly tall)
head = add_box("Head", (HEAD_SIZE, HEAD_SIZE, HEAD_SIZE * 1.1),
               (0, 0, HIP_OFFSET + TORSO_H + 0.08))

# Neck (thin cylinder)
neck = add_cyl("Neck", 0.035, 0.05,
               (0, 0, HIP_OFFSET + TORSO_H + 0.005), axis="Z")

# Torso (jacket — slightly wider at shoulders, tapered at waist via two boxes)
torso_lower = add_box("TorsoLower",
                      (TORSO_W * 0.85, TORSO_D, TORSO_H * 0.5),
                      (0, 0, HIP_OFFSET + TORSO_H * 0.25))
torso_upper = add_box("TorsoUpper",
                      (TORSO_W, TORSO_D, TORSO_H * 0.55),
                      (0, 0, HIP_OFFSET + TORSO_H * 0.65))

# Shirt collar suggestion (small triangle prism on chest)
collar = add_box("Collar",
                 (0.05, 0.005, 0.07),
                 (0, -TORSO_D / 2 - 0.003, HIP_OFFSET + TORSO_H + 0.015))

# Tie (small narrow vertical box, dark gold)
tie = add_box("Tie",
              (0.025, 0.008, 0.18),
              (0, -TORSO_D / 2 - 0.005, HIP_OFFSET + TORSO_H * 0.65))

# Arms — slightly raised left arm (pointing/contemplating); right arm down
# beside the briefcase. Both modeled as cylinders.
left_arm = add_cyl("LeftArm", ARM_RADIUS, ARM_LEN,
                   (TORSO_W / 2 + ARM_RADIUS, 0,
                    HIP_OFFSET + TORSO_H * 0.65 + ARM_LEN * 0.15),
                   axis="Z")
# Rotate left arm slightly outward (raised toward summit)
left_arm.rotation_euler = (0, math.radians(-18), 0)
bpy.ops.object.transform_apply(rotation=True)

right_arm = add_cyl("RightArm", ARM_RADIUS, ARM_LEN,
                    (-(TORSO_W / 2 + ARM_RADIUS), 0,
                     HIP_OFFSET + TORSO_H * 0.65 - ARM_LEN * 0.1),
                    axis="Z")
# Right arm straight down (holding briefcase)
right_arm.rotation_euler = (0, math.radians(8), 0)
bpy.ops.object.transform_apply(rotation=True)

# Briefcase (small box held by right hand)
briefcase = add_box("Briefcase",
                    (0.07, 0.025, 0.10),
                    (-(TORSO_W / 2 + ARM_RADIUS) - 0.02, 0,
                     HIP_OFFSET + TORSO_H * 0.65 - ARM_LEN - 0.02))

# Legs — slightly apart for stable stance
left_leg = add_cyl("LeftLeg", LEG_RADIUS, LEG_LEN,
                   (0.06, 0, HIP_OFFSET - LEG_LEN / 2), axis="Z")
right_leg = add_cyl("RightLeg", LEG_RADIUS, LEG_LEN,
                    (-0.06, 0, HIP_OFFSET - LEG_LEN / 2), axis="Z")

# Shoes (boxes at base of legs)
left_shoe = add_box("LeftShoe", (0.08, 0.12, 0.04),
                    (0.06, -0.025, -0.49 + 0.02))
right_shoe = add_box("RightShoe", (0.08, 0.12, 0.04),
                     (-0.06, -0.025, -0.49 + 0.02))

# ---------------------------------------------------------------------------
# Join all pieces into a single mesh named "hiker"
# ---------------------------------------------------------------------------
pieces = [head, neck, torso_lower, torso_upper, collar, tie, left_arm,
          right_arm, briefcase, left_leg, right_leg, left_shoe, right_shoe]

bpy.ops.object.select_all(action="DESELECT")
for p in pieces:
    p.select_set(True)
bpy.context.view_layer.objects.active = head
bpy.ops.object.join()

hiker_mesh = bpy.context.active_object
hiker_mesh.name = "hiker"
hiker_mesh.data.name = "hiker_geo"

# Apply transforms
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

# ---------------------------------------------------------------------------
# Faceted shading + decimate for a unified low-poly look
# ---------------------------------------------------------------------------
for p in hiker_mesh.data.polygons:
    p.use_smooth = False

# ---------------------------------------------------------------------------
# Fit bounding box to match original Mixamo hiker bind-pose dims
# ---------------------------------------------------------------------------
def fit_bbox(obj, target_w, target_h, target_d):
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    cur_w = max(xs) - min(xs)
    cur_d = max(ys) - min(ys)
    cur_h = max(zs) - min(zs)
    # In Blender (Z-up), height is Z. After yup export Z→Y (vertical).
    sx = target_w / cur_w if cur_w > 0 else 1
    sy = target_d / cur_d if cur_d > 0 else 1
    sz = target_h / cur_h if cur_h > 0 else 1
    for v in obj.data.vertices:
        v.co.x *= sx
        v.co.y *= sy
        v.co.z *= sz
    # Recenter so X=0, Y=0 centroid, Z bottom at -target_h/2
    xs = [v.co.x for v in obj.data.vertices]
    ys = [v.co.y for v in obj.data.vertices]
    zs = [v.co.z for v in obj.data.vertices]
    cx = (min(xs) + max(xs)) / 2.0
    cy = (min(ys) + max(ys)) / 2.0
    cz = (min(zs) + max(zs)) / 2.0
    for v in obj.data.vertices:
        v.co.x -= cx
        v.co.y -= cy
        v.co.z -= cz


# Original hiker bind-pose dims: width 0.33, height 1.0, depth 0.94
fit_bbox(hiker_mesh, 0.33, 1.00, 0.94)

# ---------------------------------------------------------------------------
# Rotate -90° around X so the figure stands upright after yup export.
# (Blender Z-up → glTF Y-up means height needs to be in Blender Z which it
# already is; but the figure faces -Y in Blender. We need it to face +Z gltf
# = Blender -Y, which is already the case. No rotation needed.)
# ---------------------------------------------------------------------------

# ---------------------------------------------------------------------------
# Add a single-bone armature so the mesh is "skinned" and React Three Fiber's
# b.hiker.skeleton resolves.
# ---------------------------------------------------------------------------
bpy.ops.object.armature_add(location=(0, 0, 0))
arm_obj = bpy.context.active_object
arm_obj.name = "Armature"

# Make armature visible behind the mesh
arm_obj.show_in_front = True

# Edit mode: position root bone along the figure's height
bpy.ops.object.mode_set(mode="EDIT")
bone = arm_obj.data.edit_bones[0]
bone.name = "root"
bone.head = (0, 0, -0.5)
bone.tail = (0, 0, 0.5)
bpy.ops.object.mode_set(mode="OBJECT")

# Parent mesh to armature with automatic weights (assigns weight 1 to root)
bpy.ops.object.select_all(action="DESELECT")
hiker_mesh.select_set(True)
arm_obj.select_set(True)
bpy.context.view_layer.objects.active = arm_obj
bpy.ops.object.parent_set(type="ARMATURE_NAME")  # creates vertex group "root"

# Make sure every vertex has weight 1.0 on the "root" group
group = hiker_mesh.vertex_groups.get("root")
if group is None:
    group = hiker_mesh.vertex_groups.new(name="root")
all_vert_indices = [v.index for v in hiker_mesh.data.vertices]
group.add(all_vert_indices, 1.0, "REPLACE")

# ---------------------------------------------------------------------------
# Final report + export
# ---------------------------------------------------------------------------
xs = [v.co.x for v in hiker_mesh.data.vertices]
ys = [v.co.y for v in hiker_mesh.data.vertices]
zs = [v.co.z for v in hiker_mesh.data.vertices]
print(f"\n=== FINAL HIKER ===")
print(f"  verts: {len(hiker_mesh.data.vertices)}")
print(f"  X: [{min(xs):.3f}, {max(xs):.3f}] width {max(xs) - min(xs):.3f}")
print(f"  Y: [{min(ys):.3f}, {max(ys):.3f}] depth {max(ys) - min(ys):.3f}")
print(f"  Z: [{min(zs):.3f}, {max(zs):.3f}] height {max(zs) - min(zs):.3f}")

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
    export_skins=True,
    export_normals=True,
    export_texcoords=True,
)
print(f"\n>>> Exported to {OUT_PATH}")
print(f">>> File size: {os.path.getsize(OUT_PATH)} bytes")
