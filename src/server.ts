import app from "./app";
import config from "./config";

if (config.node_env !== "production") {
  app.listen(config.port, () => {
    console.log(`server is running on  PORT ${config.port}`);
  });
}

export default app;
