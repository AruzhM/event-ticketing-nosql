const { MongoClient, ObjectId, Decimal128, Int32 } = require("mongodb");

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

        // READ: Q1 - Upcoming events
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

        console.log("\nREAD: Q1 - Upcoming events");
        console.table(events);

        // WRITE: Q8 - Publish events
        const venue = await db.collection("venues").findOne({
            city: "Astana",
            capacity: { $gte: 100 }
        });

        if (!venue) {
            throw new Error("Suitable venue not found.");
        }

        function createEvent(title, description, category, price, days) {
            return {
                title,
                description,
                category,
                city: venue.city,
                eventDate: new Date(
                    Date.now() + days * 24 * 60 * 60 * 1000
                ),
                venueId: venue._id,
                venueName: venue.name,
                status: "scheduled",
                soldQuantity: new Int32(0),
                ticketTiers: [
                    {
                        tierId: new ObjectId(),
                        name: "Standard",
                        price: Decimal128.fromString(price),
                        totalQuantity: new Int32(100),
                        availableQuantity: new Int32(100)
                    }
                ]
            };
        }

        const newEvents = [
            createEvent(
                "Astana Developer Conference",
                "Technology and software development conference",
                "Tech",
                "5000",
                60
            ),
            createEvent(
                "Astana Spring Music Festival",
                "Live music and entertainment festival",
                "Music",
                "7500",
                90
            )
        ];

        const result = await db.collection("events")
            .insertMany(newEvents);

        console.log("\nWRITE: Q8 - Publish events");
        console.log("Acknowledged:", result.acknowledged);
        console.log("Inserted count:", result.insertedCount);

        // Verify inserted documents
        const published = await db.collection("events")
            .find({
                _id: { $in: Object.values(result.insertedIds) }
            })
            .project({
                title: 1,
                city: 1,
                venueName: 1,
                status: 1,
                soldQuantity: 1
            })
            .toArray();

        console.log("\nPublished events:");
        console.table(published);

    } finally {
        await client.close();
        console.log("\nConnection closed.");
    }
}

main().catch(error => {
    console.error("Application error:", error.message);
    process.exitCode = 1;
});