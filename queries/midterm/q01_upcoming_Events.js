// Q1 upcoming 20 events
db = db.getSiblingDB("Samples");
printjson(db.events.find(
  { status: "scheduled", eventDate: { $gt: new Date() } },
  { _id: 0, title: 1, city: 1, venueName: 1, eventDate: 1 }
).sort({ eventDate: 1 }).limit(20).toArray());
