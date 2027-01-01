db = db.getSiblingDB("Samples");

const str = { bsonType: "string", minLength: 1 };
const id = { bsonType: "objectId" };
const date = { bsonType: "date" };
const money = { bsonType: "decimal", minimum: 0 };
const int = (min) => ({ bsonType: "int", minimum: min });

const object = (properties) => ({
  bsonType: "object",
  required: Object.keys(properties),
  properties
});

function create(name, properties, expr) {
  const validator = { $jsonSchema: object(properties) };
  if (expr) validator.$expr = expr;
  db.getCollection(name).drop();
  db.createCollection(name, {
    validator,
    validationLevel: "strict",
    validationAction: "error"
  });
  print("Created: " + name);
}

create("venues", {
  name: str,
  city: str,
  address: str,
  capacity: int(1)
});

create("attendees", {
  fullName: str,
  email: { bsonType: "string", pattern: "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$" },
  phone: { bsonType: "string", pattern: "^\\+7[0-9]{10}$" },
  registeredAt: date
});

create("events", {
  title: { bsonType: "string", minLength: 3 },
  description: str,
  category: str,
  city: str,
  eventDate: date,
  venueId: id,
  venueName: str,
  status: { enum: ["scheduled", "cancelled", "completed"] },
  soldQuantity: int(0),
  ticketTiers: {
    bsonType: "array",
    minItems: 1,
    maxItems: 10,
    items: object({
      tierId: id,
      name: str,
      price: money,
      totalQuantity: int(1),
      availableQuantity: int(0)
    })
  }
},
// availableQuantity <= totalQuantity
{ $cond: [
  { $isArray: "$ticketTiers" },
  { $allElementsTrue: [ { $map: {
    input: "$ticketTiers",
    as: "t",
    in: { $lte: ["$$t.availableQuantity", "$$t.totalQuantity"] }
  } } ] },
  false
] });

create("orders", {
  attendeeId: id,
  eventId: id,
  tierId: id,
  quantity: int(1),
  unitPrice: money,
  totalAmount: money,
  orderDate: date,
  status: { enum: ["pending", "paid", "cancelled"] }
},
// totalAmount = quantity * unitPrice
{ $cond: [
  { $and: [ { $isNumber: "$quantity" }, { $isNumber: "$unitPrice" } ] },
  { $eq: ["$totalAmount", { $multiply: ["$quantity", "$unitPrice"] }] },
  false
] });
