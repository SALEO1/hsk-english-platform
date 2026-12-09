@echo off
REM Opens the Chinese + English platform at http://localhost:8090
REM The server runs in a small minimized window: keep it open while you study.
cd /d "%~dp0"
set URL=http://localhost:8090

REM Already running? Just open the browser.
powershell -NoProfile -Command "try { (Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 '%URL%') | Out-Null; exit 0 } catch { exit 1 }"
if %errorlevel%==0 goto open

REM Find Python (python, then the py launcher).
set PY=
where python >nul 2>nul && set PY=python
if not defined PY where py >nul 2>nul && set PY=py
if not defined PY (
  echo Python ma kaynch. Ghadi nhel l-platform bla server ^(l-progress ghaykoun bo7do^).
  start "" "%~dp0app\index.html"
  goto :eof
)

start "HSK server - khalliha m7loula" /min %PY% -m http.server 8090 --directory app

REM Wait until the server answers (max ~15 s), then open the browser.
for /l %%i in (1,1,30) do (
  powershell -NoProfile -Command "try { (Invoke-WebRequest -UseBasicParsing -TimeoutSec 1 '%URL%') | Out-Null; exit 0 } catch { exit 1 }"
  if not errorlevel 1 goto open
  timeout /t 1 /nobreak >nul
)
echo Server ma bghach ybda. Chouf l-window "HSK server" bach tchouf l-erreur.
pause
goto :eof

:open
start "" "%URL%"
