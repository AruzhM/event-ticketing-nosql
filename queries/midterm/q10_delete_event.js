// Q10 - Safe Event Deletion
// Supports workload operation #8
// Business question: How can an unused event
// be safely deleted without leaving orphan orders?

db = db.getSiblingDB("Samples");

const event = db.events.findOne({
    title: "Astana Music Festival 2027",
    status: "scheduled",
    soldQuantity: 0
});

if (!event) {
    throw new Error("Demo event not found.");
}

print("Event before deletion:");
printjson({
    eventId: event._id,
    title: event.title,
    status: event.status,
    soldQuantity: event.soldQuantity
});

const relatedOrders = db.orders.countDocuments({
    eventId: event._id
});

print("Related orders: " + relatedOrders);

if (relatedOrders !== 0) {
    throw new Error("Cannot delete an event with orders.");
}

const result = db.events.deleteOne({
    _id: event._id,
    status: "scheduled",
    soldQuantity: 0
});

print("Deletion result:");
printjson(result);

print("Event after deletion:");
printjson(db.events.findOne({ _id: event._id }));

print("Total events: " + db.events.countDocuments());
