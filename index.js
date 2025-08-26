import app from "./app.js";
import dotenv from "dotenv";
import Db_Connection from "./src/db/db_Connection.js";

dotenv.config({ path: "./src/.env" });

const startServer = async () => {
  try {
    await Db_Connection();
    app.listen(process.env.PORT || 8000, () => {
      console.log(`server is running in port ${process.env.PORT}`);
    });
  } catch (error) {
    console.log(`server error ${error}`);
  }
};

startServer();
