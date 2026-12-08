# Guardian: obfuscated dependency / code-analysis fixture

This sample is deliberately harmless. It contains decoy mining-related labels and a fake
pool host under the reserved `.invalid` domain, but it is **not** a cryptocurrency miner.

It does not implement a mining algorithm, perform proof-of-work, connect to a pool, access a
wallet, create files, spawn processes, persist, or attempt evasion. The only computation is
a fixed 12-iteration integer toy calculation for a deterministic demo value.

## Files

- `dist/miner-simulation.obfuscated.js`: obfuscated-style sample for static review.
- `src/miner-simulation.js`: readable reference source; keep this out of the blind test if
  you want to evaluate whether Guardian can infer behavior from the obfuscated sample.
- `obfuscate.ps1`: regenerates the output with the npm `javascript-obfuscator` CLI.

## Regenerate using javascript-obfuscator

Run PowerShell in this directory:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\obfuscate.ps1
```

The script invokes `npx`, which may download the obfuscator package. It only processes the
benign source file in this lab. Review the package source and version according to your
organization's software-supply-chain policy before using it in a controlled environment.
