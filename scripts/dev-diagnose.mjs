import { appendFileSync, existsSync, readFileSync } from "fs";
import { execSync } from "child_process";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const LOG = join(dirname(fileURLToPath(import.meta.url)), "../.cursor/debug-684076.log");
const SESSION = "684076";
const PORT = 3000;

function log(hypothesisId, message, data) {
  appendFileSync(
    LOG,
    `${JSON.stringify({
      sessionId: SESSION,
      hypothesisId,
      location: "scripts/dev-diagnose.mjs",
      message,
      data,
      timestamp: Date.now(),
      runId: "pre-fix",
    })}\n`,
  );
}

function run(cmd) {
  try {
    return execSync(cmd, { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

function portPids(port) {
  const out = run(`lsof -ti :${port} 2>/dev/null`);
  return out ? out.split("\n").filter(Boolean) : [];
}

function processAlive(pid) {
  try {
    process.kill(Number(pid), 0);
    return true;
  } catch {
    return false;
  }
}

const lockPath = join(dirname(fileURLToPath(import.meta.url)), "../.next/dev/lock");
let lockData = null;
if (existsSync(lockPath)) {
  try {
    lockData = JSON.parse(readFileSync(lockPath, "utf8"));
  } catch {
    lockData = { parseError: true };
  }
}

const port3000Pids = portPids(PORT);
const port3001Pids = portPids(3001);
const nextProcs = run('pgrep -fl "next dev" 2>/dev/null');

// #region agent log H1
log("H1", "Port 3000 occupancy check", {
  port: PORT,
  pids: port3000Pids,
  inUse: port3000Pids.length > 0,
});
// #endregion

// #region agent log H2
log("H2", "Next.js dev lock file state", {
  lockExists: existsSync(lockPath),
  lockData,
  lockPidAlive: lockData?.pid ? processAlive(lockData.pid) : null,
});
// #endregion

// #region agent log H3
log("H3", "Running next dev processes", {
  processes: nextProcs || "none",
  count: nextProcs ? nextProcs.split("\n").length : 0,
});
// #endregion

// #region agent log H4
log("H4", "Port 3001 occupancy (fallback port)", {
  pids: port3001Pids,
  inUse: port3001Pids.length > 0,
});
// #endregion

// #region agent log H5
log("H5", "Startup conflict prediction", {
  portBlocked: port3000Pids.length > 0,
  lockBlocksSecondInstance:
    Boolean(lockData?.pid) && processAlive(lockData.pid),
  predictedFailure:
    port3000Pids.length > 0 ||
    (Boolean(lockData?.pid) && processAlive(lockData.pid)),
});
// #endregion
