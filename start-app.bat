@echo off
set ROOT=%~dp0
cd /d "%ROOT%"
set NODE=C:\Users\sshnr\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe
set VITE=%ROOT%node_modules\vite\bin\vite.js

if not exist "%NODE%" set NODE=node

if not exist "%VITE%" (
  echo node_modules is missing. Run pnpm install first.
  pause
  exit /b 1
)

echo Starting the Meoreo app.
echo Open http://127.0.0.1:5173/ in your browser.

rem Run the dev server. Closing this window stops the server.
"%NODE%" "%VITE%" --host 127.0.0.1 --port 5173
pause
