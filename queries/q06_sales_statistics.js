 // Q6 - Event Sales Statistics
 // Workload operation #6
 // Business question: Which non-cancelled events
 // have the highest ticket sales?

db = db.getSiblingDB("Samples");

const results = db.events.find(
    {
        $and: [
            { soldQuantity: { $gt: 0 } },
            { status: { $not: { $eq: "cancelled" } } }
        ],
        $nor: [
            { ticketTiers: { $size: 0 } }
        ]
    },
    {
        _id: 0,
        title: 1,
        city: 1,
        category: 1,
        status: 1,
        soldQuantity: 1
    }
).sort({ soldQuantity: -1 }).limit(10).toArray();

print("Top 10 events by ticket sales:");
printjson(results);
