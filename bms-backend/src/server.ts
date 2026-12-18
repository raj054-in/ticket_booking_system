import app from "./app";
import { connectDb } from "./config/db";

const startServer = async () => {
  const port = 9000;

  await connectDb();

  app.listen(port, () => {
    console.log(`Listening on port: ${port}`);
  });
};

startServer();
