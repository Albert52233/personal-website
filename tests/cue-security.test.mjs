import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, mkdir, readFile, readdir, rm } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";
import { randomBytes } from "node:crypto";
import sharp from "sharp";

const password = randomBytes(32).toString("base64url");
const servers = [];
let storage;
let app;
let unconfigured;
let hosted;
let oidc;
let cookie;
let png;
async function startServer(configured, hosted = false, oidc = false) {
  const socket = createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const port = socket.address().port;
  await new Promise((resolve) => socket.close(resolve));
  const env = {
    ...process.env,
    NODE_ENV: "production",
    CUE_ADMIN_PASSWORD: configured ? password : "",
    CUE_UPLOAD_DIR: storage,
    BLOB_READ_WRITE_TOKEN: "",
    BLOB_STORE_ID: oidc ? "store_test" : "",
    VERCEL_OIDC_TOKEN: oidc ? "test-oidc-token" : "",
    VERCEL: hosted ? "1" : "",
  };
  const child = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      String(port),
    ],
    { env, stdio: ["ignore", "pipe", "pipe"] },
  );
  let output = "";
  child.stdout.on("data", (data) => {
    output += data.toString();
  });
  child.stderr.on("data", (data) => {
    output += data.toString();
  });
  const server = { child, url: `http://127.0.0.1:${port}` };
  servers.push(server);
  for (let attempt = 0; attempt < 200; attempt++) {
    if (child.exitCode !== null)
      throw new Error(`Test server failed: ${output}`);
    try {
      const response = await fetch(`${server.url}/admin/cues`);
      if (response.ok) return server;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Test server did not start: ${output}`);
}
function headers(server, authenticated = false) {
  return { Origin: server.url, ...(authenticated ? { Cookie: cookie } : {}) };
}
async function upload(form, authenticated = true, extra = {}) {
  return fetch(`${app.url}/api/cues/upload`, {
    method: "POST",
    headers: { ...headers(app, authenticated), ...extra },
    body: form,
  });
}
function photoForm(bytes = png, filename = "photo.png", type = "image/png") {
  const form = new FormData();
  form.append("files", new Blob([bytes], { type }), filename);
  return form;
}

before(async () => {
  await mkdir(".data", { recursive: true });
  storage = await mkdtemp(path.join(process.cwd(), ".data", "cue-test-"));
  png = await sharp({
    create: { width: 3, height: 3, channels: 3, background: "#1967d2" },
  })
    .png()
    .toBuffer();
  unconfigured = await startServer(false);
  app = await startServer(true);
  hosted = await startServer(true, true);
  oidc = await startServer(true, true, true);
  const response = await fetch(`${app.url}/api/cues/owner/login`, {
    method: "POST",
    headers: { ...headers(app), "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  assert.equal(response.status, 200);
  const setCookie = response.headers.get("set-cookie");
  assert.match(setCookie, /HttpOnly/i);
  assert.match(setCookie, /Secure/i);
  assert.match(setCookie, /SameSite=Strict/i);
  assert(!setCookie.includes(password));
  cookie = setCookie.split(";")[0];
});
after(async () => {
  for (const { child } of servers) {
    if (child.exitCode === null) {
      child.kill("SIGTERM");
      await Promise.race([
        once(child, "exit"),
        new Promise((resolve) => setTimeout(resolve, 5000)),
      ]);
      if (child.exitCode === null) child.kill("SIGKILL");
    }
  }
  if (storage) await rm(storage, { recursive: true, force: true });
});

test("public collection and anonymous owner page contain no upload controls or secret", async () => {
  const publicPage = await fetch(`${app.url}/cues`);
  const html = await publicPage.text();
  assert.equal(publicPage.status, 200);
  assert(!html.includes('type="file"'));
  assert(!html.includes("Upload photos"));
  assert(!html.includes("/admin/cues"));
  assert(!html.includes(password));
  const ownerPage = await fetch(`${app.url}/admin/cues`);
  const ownerHtml = await ownerPage.text();
  assert.match(ownerHtml, /Owner sign-in/);
  assert(!ownerHtml.includes('type="file"'));
  assert(!ownerHtml.includes(password));
  assert.match(ownerHtml, /name="robots" content="noindex, nofollow"/);
  assert.match(ownerPage.headers.get("cache-control"), /no-store/);
});
test("missing configuration fails closed for sign-in and uploads", async () => {
  const response = await fetch(`${unconfigured.url}/api/cues/owner/login`, {
    method: "POST",
    headers: { ...headers(unconfigured), "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  assert.equal(response.status, 503);
  assert.equal(
    (
      await fetch(`${unconfigured.url}/api/cues/upload`, {
        method: "POST",
        headers: headers(unconfigured),
        body: photoForm(),
      })
    ).status,
    401,
  );
});
test("Vercel uploads stay disabled until persistent storage is connected", async () => {
  const response = await fetch(`${hosted.url}/api/cues/upload`, {
    method: "POST",
    headers: { Origin: hosted.url, Cookie: cookie },
    body: photoForm(),
  });
  assert.equal(response.status, 503);
  assert.equal((await fetch(`${hosted.url}/api/cues/photos`)).status, 200);
  const html = await (
    await fetch(`${hosted.url}/admin/cues`, { headers: { Cookie: cookie } })
  ).text();
  assert.match(html, /Connect photo storage/);
  const picker = html.match(/<input[^>]*id="cue-files"[^>]*>/)?.[0];
  assert(picker);
  assert(
    !picker.includes('disabled=""'),
    "Local file selection works before storage setup",
  );
  assert.match(html, /<button[^>]*disabled=""[^>]*>Upload photos<\/button>/);
});

test("automatic Vercel Blob credentials enable owner uploads without a read-write token", async () => {
  // Only inspect the owner page. These test credentials must never call Blob.
  const html = await (
    await fetch(`${oidc.url}/admin/cues`, { headers: { Cookie: cookie } })
  ).text();
  assert(!html.includes("Connect photo storage"));
  const picker = html.match(/<input[^>]*id="cue-files"[^>]*>/)?.[0];
  assert(picker);
  assert(!picker.includes('disabled=""'));
  assert.match(html, /<button[^>]*>Upload photos<\/button>/);
  assert(!html.match(/<button[^>]*disabled=""[^>]*>Upload photos<\/button>/));
});

test("anonymous and invalid sessions cannot write files", async () => {
  assert.equal((await upload(photoForm(), false)).status, 401);
  assert.equal(
    (await upload(photoForm(), false, { Cookie: "cue-owner=not-a-session" }))
      .status,
    401,
  );
  assert.deepEqual(await readdir(storage), []);
});
test("wrong passwords and malformed sign-in requests are rejected", async () => {
  const request = (body, ip) =>
    fetch(`${app.url}/api/cues/owner/login`, {
      method: "POST",
      headers: {
        ...headers(app),
        "Content-Type": "application/json",
        "X-Forwarded-For": ip,
      },
      body,
    });
  assert.equal(
    (await request(JSON.stringify({ password: "wrong" }), "192.0.2.10")).status,
    401,
  );
  assert.equal((await request("{", "192.0.2.11")).status, 400);
  assert.equal(
    (
      await request(
        JSON.stringify({ password: "x".repeat(5000) }),
        "192.0.2.12",
      )
    ).status,
    413,
  );
});
test("cross-origin sign-in, upload, and logout are rejected", async () => {
  for (const route of ["owner/login", "owner/logout"]) {
    const response = await fetch(`${app.url}/api/cues/${route}`, {
      method: "POST",
      headers: {
        Origin: "https://another-site.example",
        Cookie: cookie,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password }),
    });
    assert.equal(response.status, 403);
  }
  assert.equal(
    (
      await upload(photoForm(), true, {
        Origin: "https://another-site.example",
      })
    ).status,
    403,
  );
});
test("owner login is throttled after five failed attempts", async () => {
  for (let attempt = 0; attempt < 6; attempt++) {
    const response = await fetch(`${app.url}/api/cues/owner/login`, {
      method: "POST",
      headers: {
        ...headers(app),
        "Content-Type": "application/json",
        "X-Forwarded-For": "192.0.2.20",
      },
      body: JSON.stringify({ password: "incorrect" }),
    });
    assert.equal(response.status, attempt < 5 ? 401 : 429);
    if (attempt === 5) assert(Number(response.headers.get("retry-after")) > 0);
  }
});
test("only an authenticated owner receives the upload form", async () => {
  const response = await fetch(`${app.url}/admin/cues`, {
    headers: { Cookie: cookie },
  });
  const html = await response.text();
  assert.match(html, /type="file"/);
  assert.match(html, /Upload photos/);
  assert(!html.includes(password));
  assert.match(response.headers.get("cache-control"), /no-store/);
});
test("invalid images, oversized batches, and excessive file counts are rejected without partial writes", async () => {
  assert.equal((await upload(new FormData())).status, 400);
  assert.equal((await upload(photoForm("not an image"))).status, 400);
  assert.equal(
    (
      await upload(
        photoForm(
          '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"></svg>',
          "x.svg",
          "image/svg+xml",
        ),
      )
    ).status,
    400,
  );
  assert.equal(
    (await upload(photoForm(new Uint8Array(4 * 1024 * 1024 + 1)))).status,
    413,
  );
  const excessive = new FormData();
  for (let i = 0; i < 11; i++)
    excessive.append(
      "files",
      new Blob([png], { type: "image/png" }),
      `${i}.png`,
    );
  assert.equal((await upload(excessive)).status, 400);
  const mixed = photoForm();
  mixed.append(
    "files",
    new Blob(["invalid"], { type: "image/png" }),
    "invalid.png",
  );
  assert.equal((await upload(mixed)).status, 400);
  assert.deepEqual(await readdir(storage), []);
});
test("owner can upload a photo, and visitors can immediately list and view it", async () => {
  const response = await upload(photoForm(png, "../../photo.html"));
  assert.equal(response.status, 201);
  const { uploaded } = await response.json();
  assert.equal(uploaded.length, 1);
  assert.match(uploaded[0], /^\/api\/cues\/photos\/[0-9a-f-]{36}\.png$/);
  const listing = await fetch(`${app.url}/api/cues/photos`);
  assert((await listing.json()).photos.includes(uploaded[0]));
  const image = await fetch(app.url + uploaded[0]);
  assert.equal(image.status, 200);
  assert.equal(image.headers.get("content-type"), "image/png");
  assert.equal(image.headers.get("x-content-type-options"), "nosniff");
  assert.deepEqual(Buffer.from(await image.arrayBuffer()), png);
  assert.deepEqual(
    await readFile(path.join(storage, uploaded[0].split("/").pop())),
    png,
  );
});
test("invalid filenames and missing photos return 404", async () => {
  for (const filename of [
    "not-a-photo.png",
    "00000000-0000-4000-8000-000000000000.png",
    "secret.txt",
  ]) {
    assert.equal(
      (await fetch(`${app.url}/api/cues/photos/${filename}`)).status,
      404,
    );
  }
});
test("sign-out clears the owner cookie and anonymous uploads stay blocked", async () => {
  const response = await fetch(`${app.url}/api/cues/owner/logout`, {
    method: "POST",
    headers: headers(app, true),
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("set-cookie"), /Max-Age=0/i);
  cookie = "";
  assert.equal((await upload(photoForm())).status, 401);
});
