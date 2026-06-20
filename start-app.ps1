$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
$node = 'C:\Users\sshnr\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe'
$vite = Join-Path $root 'node_modules\vite\bin\vite.js'

if (-not (Test-Path $node)) {
  $node = 'node'
}

if (-not (Test-Path $vite)) {
  Write-Host 'node_modules is missing. Run pnpm install first.'
  exit 1
}

Write-Host 'Starting the Meoreo app.'
Write-Host 'Open http://127.0.0.1:5173/ in your browser.'

# Run the dev server in the foreground. Closing this window stops the server.
& $node $vite --host 127.0.0.1 --port 5173
