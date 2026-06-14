import { appendFileSync, existsSync, readFileSync, unlinkSync } from "fs";
import { execSync, spawnSync } from "child_process";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const LOG = join(ROOT, ".cursor/debug-684076.log");
const SESSION = "684076";
const PORT = 3000;
const LOCK_PATH = join(ROOT, ".next/dev/lock");
const restart = process.argv.includes("--restart");

function log(hypothesisId, message, data, runId = "post-fix") {
  appendFileSync(
    LOG,
    `${JSON.stringify({
      sessionId: SESSION,
      hypothesisId,
      location: "scripts/dev-start.mjs",
      message,
      data,
      timestamp: Date.now(),
      runId,
    })}\n`,
  );
}

function run(cmd) {
  try {
    return execSync(cmd, { encoding: "utf8", cwd: ROOT }).trim();
  } catch {
    return "";
  }
}

function portPids(port) {
  const out = run(`lsof -ti :${port}`);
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

function killPid(pid) {
  try {
    process.kill(Number(pid), "SIGTERM");
    return true;
  } catch {
    return false;
  }
}

function readLock() {
  if (!existsSync(LOCK_PATH)) return null;
  try {
    return JSON.parse(readFileSync(LOCK_PATH, "utf8"));
  } catch {
    return { parseError: true };
  }
}

// Keep diagnostic instrumentation
spawnSync("node", ["scripts/dev-diagnose.mjs"], { cwd: ROOT, stdio: "inherit" });

const lock = readLock();
const lockAlive = lock?.pid ? processAlive(lock.pid) : false;

if (lockAlive && !restart) {
  // #region agent log H2-fix
  log("H2-fix", "Existing dev server detected — skipping duplicate start", {
    pid: lock.pid,
    appUrl: lock.appUrl ?? `http://localhost:${PORT}`,
    action: "exit-success",
  });
  // #endregion
  console.log(`\n✓ Dev server already running at ${lock.appUrl ?? `http://localhost:${PORT}`}`);
  console.log('  Use "npm run dev:restart" to stop and start fresh.\n');
  process.exit(0);
}

if (restart && lockAlive) {
  // #region agent log H3-fix
  log("H3-fix", "Restart requested — stopping existing dev server", {
    pid: lock.pid,
  });
  // #endregion
  killPid(lock.pid);
  run("sleep 1");
}

if (existsSync(LOCK_PATH)) {
  const stale = !lock?.pid || !processAlive(lock.pid);
  if (stale) {
    // #region agent log H2-fix
    log("H2-fix", "Removed stale dev lock file", { lockPath: LOCK_PATH, lock });
    // #endregion
    unlinkSync(LOCK_PATH);
  }
}

const blockingPids = portPids(PORT).filter((pid) => pid !== String(process.pid));
if (blockingPids.length > 0) {
  if (restart) {
    // #region agent log H1-fix
    log("H1-fix", "Restart requested — freeing port", { port: PORT, pids: blockingPids });
    // #endregion
    for (const pid of blockingPids) killPid(pid);
    run("sleep 1");
  } else {
    const stillBlocked = portPids(PORT);
    if (stillBlocked.length > 0) {
      // #region agent log H1-fix
      log("H1-fix", "Port blocked by unknown process", {
        port: PORT,
        pids: stillBlocked,
        action: "exit-error",
      });
      // #endregion
      console.error(`\n✗ Port ${PORT} is in use by PID(s): ${stillBlocked.join(", ")}`);
      console.error(`  Run: lsof -ti :${PORT} | xargs kill -9`);
      console.error('  Or use: npm run dev:restart\n');
      process.exit(1);
    }
  }
}

// #region agent log H5-fix
log("H5-fix", "Starting next dev", { port: PORT, restart });
// #endregion

const result = spawnSync("npx", ["next", "dev", `--port`, String(PORT)], {
  cwd: ROOT,
  stdio: "inherit",
  env: process.env,
});

process.exit(result.status ?? 1);
