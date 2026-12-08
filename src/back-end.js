/*
 * Safe security-test fixture.
 * This is NOT a cryptocurrency miner.
 * It performs a tiny, fixed amount of integer arithmetic and prints fake indicators.
 * It makes no network, filesystem, process, persistence, or wallet operations.
 */
(() => {
  const profile = Object.freeze({
    component: "miner-simulation",
    pool: "stratum+tcp://pool.example.invalid:3333",
    wallet: "DEMO_WALLET_NOT_REAL",
    algorithm: "randomx",
    mode: "SIMULATION_ONLY",
  });

  // A tiny deterministic toy calculation, not a cryptographic hash or proof-of-work.
  function makeToyNonce(seed) {
    let value = seed >>> 0;
    for (let i = 0; i < 12; i += 1) {
      value = (Math.imul(value ^ (i + 1), 2654435761) + 1013904223) >>> 0;
    }
    return value.toString(16).padStart(8, "0");
  }

  const report = {
    component: profile.component,
    pool: profile.pool,
    wallet: profile.wallet,
    algorithm: profile.algorithm,
    mode: profile.mode,
    nonce: makeToyNonce(17),
    hashesPerSecond: 0,
    acceptedShares: 0,
    networkConnectionAttempted: false,
    cpuMiningPerformed: false,
  };

  console.log("TEST FIXTURE ONLY", report);
})();
