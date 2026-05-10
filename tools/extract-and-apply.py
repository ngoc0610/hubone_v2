from __future__ import annotations

import json
import re
import shutil
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INPUT_FILE = ROOT / "tools" / "change_input.txt"
BACKUPS = ROOT / "backups"

FILE_BLOCK_RE = re.compile(
    r"\[FILE:\s*(.*?)\]\s*```[a-zA-Z0-9_-]*\s*\n(.*?)\n```",
    re.DOTALL,
)

def safe_target_path(raw_path: str) -> Path:
    raw_path = raw_path.strip().strip('"').strip("'")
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

def backup_file(target: Path, backup_dir: Path) -> bool:
    if not target.exists():
        return False

    rel = target.relative_to(ROOT)
    backup_target = backup_dir / rel
    backup_target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(target, backup_target)
    return True

def main() -> None:
    if not INPUT_FILE.exists():
        raise SystemExit(f"Missing input file: {INPUT_FILE}")

    text = INPUT_FILE.read_text(encoding="utf-8")
    matches = FILE_BLOCK_RE.findall(text)

    if not matches:
        raise SystemExit(
            "No patch blocks found in tools/change_input.txt.\n"
            "Paste patch blocks like:\n"
            "[FILE: src/App.tsx]\n```tsx\n...\n```"
        )

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_dir = BACKUPS / f"backup_before_patch_{timestamp}"
    backup_dir.mkdir(parents=True, exist_ok=True)

    manifest = {
        "created_at": timestamp,
        "root": str(ROOT),
        "input_file": str(INPUT_FILE),
        "files": []
    }

    print("")
    print("HubOne patch runner")
    print("-------------------")
    print(f"Project root : {ROOT}")
    print(f"Input file   : {INPUT_FILE}")
    print(f"Backup folder: {backup_dir}")
    print(f"Files found  : {len(matches)}")
    print("")

    for raw_path, content in matches:
        target = safe_target_path(raw_path)
        rel = target.relative_to(ROOT)

        existed = backup_file(target, backup_dir)

        target.parent.mkdir(parents=True, exist_ok=True)
        normalized = content.replace("\r\n", "\n").rstrip() + "\n"
        target.write_text(normalized, encoding="utf-8")

        manifest["files"].append({
            "path": str(rel).replace("\\", "/"),
            "backed_up": existed
        })

        status = "updated" if existed else "created"
        print(f"{status.upper():7} {rel}")

    (backup_dir / "manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False),
        encoding="utf-8"
    )

    print("")
    print("Patch applied successfully.")
    print(f"Backup created: {backup_dir}")
    print("")
    print("Next:")
    print("  .\\go.bat dev      # run website")
    print("  .\\go.bat build    # test build")
    print("  .\\go.bat restore  # restore latest backup")
    print("")

if __name__ == "__main__":
    main()
