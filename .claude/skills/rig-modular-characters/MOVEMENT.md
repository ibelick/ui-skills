# Fit a full movement library to one character

Before changing a clip, open the last accepted export. Save its clip names, durations, source metadata, joint tracks, equipment and playback settings. Capture the pose where the fault is visible, including the time and camera. Keep a copy of the approved grip or gait so a later fix can be compared against it.

## The Ivory Knight’s 25 clips

The names in the middle column match the animation menu and GLB. Several clips use the same performance with different playback or travel. Keep them individually addressable when updating a library.

| Family | Exported clips | Source and what to preserve |
| --- | --- | --- |
| Idle | **Idle**, **Relaxed Idle** | Quaternius `Idle_Loop`. Preserve the two existing variants and check the loop seam at normal speed. |
| Forward gait | **Walk**, **Walking**, **Walk Forward**, **Running** | Quaternius `Walk_Loop` and `Jog_Fwd_Loop`. Walk and Walking have different durations. Walk Forward carries travel in the root. Running includes flight. |
| Air and reactions | **Jump**, **Jab**, **Hit Reaction** | Quaternius `Jump_Start`, `Jump_Loop`, `Jump_Land`, plus `Punch_Jab` and `Hit_Chest`. Review the join into landing, the return from the jab and the flinch in the face. |
| Held props | **One-handed strike**, **Two-handed strike**, **Staff cast** | Clint Bellanger’s Flare heroine swing and cast, and Wildfire Games’ 0 A.D. `attack_melee_2h_02` for the two-handed clip. Preserve the approved palm contacts through timing edits. Compare the free casting hand to Flare. |
| Floor sitting | **Sit down**, **Sitting**, **Stand from sitting** | CMU `114_16`, floor sit and stretch. The rise in this edition reverses the descent. Sitting uses the seated section as a loop. |
| Sleep | **Lie down**, **Sleeping**, **Get up** | CMU `113_08`, lie down and get up. The reclining hold supplies the sleeping loop. Eyelid closure was authored for this head. |
| Sideways travel | **Strafe left**, **Strafe right** | Opposite passes in CMU `141_33`. Check direction in character space and keep each pass’s foot timing. |
| Backward travel | **Walk backward**, **Dodge back** | CMU `76_11` supplies the backward steps. CMU `81_13` supplies the backward jump, adapted to land on the same floor. |
| Roll | **Dodge roll** | CMU `128_10`, running dive and roll. Review the approach, tuck, change of floor contact and recovery in one shot. |
| Rig inspection | **Body Rig Study**, **Hair Turn** | Project-authored inspection clips. Use them to isolate armor articulation and hair response. |

The data for the six human takes came from the Carnegie Mellon Motion Capture Database, funded by NSF EIA-0196217. The BVH conversion is credited to Bruce Hahne. Preserve the CMU and conversion notices with the captures. The Flare and 0 A.D. adaptations carry CC BY 3.0 and CC BY-SA 3.0 respectively. The corresponding Quaternius animations are CC0. Record these per clip. [Source projects, versions and use terms](REFERENCES.md)

## Transfer the performance

1. **Calibrate on a known pose.** Identify units, floor, forward, left and right on both rigs. Compare shoulder width, forearm length, palm orientation and the hip–knee–ankle chain. Resolve bone roll in the bind pose. For the knight’s three prop actions the Rokoko Blender add-on retargeted onto Thornwake’s 102-bone HumGen bind. The preview fits those performances to the 79-joint armored outfit. The eleven CMU clips follow a separate BVH-to-outfit path. Record which path each clip took.
2. **Review the original performer beside the target.** Synchronize by source time. Check the first pose, fastest change, contact and recovery. If the issue is momentum, preserve the approved hand-to-prop transforms. Apply one timing curve to the affected channels and review the resulting full-body silhouette. Check the moving prop against the actual skinned gauntlet. For the cast, compare the free palm normal and thumb direction as well as the wrist position. Inspect from both profiles and behind.
3. **Retain the right motion in the right asset.** A short native pose preview can establish compatibility and reach. Identify any source-driven tracks used between those poses. A complete editable Blender action needs a full bake. Check the exported GLB and the copy embedded in the viewer independently.

## Make each planted step hold

Measure a material point on the sole. Tracking the ankle or switching to a new lowest vertex every frame can hide skating. During stance, find the lowest boot and track the same indexed point to the next frame. Count the interval only when its boot is close to the floor at both ends. Account for the moving ground in the viewer. Report median slip and a high percentile with the sample rate.

Integrate horizontal support velocity through the stride, blend smoothly as weight transfers and carry velocity across the airborne interval. For an in-place loop, store the net stride as metadata and bake the remaining small root offsets so the loop closes. For a traveling clip, bake the displacement into the root and have the camera follow it. Count that displacement once across the loop boundary. Test forward, sideways and backward in character space.

