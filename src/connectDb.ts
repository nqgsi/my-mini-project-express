import { connect } from "mongoose";
import { config } from "./config";
const connectDb = async () => {
  try {
    const { connection } = await connect(config.MONGO_DB_CONN);
    console.log(connection.host);
  } catch (error) {
    console.log(error, "something went wrong");
    process.exit(1);
  }
};
export default connectDb;
// ZszMBhDCd4nA the password
