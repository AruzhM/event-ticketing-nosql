// Q2 Event details
db = db.getSiblingDB("Samples");
const event = db.events.findOne({ status: "scheduled" }, { _id: 1 });
printjson(db.events.aggregate([
  { $match: { _id: event._id } },
  { $lookup: { from: "venues", localField: "venueId", foreignField: "_id", as: "venue" } },
  { $unwind: "$venue" },
  { $project: { _id: 0, title: 1, eventDate: 1, ticketTiers: 1, "venue.name": 1, "venue.address": 1 } }
]).toArray());
