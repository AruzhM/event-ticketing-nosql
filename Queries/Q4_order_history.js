// Q4 last 10 paid and pending orders
db = db.getSiblingDB("Samples");
const { attendeeId } = db.orders.findOne({ status: "paid" });
printjson(db.orders.find(
  { attendeeId, $or: [{ status: "paid" }, { status: "pending" }] },
  { _id: 0, eventId: 1, quantity: 1, totalAmount: 1, orderDate: 1, status: 1 }
).sort({ orderDate: -1 }).limit(10).toArray());
