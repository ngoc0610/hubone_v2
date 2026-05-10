@echo off
setlocal
cd /d "%~dp0"

REM Usage:
REM go       = apply patch + run dev
REM go dev   = run dev only
REM go patch = apply patch only

if /I "%~1"=="dev" goto DEV_ONLY
if /I "%~1"=="patch" goto PATCH_ONLY
goto PATCH_AND_DEV

:PATCH_ONLY
call :APPLY_PATCH
exit /b %ERRORLEVEL%

:DEV_ONLY
call :RUN_DEV
exit /b %ERRORLEVEL%

:PATCH_AND_DEV
call :APPLY_PATCH
if errorlevel 1 exit /b %ERRORLEVEL%
call :RUN_DEV
exit /b %ERRORLEVEL%

:APPLY_PATCH
if not exist "%~dp0PATCH_AND_RUN.ps1" (
  echo Cannot find PATCH_AND_RUN.ps1 in current folder.
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0PATCH_AND_RUN.ps1"
exit /b %ERRORLEVEL%

:RUN_DEV
npm run dev
exit /b %ERRORLEVEL%
