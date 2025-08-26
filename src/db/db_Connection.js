import mongoose from "mongoose";

async function db_Connection() {
  try {
    console.log(process.env.MONGODB_URL);
    console.log(process.env.DB_NAME);

    const Connectins = await mongoose.connect(
      `${process.env.MONGODB_URL}/${process.env.DB_NAME}`
      // { useNewUrlParser: true, useUnifiedTopology: true }
    );
  } catch (error) {
    console.log(`dbConnection is fail  ${error}`);
    process.exit(1);
  }
}

export default db_Connection;
