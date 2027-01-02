"""Compare the named clips in an approved GLB, a revision and its offline preview."""

import argparse
import base64
import gzip
import json
import struct
import sys
import tempfile
import zlib
from html.parser import HTMLParser
from pathlib import Path


def clips(stream):
    header = stream.read(20)
    if len(header) != 20:
        raise ValueError("incomplete GLB header")
    magic, version, total, size, kind = struct.unpack("<4sIII4s", header)
    if (magic, version, kind) != (b"glTF", 2, b"JSON") or size > total - 20:
        raise ValueError("expected a GLB 2.0 JSON chunk")
    data = stream.read(size)
    if len(data) != size:
        raise ValueError("incomplete GLB JSON chunk")
    model = json.loads(data)
    if not isinstance(model, dict) or not isinstance(model.get("animations"), list):
        raise TypeError("expected a model with an animation list")
    names = set()
    for i, animation in enumerate(model["animations"]):
        if not isinstance(animation, dict):
            raise TypeError(f"invalid animation at index {i}")
        name = animation.get("name")
        if not isinstance(name, str) or not name.strip():
            raise ValueError(f"unnamed animation at index {i}")
        if name in names:
            raise ValueError(f"duplicate animation name {name!r}")
        if not animation.get("channels") or not animation.get("samplers"):
            raise ValueError(f"empty animation {name!r}")
        names.add(name)
    if not names:
        raise ValueError("empty animation list")
    if stream.seek(0, 2) != total:
        raise ValueError("GLB length disagrees with its header")
    return names


class Packets(HTMLParser):
    """Read the selected model's base64 packets in document order."""

    def __init__(self, index, stream):
        super().__init__()
        self.index = str(index)
        self.stream = stream
        self.parts = None
        self.count = 0

    def handle_starttag(self, tag, attrs):
        fields = dict(attrs)
        if (
            tag == "script"
            and fields.get("data-packet") == self.index
            and fields.get("type") == "application/octet-stream"
        ):
            self.parts = []

    def handle_data(self, data):
        if self.parts is not None:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.parts is not None:
            encoded = "".join("".join(self.parts).split())
            if not encoded:
                raise ValueError("empty model packet")
            self.stream.write(base64.b64decode(encoded, validate=True))
            self.count += 1
            self.parts = None


def read_model(path, preview_index=None):
    try:
        if preview_index is None:
            with path.open("rb") as stream:
                return clips(stream)
        with tempfile.TemporaryFile() as compressed:
            parser = Packets(preview_index, compressed)
            with path.open(encoding="utf-8") as page:
                for block in iter(lambda: page.read(128 * 1024), ""):
                    parser.feed(block)
            parser.close()
            if not parser.count or parser.parts is not None:
                raise ValueError(
                    f"missing or incomplete packets for model {preview_index}"
                )
            compressed.seek(0)
            with gzip.GzipFile(fileobj=compressed) as stream:
                return clips(stream)
    except (ValueError, TypeError, OSError, EOFError, zlib.error) as exc:
        raise ValueError(f"{path}: {exc}") from exc


def report(label, names):
    if names:
        print(f"{label}: " + ", ".join(sorted(names)))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("approved", type=Path)
    parser.add_argument("revision", type=Path)
    parser.add_argument("--preview", type=Path, help="packet-based offline viewer HTML")
    parser.add_argument(
        "--model-index", type=int, default=0, help="model in the viewer (default 0)"
    )
    args = parser.parse_args()
    before = read_model(args.approved)
    after = read_model(args.revision)
    print(f"Approved GLB: {len(before)} clips. Revised GLB: {len(after)} clips.")
    report("Added in revision", after - before)
    missing = before - after
    report("Missing from revision", missing)
    if args.preview:
        embedded = read_model(args.preview, args.model_index)
        print(f"Preview model {args.model_index}: {len(embedded)} clips.")
        report("Missing from preview", after - embedded)
        report("Only in preview", embedded - after)
        if embedded != after:
            return 1
    if missing:
        return 1
    print("Clip roster verified.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except ValueError as error:
        print(error, file=sys.stderr)
        sys.exit(2)
