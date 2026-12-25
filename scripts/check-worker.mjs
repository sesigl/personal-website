// Starts the finished build in the runtime of Cloudflare and requests a few pages.
// The unit tests run in Node.js and the build only renders the static pages, so neither
// notices when an updated package breaks the pages that are rendered on request.
//
// Needs a finished `npm run build`. Uses made-up secrets and touches no real service.
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

const START_TIMEOUT_MS = 60_000;
const REQUEST_TIMEOUT_MS = 20_000;

const PASSWORD = "check-worker";
const BINDINGS = {
  DATABASE_URL: "postgresql://check:check@check.invalid/check",
  USER_SECRET_KEY: PASSWORD,
  ADMIN_PASSWORD: PASSWORD,
  AWS_ACCESS_KEY_ID: PASSWORD,
  AWS_SECRET_ACCESS_KEY: PASSWORD,
  AWS_REGION: "eu-central-1",
  TURNSTILE_SECRET_KEY: PASSWORD,
};
const signedIn = { authorization: `Basic ${Buffer.from(`admin:${PASSWORD}`).toString("base64")}` };

const CHECKS = [
  { path: "/", status: 200 },
  { path: "/de/", status: 200 },
  { path: "/search?q=test", status: 200 },
  { path: "/de/suche?q=test", status: 200 },
  { path: "/admin", status: 401 },
  { path: "/admin", status: 200, headers: signedIn, name: "/admin, signed in" },
  // Must stay closed: it would show any foreign page under our own address.
  { path: "/_image?href=https%3A%2F%2Fexample.com%2F", status: 404 },
];

function freePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitUntilStarted(url, worker) {
  const end = Date.now() + START_TIMEOUT_MS;
  while (Date.now() < end) {
    if (worker.exitCode !== null) throw new Error("The local server stopped.");
    try {
      await fetch(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
      return;
    } catch {
      await sleep(500);
    }
  }
  throw new Error(`The local server did not start within ${START_TIMEOUT_MS / 1000} seconds.`);
}

const port = await freePort();
const url = `http://127.0.0.1:${port}`;
const bindings = Object.entries(BINDINGS).flatMap(([name, value]) => ["--binding", `${name}=${value}`]);
const worker = spawn("npx", ["wrangler", "pages", "dev", "--ip", "127.0.0.1", "--port", String(port), ...bindings], {
  detached: true, // Its own process group, so that the runtime it starts is stopped with it.
  env: { ...process.env, WRANGLER_SEND_METRICS: "false" },
  stdio: ["ignore", "pipe", "pipe"],
});
let log = "";
for (const stream of [worker.stdout, worker.stderr]) stream.on("data", (data) => (log += data));

const problems = [];
try {
  await waitUntilStarted(url, worker);
  for (const { path, status, headers, name = path } of CHECKS) {
    const response = await fetch(url + path, { headers, redirect: "manual", signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
    await response.arrayBuffer();
    console.log(`${response.status === status ? "ok  " : "FAIL"} ${response.status} ${name}`);
    if (response.status !== status) problems.push(`${name}: expected ${status}, got ${response.status}`);
  }
} catch (error) {
  problems.push(error.message);
} finally {
  if (worker.exitCode === null) process.kill(-worker.pid, "SIGTERM");
}

if (problems.length > 0) {
  console.error(`${log}\nThe built site does not work in the runtime of Cloudflare:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log("The built site works in the runtime of Cloudflare.");
