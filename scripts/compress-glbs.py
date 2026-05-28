# Re-export the 3 GLB models with Draco mesh compression enabled.
# Draco reduces vertex/index data by 60-90% with negligible visual loss.
#
# Run: blender --background --python C:\dgd-v2\scripts\compress-glbs.py

import bpy
import os

MODELS = [
    r"C:\dgd-v2\public\sandia\models\hiker.glb",
    r"C:\dgd-v2\public\sandia\models\mountain.glb",
    r"C:\dgd-v2\public\sandia\models\sandia-title.glb",
]

for path in MODELS:
    print(f"\n=== {os.path.basename(path)} ===")
    if not os.path.exists(path):
        print(f"  SKIP (not found)")
        continue

    before = os.path.getsize(path)

    # Reset scene
    bpy.ops.wm.read_factory_settings(use_empty=True)
    # Import the GLB
    bpy.ops.import_scene.gltf(filepath=path)
    # Re-export with Draco
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        export_yup=True,
        export_animations=True,
        export_skins=True,
        export_morph=True,
        export_normals=True,
        export_texcoords=True,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=10,  # Max compression
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
        export_draco_color_quantization=10,
        export_draco_generic_quantization=12,
    )
    after = os.path.getsize(path)
    pct = (1 - after / before) * 100
    print(f"  {before:,} bytes → {after:,} bytes  (-{pct:.1f}%)")

print("\nDone.")
