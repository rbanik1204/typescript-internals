//Create a runtime configuration object
const appConfig = {
  appName: "Inventory Manager",
  apiUrl: "https://example.com",
  port: 8080,
  debugMode: true,
  allowedOrigins: ["http://localhost:3000", "https://example.com"],
}
//Derive the type structure directly from the object
type AppConfig = typeof appConfig
/* 
  TypeScript automatically infers AppConfig as:
  {
    appName: string;
    apiUrl: string;
    port: number;
    debugMode: boolean;
    allowedOrigins: string[];
  }
*/
function initializeServer(config: AppConfig): void {
  console.log(`starting ${config.appName} on port ${config.port}`)
  console.log(`API Endpoint: ${config.apiUrl}`)
  if (config.debugMode) {
    console.log(
      "Debug mode enabled. Allowed Origins:",
      config.allowedOrigins.join(",")
    )
  }
}
//----------Testing------------

//Passing the original object
initializeServer(appConfig)
//Passing a different object that matches the derived shape
initializeServer({
  appName: "TestServer",
  apiUrl: "http://localhost:4000",
  port: 4000,
  debugMode: false,
  allowedOrigins: ["*"],
})

//Error: Property 'port' is missing, and 'debugMode' has the wrong type
// initializeServer({
//   appName: "BrokenServer",
//   apiUrl: "http://localhost:5000",//port property missing
//   debugMode: "yes", //true
//   allowedOrigins: [],
// });
