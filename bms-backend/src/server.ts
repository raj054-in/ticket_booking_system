import app from "./app";
import { connectDb } from "./config/db";

const startServer = async () => {
  const port = 9000;
  const dns =require('dns')
dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

  await connectDb();

  app.listen(port, () => {
    console.log(`Listening on port: ${port}`);
  });
};

startServer();