On this outfit the gait fit ran at 120 Hz. A separate 60 Hz check brought median planted-sole slip on the backward walk from **2.625 to 0.291 mm per sampled frame**. Left strafe went from **4.312 to 0.594 mm**, and right strafe from **7.550 to 1.175 mm**. These values describe this release and sample rate.

## Keep contact and flight distinct

Use the lowest deformed rigid surface for vertical support. A heel, knee guard, gauntlet or shoulder plate can become the lowest point during a floor move. Sample between exported keys, preserve existing root keys and convert a world-space correction through the root parent. On a grounded pose, bring the occupied surface to the floor. During a jump, roll or backward dodge, correct penetration while retaining the captured clearance in the air. The knight’s fit sampled at 300 Hz and checked again at 240 Hz. At the peak of the backward dodge, the lowest rigid surface was about 25 cm above the floor.

Inspect both knees in profile throughout the run. For an inverted roll, evaluate flexion relative to the bind-space knee hinge. A world-forward sign loses its anatomical meaning when the whole performer turns upside down.

## Make floor poses readable

Design rest as an **entry, loop and exit**. Align the last entry pose with the first resting pose. Check the whole loop, including its seam, and crossfade the matching exit while maintaining the camera. In the demo, Sit down settles into Sitting and reveals **Stand up**. Lie down settles into Sleeping and reveals **Wake up**. Test pause and replay, a direct menu selection, and switching to another move during entry.

Fit the eyelids to the actual skull. Trace both lid margins, keep the eye corners anchored and blend the deformation into the cheek and brow. Check the textured mesh in profile and from the front. Animate closure on Lie down, hold it in Sleeping and reopen on Get up. Attach the close-up to the posed head so a reclining face stays in frame.

## Give each garment room where it folds

Keep the cape attached at the shoulders and the tabard attached at the waist. Sample the actual moving boot and greave surfaces. For a raised knee, fit the nearby panel to that side of the armor. A single outline around both legs can inflate the opposite side of the skirt. During a roll, use a waist-to-ankle frame that follows the character through inversion. A short local fold can move a tucked boot past the cape without lifting the whole cape.

Bake residual offsets into bind space. A compact set of shared shape keys can reproduce many sampled folds, with a separate weight curve per garment and clip. Keep the existing wind controls usable. When appending a shape, update the morph-weight stride for every older clip that drives the mesh. Reopen the **packed** browser model and exercise old clips as well as the repaired move.

For a reported collision, record the time, garment and armor primitive. Confirm overlap on the two deformed triangles. In this case, a collapsed armor triangle triggered a collision report even though the two faces’ bounds were at least **26.1 mm apart**. An older roll with genuine clipping provided a positive control. Inspect the fold visually after the correction as well.

## Prove the result in the delivery

Frame the complete character in two synchronized views, including the boots, moving prop and trailing fabric. Choose the camera extent over the length of the shot. A standing camera can crop the head or feet when the character is horizontal. Render the film at a fixed timestep and check its encoded dimensions, frame rate and frame count. Fit a head-following close-up separately.

For the Ivory Knight, the final browser asset passed joint and floor checks over **15,290 poses in 25 clips**. Both garments cleared both greaves and boots in **3,849 sampled poses**. The review film is **3840 × 2160 at 24 fps**, with **1,130 frames**. Keep the measurement scope with the result. A sampled clearance report covers the tested surfaces and times.

In the example project, `movement-library.mjs` builds the CMU clips and `polish-library.mjs` fits the final outfit. `check-footwork.mjs`, `check-support.mjs`, `check-skeleton.mjs` and `check-drape.mjs` cover drift, ground contact, joints and clothing. The action, prop, grip-surface and casting-hand checks cover the equipped clips. These tools live in the production project’s `docs/production/ivory-knight/sword-demo/` directory. Store the output hashes with the measured report so a large master, compressed preview and later revision can be identified independently.

## Check for missing moves

A three-action grip preview can look correct while walking and running disappear from the menu. Keep the last approved full GLB as the baseline. From this skill folder, run the bundled [clip roster check](scripts/check_moves.py) after exporting and packing the new viewer. It uses Python 3’s standard library.

```sh
python3 scripts/check_moves.py "$approved_glb" "$revised_glb" --preview "$preview_html"
```

The revision may add named clips. The check lists additions, flags missing or duplicated names and compares the selected embedded model’s roster with the revised GLB. For an offline viewer with several models, pass its zero-based `--model-index`. The HTML reader supports the Ivory Knight viewer’s gzip/base64 packet format. For a viewer that loads an external GLB, run the comparison on the file that viewer serves.

If a clip is missing from the GLB, restore it from the approved library and export again. If it is present in the GLB but missing from the embedded model, repack the viewer from the revised asset. If both rosters match and the menu still omits the clip, inspect the menu filter or model selection. Then play the restored move, switch to an edited action and switch back. The roster check covers clip presence. Use the joint, foot and cloth checks above to assess how each clip plays.
