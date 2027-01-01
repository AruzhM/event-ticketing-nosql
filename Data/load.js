//load venues и attendees with insertMany
const fs = require("fs");
const path = require("path");
const { MongoClient, BSON } = require("mongodb");

async function main() {
  const client = new MongoClient(process.env.MONGODB_URI);
  try {
    for (const name of ["venues", "attendees"]) {
      const text = fs.readFileSync(path.join(__dirname, `${name}.json`), "utf8");
      const docs = BSON.EJSON.parse(text, { relaxed: false });
      const result = await client.db("Samples").collection(name).insertMany(docs);
      console.log(`${name}: ${result.insertedCount}`);
    }
  } finally {
    await client.close();
  }
}
main().catch((e) => { console.error(e.message); process.exitCode = 1; });
