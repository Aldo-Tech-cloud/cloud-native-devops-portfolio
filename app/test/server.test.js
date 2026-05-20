const test = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("../src/server");

function startTestServer() {
  return new Promise((resolve) => {
    const server = createServer();

    server.listen(0, () => {
      const { port } = server.address();

      resolve({
        server,
        baseUrl: `http://127.0.0.1:${port}`
      });
    });
  });
}

async function request(path, options) {
  const { server, baseUrl } = await startTestServer();

  try {
    const response = await fetch(`${baseUrl}${path}`, options);
    const contentType = response.headers.get("content-type") || "";
    const body = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    return {
      status: response.status,
      body
    };
  } finally {
    server.close();
  }
}

test("GET /health returns healthy status", async () => {
  const response = await request("/health");

  assert.equal(response.status, 200);
  assert.equal(response.body.status, "ok");
});

test("GET /tasks returns task list", async () => {
  const response = await request("/tasks");

  assert.equal(response.status, 200);
  assert.equal(Array.isArray(response.body), true);
});

test("POST /tasks creates a task", async () => {
  const response = await request("/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: "Write portfolio README"
    })
  });

  assert.equal(response.status, 201);
  assert.equal(response.body.title, "Write portfolio README");
  assert.equal(response.body.completed, false);
});

test("POST /tasks validates title", async () => {
  const response = await request("/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({})
  });

  assert.equal(response.status, 400);
  assert.equal(response.body.error, "Task title is required.");
});
