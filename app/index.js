const { MongoClient } = require("mongodb");
const { randomUUID } = require("crypto");

const uri = process.env.MONGODB_URI;

if (!uri) {
    console.error("MONGODB_URI is not configured.");
    process.exit(1);
}

const client = new MongoClient(uri);

async function main() {
    try {
        await client.connect();

        const db = client.db("Samples");

        console.log("Connected to MongoDB successfully.");

        
        const events = await db.collection("events")
            .find({
                status: "scheduled",
                eventDate: { $gt: new Date() }
            })
            .project({
                _id: 0,
                title: 1,
                city: 1,
                eventDate: 1,
                venueName: 1
            })
            .sort({ eventDate: 1 })
            .limit(5)
            .toArray();

        console.log("\nREAD: Upcoming events");
        console.table(events);

        
        const attendee = {
            fullName: "Demo Attendee",
            email: `demo-${randomUUID()}@example.com`,
            phone: "+77012345678",
            registeredAt: new Date()
        };

        const result = await db.collection("attendees")
            .insertOne(attendee);

        console.log("\nWRITE: Attendee registration");
        console.log("Acknowledged:", result.acknowledged);
        console.log("Inserted ID:", result.insertedId);

     
        const registered = await db.collection("attendees")
            .findOne({ _id: result.insertedId });

        console.log("\nRegistered attendee:");
        console.log(registered);

    } finally {
        await client.close();
        console.log("\nConnection closed.");
    }
}

main().catch(error => {
    console.error("Application error:", error.message);
    process.exitCode = 1;
});
