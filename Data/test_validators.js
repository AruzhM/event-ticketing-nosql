//Every document must be canceled
db = db.getSiblingDB("Samples");
function mustFail(name, doc) {
  try {
    db.getCollection(name).insertOne(doc);
    print(`ПЛОХО: ${name} принял документ`);
  } catch (e) {
    print(`OK: ${name} отклонил: ${e.message}`);
  }
}
mustFail("venues", { name: "Hall", city: "Astana", address: "1 St", capacity: NumberInt(0) });
mustFail("attendees", { fullName: "Test", email: "wrong", phone: "+77000000000", registeredAt: new Date() });
mustFail("events", { title: "Only title" });
mustFail("orders", {
  attendeeId: ObjectId(), eventId: ObjectId(), tierId: ObjectId(), quantity: NumberInt(0),
  unitPrice: NumberDecimal("12000"), totalAmount: NumberDecimal("0"),
  orderDate: new Date(), status: "paid"
});
