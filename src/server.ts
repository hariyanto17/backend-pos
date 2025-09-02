import server from "./app";
import os from "os";
import { envConfig } from "./config";

const { port } = envConfig;

server.listen(port, () => {
  const networkInterfaces = os.networkInterfaces();
  let localIP = "localhost";

  // Find the first non-internal IPv4 address
  for (const interfaceName in networkInterfaces) {
    const addresses = networkInterfaces[interfaceName];
    if (addresses) {
      for (const address of addresses) {
        if (address.family === "IPv4" && !address.internal) {
          localIP = address.address;
          break;
        }
      }
    }
    if (localIP !== "localhost") break;
  }

  console.log(`🚀 Server running on:`);
  console.log(`   Local:   http://localhost:${port}`);
  console.log(`   Network: http://${localIP}:${port}`);
});
