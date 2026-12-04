import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Bitcoin price call for 21:00 WIB (14:00 UTC) on 5 December 2026.
// The forecast is a fixed string: deterministic by construction, so two
// runs produce byte-identical output.
const FORECAST =
  "BTC $52,900 at 21:00 WIB 5 Dec. Quantum-panic flush is done: $2B liquidated, $50,730 low held twice, dip buyers held $50,000. Price climbs back to the $52,884 on-chain realized price and stalls there. Break below $50,730 voids it; $49,500 opens next.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (FORECAST.length < 1 || FORECAST.length > 280) {
  throw new Error(
    `forecast must be 1-280 characters, got ${FORECAST.length}`,
  );
}

writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
