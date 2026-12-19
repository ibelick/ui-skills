#!/usr/bin/env python3
"""Extract consecutive source frames and their elapsed presentation times."""

import argparse
import csv
import json
import subprocess
from decimal import Decimal, InvalidOperation
from pathlib import Path
from tempfile import TemporaryDirectory


def seconds(value):
    try:
        number = Decimal(value)
    except InvalidOperation:
        raise argparse.ArgumentTypeError("expected seconds") from None
    if not number.is_finite() or number < 0:
        raise argparse.ArgumentTypeError("expected finite, non-negative seconds")
    return number


def frame_times(clip):
    probe = subprocess.run(
        [
            "ffprobe", "-v", "error", "-select_streams", "V:0", "-show_frames",
            "-show_entries", "frame=best_effort_timestamp_time", "-of", "json",
            str(clip),
        ],
        check=True, stdout=subprocess.PIPE, text=True,
    )
    frames = json.loads(probe.stdout).get("frames", [])
    if not frames:
        raise ValueError("the file contains no decoded video frames")
    try:
        timestamps = [Decimal(frame["best_effort_timestamp_time"]) for frame in frames]
    except (KeyError, InvalidOperation) as exc:
        raise ValueError("the recording lacks usable frame timestamps") from exc
    return [timestamp - timestamps[0] for timestamp in timestamps]


def extract(clip, output, start, end):
    if output.exists():
        raise ValueError(f"choose a fresh output path: {output}")
    elapsed = frame_times(clip.resolve())
    selected = [
        (index, timestamp) for index, timestamp in enumerate(elapsed)
        if timestamp >= start and (end is None or timestamp < end)
    ]
    if not selected:
        raise ValueError("no frames fall inside that time window")
    first, last = selected[0][0], selected[-1][0]
    if last - first + 1 != len(selected):
        raise ValueError("discontinuous recording timestamps in the selected window")

    output.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=output.parent) as scratch:
        frames = Path(scratch) / "frames"
        frames.mkdir()
        subprocess.run(
            [
                "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", str(clip.resolve()),
                "-map", "0:V:0", "-vf", f"select=between(n\\,{first}\\,{last})",
                "-fps_mode", "passthrough", "-frames:v", str(len(selected)),
                "-start_number", str(first), str(frames / "frame-%06d.png"),
            ],
            check=True,
        )
        with (frames / "frames.tsv").open("w", encoding="utf-8", newline="") as manifest:
            writer = csv.writer(manifest, delimiter="\t", lineterminator="\n")
            writer.writerow(["frame", "elapsed_seconds", "file"])
            for index, timestamp in selected:
                filename = f"frame-{index:06d}.png"
                if not (frames / filename).is_file():
                    raise ValueError(f"decoder did not produce {filename}")
                writer.writerow([index, format(timestamp, "f"), filename])
        frames.rename(output)
    print(f"Extracted {len(selected)} frames to {output}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("clip", type=Path)
    parser.add_argument("output", type=Path, help="new directory for PNGs and frames.tsv")
    parser.add_argument("--start", type=seconds, default=Decimal(0), help="inclusive seconds")
    parser.add_argument("--end", type=seconds, help="exclusive seconds")
    args = parser.parse_args()
    if args.end is not None and args.end <= args.start:
        parser.error("--end must be later than --start")
    try:
        extract(args.clip, args.output, args.start, args.end)
    except (OSError, ValueError, subprocess.CalledProcessError) as exc:
        parser.exit(1, f"{parser.prog}: {exc}\n")


if __name__ == "__main__":
    main()
