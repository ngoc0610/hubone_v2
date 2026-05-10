from __future__ import annotations

import json
import re
import shutil
import subprocess
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BACKUPS = ROOT / "backups"

FILE_BLOCK_RE = re.compile(
    r"\[FILE:\s*(.*?)\]\s*```[a-zA-Z0-9_-]*\s*\n(.*?)\n```",
    re.DOTALL,
)


def get_clipboard_text() -> str:
    result = subprocess.run(
        ["powershell", "-NoProfile", "-Command", "Get-Clipboard -Raw"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=True,
    )
    return result.stdout


def safe_target_path(raw_path: str) -> Path:
    raw_path = raw_path.strip().strip('"').strip("'")

    # Allow either relative paths or full D:\HuboneSpecs\... paths
    candidate = Path(raw_path)
    if candidate.is_absolute():
        target = candidate.resolve()
    else:
        target = (ROOT / raw_path).resolve()

    try:
        target.relative_to(ROOT.resolve())
    except ValueError as exc:
        raise ValueError(f"Unsafe path outside project root: {raw_path}") from exc

    return target


def backup_file(target: Path, backup_dir: Path) -> str | None:
    if not target.exists():
        return None

    rel = target.relative_to(ROOT)
    backup_target = backup_dir / rel
    backup_target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(target, backup_target)
    return str(rel).replace("\\", "/")


def main() -> None:
    text = get_clipboard_text()
    matches = FILE_BLOCK_RE.findall(text)

    if not matches:
        raise SystemExit(
            "No patch blocks found in clipboard.\n"
            "Copy a patch that contains blocks like:\n"
            "[FILE: src/App.tsx]\n```tsx\n...\n```"
        )

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_dir = BACKUPS / f"backup_before_patch_{timestamp}"
    backup_dir.mkdir(parents=True, exist_ok=True)

    manifest = {
        "created_at": timestamp,
        "root": str(ROOT),
        "files": [],
    }

    print(f"Project root: {ROOT}")
    print(f"Backup folder: {backup_dir}")
    print(f"Patch files detected: {len(matches)}")

    for raw_path, content in matches:
        target = safe_target_path(raw_path)
        rel = target.relative_to(ROOT)
        backed_up = backup_file(target, backup_dir)

        target.parent.mkdir(parents=True, exist_ok=True)

        # Normalize line endings for code files
        normalized_content = content.replace("\r\n", "\n").rstrip() + "\n"
        target.write_text(normalized_content, encoding="utf-8")

        manifest["files"].append({
            "path": str(rel).replace("\\", "/"),
            "backed_up": backed_up is not None,
        })

        print(f"Applied: {rel}")

    (backup_dir / "manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )

    print("")
    print("Patch applied successfully.")
    print(f"Backup created: {backup_dir}")
    print("Run dev server: go dev")
    print("Restore latest backup: go restore")


if __name__ == "__main__":
    main()
