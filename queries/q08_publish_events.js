// Q8 - Publish New Events
// Workload operation #8
// Business question: How can an organizer
// publish multiple events at once?

db = db.getSiblingDB("Samples");

const venue = db.venues.findOne({
    city: "Astana",
    capacity: { $gte: 100 }
});

if (!venue) {
    throw new Error("Suitable venue not found.");
}

const events = [
    {
        title: "Astana Technology Forum 2027",
        description: "Technology and innovation conference",
        category: "Tech",
        city: venue.city,
        eventDate: new Date("2027-03-15T10:00:00Z"),
        venueId: venue._id,
        venueName: venue.name,
        status: "scheduled",
        soldQuantity: NumberInt(0),
        ticketTiers: [
            {
                tierId: new ObjectId(),
                name: "Standard",
                price: NumberDecimal("5000.00"),
                totalQuantity: NumberInt(100),
                availableQuantity: NumberInt(100)
            }
        ]
    },
    {
        title: "Astana Music Festival 2027",
        description: "Live music and cultural performances",
        category: "Music",
        city: venue.city,
        eventDate: new Date("2027-04-20T14:00:00Z"),
        venueId: venue._id,
        venueName: venue.name,
        status: "scheduled",
        soldQuantity: NumberInt(0),
        ticketTiers: [
            {
                tierId: new ObjectId(),
                name: "Standard",
                price: NumberDecimal("7500.00"),
                totalQuantity: NumberInt(100),
                availableQuantity: NumberInt(100)
            }
        ]
    }
];

const result = db.events.insertMany(events);

print("New events published successfully:");
printjson(result);

print("Published events:");
printjson(
    db.events.find({
        _id: { $in: Object.values(result.insertedIds) }
    }).toArray()
);

print("Total events: " + db.events.countDocuments());
