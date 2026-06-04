import { spawn } from 'child_process';

const server = spawn('npx', ['@testsprite/testsprite-mcp@latest'], {
  shell: true,
  env: { ...process.env, TESTSPRITE_API_KEY: 'sk-user-nhX924Yqa8G_oLmaAK2ndHrSXp9y9Riz-IOUcSXI1OQ9GjuPs0XNFbByCN9DFTKRnM4Dz8C1VBicDrd3J_0hehc31O9U1PhfAQpqvmNrNDJKtfVS0ELQKSXV3Nathni76wU' }
});

server.stdout.on('data', (data) => {
  console.log(`STDOUT: ${data.toString()}`);
});

server.stderr.on('data', (data) => {
  console.error(`STDERR: ${data.toString()}`);
});

// Send initialization request
const initReq = {
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "probe", version: "1.0.0" }
  }
};

server.stdin.write(JSON.stringify(initReq) + '\n');

setTimeout(() => {
  // Send tools/list request
  const toolsReq = {
    jsonrpc: "2.0",
    id: 2,
    method: "tools/list",
    params: {}
  };
  server.stdin.write(JSON.stringify(toolsReq) + '\n');
}, 2000);

setTimeout(() => {
  server.kill();
}, 5000);
