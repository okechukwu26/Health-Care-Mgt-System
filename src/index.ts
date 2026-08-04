import "dotenv/config";
import { server } from "./app";
import { checkConfigs } from "./config/app.config";

const port = process.env.PORT || 8081;
const startApplication = async () => {
  checkConfigs();
  server.listen(port, () => console.log(`Server running on port ${port}`));
};

startApplication();
