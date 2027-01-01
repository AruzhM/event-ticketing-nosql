// Q5 Buy 2 tickets without resale
db = db.getSiblingDB("Samples");
const qty = NumberInt(2);
const event = db.events.findOne({
  status: "scheduled", eventDate: { $gt: new Date() },
  "ticketTiers.availableQuantity": { $gte: 2 }
});
const tier = event.ticketTiers.find((t) => t.availableQuantity >= 2);
const attendee = db.attendees.findOne();

const session = db.getMongo().startSession();
try {
  session.withTransaction(() => {
    const s = session.getDatabase("Samples");
    const res = s.events.updateOne(
      { _id: event._id, status: "scheduled",
        ticketTiers: { $elemMatch: { tierId: tier.tierId, availableQuantity: { $gte: qty } } } },
      { $inc: { "ticketTiers.$.availableQuantity": NumberInt(-2), soldQuantity: qty } }
    );
    if (res.modifiedCount !== 1) throw new Error("Билетов не хватает");
    s.orders.insertOne({
      attendeeId: attendee._id, eventId: event._id, tierId: tier.tierId,
      quantity: qty, unitPrice: tier.price,
      totalAmount: NumberDecimal(String(Number(tier.price.toString()) * 2)),
      orderDate: new Date(), status: "paid"
    });
  });
  print("Покупка выполнена: " + event.title);
} finally {
  session.endSession();
}
