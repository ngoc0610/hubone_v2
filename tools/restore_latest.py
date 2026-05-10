from __future__ import annotations

import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BACKUPS = ROOT / "backups"

def main() -> None:
    backup_dirs = sorted(
        [p for p in BACKUPS.glob("backup_before_patch_*") if p.is_dir()],
        reverse=True
    )

    if not backup_dirs:
        raise SystemExit("No backup found.")

    latest = backup_dirs[0]
    manifest_path = latest / "manifest.json"

    if not manifest_path.exists():
        raise SystemExit(f"Missing manifest.json in: {latest}")

    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

    print("")
    print(f"Restoring latest backup: {latest}")
    print("")

    restored = 0
    skipped = 0

    for item in manifest.get("files", []):
        rel = item["path"]
        backup_file = latest / rel
        target_file = ROOT / rel

        if backup_file.exists():
            target_file.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(backup_file, target_file)
            print(f"RESTORED {rel}")
            restored += 1
        else:
            print(f"SKIPPED  {rel} - new file had no previous backup")
            skipped += 1

    print("")
    print(f"Restore completed. Restored: {restored}. Skipped: {skipped}.")
    print("Run: .\\go.bat dev")
    print("")

if __name__ == "__main__":
    main()
