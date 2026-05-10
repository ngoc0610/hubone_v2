$ErrorActionPreference = "Stop"
$root = "D:\HuboneSpecs"
$backup = "D:\HuboneSpecs\backups\backup_before_v02_20260509_183936"

Write-Host "Restoring backup from: $backup" -ForegroundColor Yellow

Copy-Item "$backup\App.tsx" "$root\src\App.tsx" -Force
Copy-Item "$backup\huboneContent.ts" "$root\src\data\huboneContent.ts" -Force
Copy-Item "$backup\index.css" "$root\src\index.css" -Force -ErrorAction SilentlyContinue

Write-Host "Restore completed. Run: npm run dev" -ForegroundColor Green
