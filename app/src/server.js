const http = require("node:http");
const { URL } = require("node:url");

const port = process.env.PORT || 3000;

const tasks = [
  {
    id: 1,
    title: "Build Docker image",
    completed: false
  },
  {
    id: 2,
    title: "Deploy to Kubernetes",
    completed: false
  }
];

const metrics = {
  startedAt: Date.now(),
  requests: 0
};

function sendJson(res, statusCode, body) {
  const payload = JSON.stringify(body);

  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(payload)
  });
  res.end(payload);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      if (!body) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(error);
      }
    });
  });
}

function sendMetrics(res) {
  const uptimeSeconds = Math.floor((Date.now() - metrics.startedAt) / 1000);
  const body = [
    "# HELP task_api_http_requests_total Total HTTP requests handled by the task API.",
    "# TYPE task_api_http_requests_total counter",
    `task_api_http_requests_total ${metrics.requests}`,
    "# HELP task_api_uptime_seconds Task API process uptime in seconds.",
    "# TYPE task_api_uptime_seconds gauge",
    `task_api_uptime_seconds ${uptimeSeconds}`,
    ""
  ].join("\n");

  res.writeHead(200, {
    "Content-Type": "text/plain; version=0.0.4; charset=utf-8",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}

async function requestHandler(req, res) {
  metrics.requests += 1;

  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/") {
    sendJson(res, 200, {
      name: "Cloud Native DevOps Portfolio API",
      status: "running",
      endpoints: ["/health", "/tasks", "/metrics"]
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/health") {
    sendJson(res, 200, {
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/tasks") {
    sendJson(res, 200, tasks);
    return;
  }

  if (req.method === "POST" && url.pathname === "/tasks") {
    try {
      const { title } = await readJson(req);

      if (!title || typeof title !== "string") {
        sendJson(res, 400, {
          error: "Task title is required."
        });
        return;
      }

      const task = {
        id: tasks.length + 1,
        title,
        completed: false
      };

      tasks.push(task);
      sendJson(res, 201, task);
      return;
    } catch (error) {
      sendJson(res, 400, {
        error: "Invalid JSON body."
      });
      return;
    }
  }

  if (req.method === "GET" && url.pathname === "/metrics") {
    sendMetrics(res);
    return;
  }

  sendJson(res, 404, {
    error: "Not found."
  });
}

function createServer() {
  return http.createServer(requestHandler);
}

if (require.main === module) {
  createServer().listen(port, () => {
    console.log(`Task API listening on port ${port}`);
  });
}

module.exports = { createServer };
