// All value must be 0
db = db.getSiblingDB("Samples");
const count = (coll, pipeline) =>
  db.getCollection(coll).aggregate([...pipeline, { $count: "n" }]).toArray()[0]?.n ?? 0;
const orphan = (from, field) => [
  { $lookup: { from, localField: field, foreignField: "_id", as: "ref" } },
  { $match: { ref: { $size: 0 } } }
];
print({
  eventsWithoutVenue: count("events", orphan("venues", "venueId")),
  ordersWithoutAttendee: count("orders", orphan("attendees", "attendeeId")),
  ordersWithoutEvent: count("orders", orphan("events", "eventId")),
  ordersWithoutTier: count("orders", [
    { $lookup: { from: "events", localField: "eventId", foreignField: "_id", as: "e" } },
    { $unwind: "$e" },
    { $match: { $expr: { $not: [{ $in: ["$tierId", "$e.ticketTiers.tierId"] }] } } }
  ])
});
