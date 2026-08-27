import neo4j from "neo4j-driver";
import "dotenv/config";

const uri = process.env.COGNODB_URI;
const username = process.env.COGNODB_USERNAME;
const password = process.env.COGNODB_PASSWORD;

if (!uri || !username || !password) {
  throw new Error("Missing CognoDB environment variables");
}

export const driver = neo4j.driver(
  uri,
  neo4j.auth.basic(username, password)
);

export async function verifyDatabaseConnection() {
  const session = driver.session();

  try {
    await session.run("RETURN 1 AS connected");
    console.log("Connected to CognoDB");
  } finally {
    await session.close();
  }
}