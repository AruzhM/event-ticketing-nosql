// Q3 Music and Comedy in Astana, price under 15000
db = db.getSiblingDB("Samples");
printjson(db.events.find(
  {
    city: "Astana",
    category: { $in: ["Music", "Comedy"] },
    status: { $ne: "cancelled" },
    eventDate: { $gt: new Date() },
    ticketTiers: { $elemMatch: { price: { $lte: NumberDecimal("15000") }, availableQuantity: { $gt: 0 } } }
  },
  { _id: 0, title: 1, category: 1, eventDate: 1, "ticketTiers.name": 1, "ticketTiers.price": 1 }
).sort({ eventDate: 1 }).limit(10).toArray());
