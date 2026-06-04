import { spawn } from 'child_process';
import { createInterface } from 'readline';

const server = spawn('npx', ['@testsprite/testsprite-mcp@latest'], {
  shell: true,
  env: { ...process.env, TESTSPRITE_API_KEY: 'sk-user-24hBdc80XVvkiHexwDlOMuFHuj0T1Z-ZSFCOJnPIyfvPbduk4xiW5a1LeKl3K5m45T5WGBC9g1tHj2h3JSo45CYQjyxRFqzUgiEo6lYhbQpjcB59g1Pq7pt5LKM2-KiVNE0' }
});

const rl = createInterface({ input: server.stdout });
let reqId = 1;

function callTool(name, args) {
  return new Promise((resolve) => {
    const id = reqId++;
    const req = {
      jsonrpc: "2.0",
      id,
      method: "tools/call",
      params: { name, arguments: args }
    };
    
    const handler = (line) => {
      try {
        const msg = JSON.parse(line);
        if (msg.id === id) {
          rl.off('line', handler);
          resolve(msg.result);
        }
      } catch (e) {}
    };
    rl.on('line', handler);
    server.stdin.write(JSON.stringify(req) + '\n');
  });
}

// 1. Initialize
server.stdin.write(JSON.stringify({
  jsonrpc: "2.0",
  id: reqId++,
  method: "initialize",
  params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "script", version: "1.0" } }
}) + '\n');

setTimeout(async () => {
  console.log("Calling testsprite_bootstrap...");
  const bootstrapRes = await callTool("testsprite_bootstrap", {
    localPort: 3001,
    type: "frontend",
    projectPath: "c:/Users/madhu/Videos/moives/khadi",
    testScope: "codebase"
  });
  console.log("Bootstrap response:", JSON.stringify(bootstrapRes));

  console.log("Generating frontend test plan...");
  const planRes = await callTool("testsprite_generate_frontend_test_plan", {
    projectPath: "c:/Users/madhu/Videos/moives/khadi",
    needLogin: false
  });
  console.log("Plan response:", JSON.stringify(planRes));
  
  console.log("Generating code and executing (5 important tests)...");
  const execRes = await callTool("testsprite_generate_code_and_execute", {
    projectName: "khadi",
    projectPath: "c:/Users/madhu/Videos/moives/khadi",
    testIds: [],
    additionalInstruction: "Please focus on 5 important tests only.",
    serverMode: "development"
  });
  console.log("Execution response:", JSON.stringify(execRes));
  
  server.kill();
}, 2000);

server.stderr.on('data', (data) => {
  console.error(`STDERR: ${data.toString()}`);
});
