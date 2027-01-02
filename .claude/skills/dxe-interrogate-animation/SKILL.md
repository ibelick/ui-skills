---
name: dxe-interrogate-animation
description: "Diagnose and fix a specific UI animation defect from a screen recording. Use when a transition flashes, jumps, ghosts, clips, or stalls, or when someone asks to record an interaction and inspect it frame by frame."
license: MIT
---

# Interrogate an animation

Find the first frame where the interaction breaks its promise. If a card is meant to expand into a detail view, for example, pick a feature you can follow through the handoff, such as the top-left corner or the image inside it. Write down what you expect that feature to do.

## Capture the failure

Start with the supplied recording or record the actual interaction in the running app. Use the recorder available for that surface, such as browser automation video, a simulator recorder, or a device screen recording. Start before the input and let the final state settle. For a bug that needs a reversal or a second tap, record that exact sequence. Keep the original clip and note the build, viewport or device, input, and motion settings so you can repeat the take.

Watch once at normal speed to locate the symptom. For a long recording, narrow the frame inspection to the relevant seconds. If recording is unavailable, use an existing clip or ask for a short capture of the failing path. Still states can help trace an implementation, but the intervening motion remains unverified.

## Step through the handoff

Use a player with single-frame stepping or the bundled [frame extractor](scripts/extract_frames.py). With Python 3, FFmpeg, and ffprobe available, run this from the skill directory, using a fresh output path:

```sh
python3 scripts/extract_frames.py before.mov before-frames --start 1.2 --end 1.6
```

The window is in seconds from the first video frame, start inclusive and end exclusive. Omit the bounds for a short clip. Open the consecutive PNGs, using `frames.tsv` for their zero-based source frame numbers and elapsed times. Playback speed can help you spot the fault. Exporting at a different frame rate can hide a one-frame flash or create an apparent hold.

Follow the same feature from the last good frame through the first wrong frame to recovery. Record just enough of the sequence to explain it. For example, a thumbnail could stay anchored at frame 18, appear in two places at 19, and disappear from its original position at 20. Note which edge, layer, or content changed, and where. If an input marker is missing, use the first visible response as your timing anchor and leave input latency open.

When matching a platform interaction, record the actual system control in its runtime or simulator and record your implementation at a comparable size, theme, and input. Capture opening and dismissal separately. Align each pair at its first visible response, then follow the silhouette, anchor, contact between shapes, and when labels enter or leave. A trigger can stretch into a thin oval and remain joined to a growing panel for several frames. A start-and-end comparison misses both. Check whether dismissal retraces that contact or follows its own sequence, and measure the first settled dismissal as well as repeated and interrupted ones.

## Trace and fix the cause

Use the failing interval to choose what to inspect in the implementation.

| What the frames show | What to check |
| --- | --- |
| Two copies of an image at the handoff | Which source, destination, or snapshot draws it on that frame? Trace their visibility and lifetime. |
| A corner jumps or content briefly stretches | Compare bounds, clipping, coordinate spaces, and image fitting on either side of the handoff. |
| The element restarts when the gesture reverses | Trace the value and velocity the new animation inherits at interruption. |
| Several frames look identical, then motion skips ahead | Repeat the capture. If it reproduces, correlate it with a rendering trace before attributing the gap to a missed app frame. |
| The page scrolls but the detail visible through a translucent control holds or jumps | Follow the same high-contrast feature inside and outside the glass during slow touch scroll and after it settles. Check whether a cached sample follows viewport movement and whether the painted effect changes when sampling resumes. Compare frame cadence alongside alignment. A compositor layer alone does not refresh sampled pixels. |

Tie the observation to a specific state change, layer, layout pass, or timing rule. If two causes fit, vary one thing in a local reproduction to distinguish them. Make the smallest change that explains the bad frames. Honour a review-only request. With footage alone, provide the frame evidence and identify the source or prototype access needed to apply the fix.

## Replay the same interaction

Record the fixed path with the same input and settings. Align the clips at the trigger or first visible response, since recording may have started at different times. Inspect the corresponding frames, then replay at normal speed. Check the settled state and whichever neighbouring behaviour the edit touched, such as dismissing mid-transition or using reduced motion. If the symptom persists, use the new capture to revise the diagnosis.

Report the first visible failure with its frame number and time, what caused it, what changed, and what you observed in the second take. Link the before and after evidence. If you could only inspect code or run a build, say which visual check is still outstanding.
