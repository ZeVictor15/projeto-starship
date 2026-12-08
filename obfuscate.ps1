# Run from this folder in PowerShell. This uses the official npm CLI package
# to regenerate the output from the harmless simulation source only.
New-Item -ItemType Directory -Force -Path .\dist | Out-Null
npx --yes javascript-obfuscator .\src\miner-simulation.js `
  --output .\dist\miner-simulation.obfuscated.js `
  --compact true `
  --string-array true `
  --string-array-encoding base64 `
  --string-array-threshold 1 `
  --control-flow-flattening true `
  --control-flow-flattening-threshold 0.75 `
  --identifier-names-generator hexadecimal `
  --self-defending true
