# How the Ivory Knight was made

| Stage | Production decision and evidence |
| --- | --- |
| First character | Front, right and back A-pose illustrations from the owner's existing knight established identity. A textured full-body mesh was segmented, aligned to the floor and fitted with underlayers. Hero and crowd copies had 56,947 and 2,997 triangles and shared 67 deform joints. |
| Separate head and bob | A generated head had a second face on the back. A dedicated bald front portrait produced a 4,746,200-triangle bald master. The silver bob was extracted from an accepted 4,411,785-triangle hair surface, preserving UVs. Separate scene collections allow inspection of the complete head underneath. |
| Individual views | Each of the two parts had ten separate Seedream 5.0 Pro originals at 2048², ten 4096² enlargements and ten native 4096² Blender renders. The latter used exact cameras and shared geometry. The edit endpoint used for this job returned 2048². Check the current endpoint for a new job. |
| Full outfit | Nine additional high-detail sources totaled 43,411,942 triangles. Each used one appearance anchor and three complementary proxy views. Mirroring appropriate limb pieces yielded thirteen fitted equipment meshes. The assembled runtime body had 737,546 triangles and 79 joints, including twelve for hair. |
| Animation | A Rigify Basic Human control rig drove the fitted deform skeleton. Native Action constraints controlled the gloves and helped clear the skirt. CC0 Quaternius animations supplied a starting point for idle, walk, run, jab, recoil and jump. The split cape was checked against both greaves and boots. |
| Review and repair | Planted-foot and loop tests passed on a run that still looked wrong. Profile inspection and a signed knee measurement exposed five backward-bending sampled frames per leg, half a stride apart. The repair retained ankle targets and corrected the bend plane. The prop pass attached the existing Sunthorn sword to the right palm and gave the two-hand performance a second grip target. |
| Cloth corrections | A run could clear the cape while its thigh armor still crossed the skirt. The cape roots received a smooth lead before the heel rose. The skirt used locally smoothed weights and separate shape corrections fitted against the moving armor. A surface-intersection test exercised each garment independently. |
| Delivery | The Blender master holds editable controls and live hair guides. The portable asset carries sampled joint motion. The comparison viewer and a motion film are separate outputs. The earlier small motion study, square native stills and a native UHD film have different dimensions. Verify each release on its own. |

For another character, measure its rest pose, native scale, clearance, grip location and reference budget again. The counts above describe this asset.

## Armored movement release

The later armored outfit uses its quilted arming layers under the plates. The HumGen bind supplies the reference skeleton for the equipped actions. The preview includes 23 performance clips and two rig studies. The [complete movement guide](MOVEMENT.md) identifies each donor and explains the foot, eyelid and garment corrections. The [film outro](OUTRO.md) ties those changes to frames in the 47-second review.
