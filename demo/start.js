// `npm run demo`: the app on http://localhost:3001 with made-up data.
// Nothing here is part of the production build.
const path = require("path");
const { spawn } = require("child_process");
const startDemoApi = require("./server");

startDemoApi(8001);

// variables set here take priority over the ones in .env
const app = spawn(process.execPath, [require.resolve("react-scripts/scripts/start")], {
  cwd: path.join(__dirname, ".."),
  stdio: "inherit",
  env: {
    ...process.env,
    REACT_APP_AUTH_API_BASE: "http://127.0.0.1:8001",
    PORT: "3001",
    BROWSER: process.env.BROWSER || "none",
  },
});
app.on("exit", (code) => process.exit(code ?? 0));
