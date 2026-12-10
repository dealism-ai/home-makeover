#!/usr/bin/env python3
"""Rebuild the Codex plugin and standalone skill ZIPs without touching Claude."""

from pathlib import Path
import json
import zipfile


REPO = Path(__file__).resolve().parents[1]
PLUGIN = REPO / "plugins/home-makeover-codex"
DIST = REPO / "dist"


def package(source: Path, destination: Path, archive_root: str) -> None:
    with zipfile.ZipFile(destination, "w", zipfile.ZIP_DEFLATED) as archive:
        for path in sorted(source.rglob("*")):
            if path.is_symlink():
                raise ValueError(f"Symlink is not allowed: {path}")
            if not path.is_file() or "__pycache__" in path.parts:
                continue
            if path.suffix == ".pyc" or path.name == ".DS_Store":
                continue
            info = zipfile.ZipInfo(
                f"{archive_root}/{path.relative_to(source).as_posix()}",
                date_time=(1980, 1, 1, 0, 0, 0),
            )
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o100644 << 16
            archive.writestr(info, path.read_bytes())
    with zipfile.ZipFile(destination) as archive:
        if archive.testzip() is not None:
            raise ValueError(f"Invalid ZIP: {destination}")


def main() -> None:
    manifest = json.loads((PLUGIN / "plugin.json").read_text())
    compat = json.loads((PLUGIN / ".codex-plugin/plugin.json").read_text())
    for key in ("name", "version"):
        assert manifest[key] == compat[key], key
    assert manifest["extensions"]["com.openai"]["interface"] == compat["interface"]
    assert len(compat["interface"]["shortDescription"]) <= 30
    DIST.mkdir(exist_ok=True)
    package(PLUGIN, DIST / "home-makeover-codex.zip", manifest["name"])
    package(
        PLUGIN / "skills/home-makeover",
        DIST / "home-makeover-codex-skill.zip",
        "home-makeover",
    )
    print(f"Built Codex plugin and standalone skill {manifest['version']} in dist/")


if __name__ == "__main__":
    main()
