param()

$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$ChangeFile = Join-Path $Root "tools\change_input.txt"

if (!(Test-Path $ChangeFile)) {
  Write-Host "Cannot find tools\change_input.txt" -ForegroundColor Red
  Write-Host "Please paste your patch into tools\change_input.txt first." -ForegroundColor Yellow
  exit 1
}

$Raw = Get-Content -Raw -Encoding UTF8 $ChangeFile

$Pattern = '(?s)\[FILE:\s*(?<path>[^\]]+)\]\s*```[^\r\n]*\r?\n(?<content>.*?)\r?\n```'
$Matches = [regex]::Matches($Raw, $Pattern)

if ($Matches.Count -eq 0) {
  Write-Host "No valid [FILE: path] blocks found in tools\change_input.txt" -ForegroundColor Red
  Write-Host "Expected format:" -ForegroundColor Yellow
  Write-Host "[FILE: src/App.tsx]"
  Write-Host '```tsx'
  Write-Host "// file content"
  Write-Host '```'
  exit 1
}

$Timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$BackupRoot = Join-Path $Root "backups\$Timestamp"
New-Item -ItemType Directory -Force -Path $BackupRoot | Out-Null

foreach ($Match in $Matches) {
  $RelPath = $Match.Groups["path"].Value.Trim()
  $Content = $Match.Groups["content"].Value

  $TargetPath = Join-Path $Root $RelPath
  $TargetDir = Split-Path -Parent $TargetPath

  if (!(Test-Path $TargetDir)) {
    New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null
  }

  if (Test-Path $TargetPath) {
    $BackupPath = Join-Path $BackupRoot $RelPath
    $BackupDir = Split-Path -Parent $BackupPath

    if (!(Test-Path $BackupDir)) {
      New-Item -ItemType Directory -Force -Path $BackupDir | Out-Null
    }

    Copy-Item $TargetPath $BackupPath -Force
  }

  Set-Content -Path $TargetPath -Value $Content -Encoding UTF8 -NoNewline
  Write-Host "Updated: $RelPath" -ForegroundColor Green
}

Write-Host ""
Write-Host "Patch applied successfully." -ForegroundColor Green
Write-Host "Backup saved to: backups\$Timestamp" -ForegroundColor Cyan
