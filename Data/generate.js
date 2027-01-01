// generates:  venues.json, attendees.json, events.json, orders.json
const fs = require("fs");
const path = require("path");
const { faker } = require("@faker-js/faker");
const { ObjectId, Int32, Decimal128, EJSON } = require("mongodb").BSON;

faker.seed(2025);
const NOW = new Date("2027-01-01T00:00:00Z");
const DAY = 86400000;
const shift = (days) => new Date(NOW.getTime() + days * DAY);
let counter = 0;
const newId = () => new ObjectId((++counter).toString(16).padStart(24, "0"));
const rnd = (min, max) => faker.number.int({ min, max });
const pick = (arr) => faker.helpers.arrayElement(arr);

const cities = ["Astana", "Almaty", "Shymkent", "Karaganda"];
const categories = ["Music", "Sport", "Theatre", "Tech", "Comedy"];

const venues = Array.from({ length: 50 }, (_, i) => {
  const city = pick(cities);
  return {
    _id: newId(),
    name: `${city} ${pick(["Arena", "Hall", "Theatre", "Center"])} ${i + 1}`,
    city,
    address: faker.location.streetAddress(),
    capacity: new Int32(rnd(3, 50) * 100)
  };
});

const attendees = Array.from({ length: 500 }, (_, i) => {
  const first = faker.person.firstName();
  const last = faker.person.lastName();
  return {
    _id: newId(),
    fullName: `${first} ${last}`,
    email: `user${i + 1}@example.com`,
    phone: "+7700" + faker.string.numeric(7),
    registeredAt: faker.date.between({ from: "2025-06-01", to: "2025-12-31" })
  };
});

const events = Array.from({ length: 200 }, () => {
  const venue = pick(venues);
  const category = pick(categories);
  const eventDate = shift(rnd(-180, 120));
  eventDate.setUTCHours(rnd(9, 15));
  const capacity = venue.capacity.value;
  const base = rnd(3, 20) * 1000;
  const tiers = [["Economy", 0.6, 1], ["Standard", 0.3, 2], ["VIP", 0.1, 4]];
  return {
    _id: newId(),
    title: `${faker.word.adjective()} ${category} Night`,
    description: `${category} event at ${venue.name}`,
    category,
    city: venue.city,
    eventDate,
    venueId: venue._id,
    venueName: venue.name,
    status: faker.datatype.boolean(0.05) ? "cancelled"
      : eventDate < NOW ? "completed" : "scheduled",
    soldQuantity: new Int32(0),
    ticketTiers: tiers.map(([name, part, k]) => {
      const total = new Int32(Math.floor(capacity * part));
      return {
        tierId: newId(), name, price: Decimal128.fromString(String(base * k)),
        totalQuantity: total, availableQuantity: total
      };
    })
  };
});

const popular = faker.helpers.shuffle([...events])
  .map((event, i) => ({ value: event, weight: 1000 / (i + 1) ** 0.8 }));

const orders = [];
while (orders.length < 3000) {
  const event = faker.helpers.weightedArrayElement(popular);
  const tier = pick(event.ticketTiers);
  const quantity = rnd(1, 4);
  const status = event.status === "cancelled" ? "cancelled"
    : faker.helpers.weightedArrayElement([
        { value: "paid", weight: 85 },
        { value: "cancelled", weight: 10 },
        ...(event.status === "scheduled" ? [{ value: "pending", weight: 5 }] : [])
      ]);
  if (status !== "cancelled") {
    if (tier.availableQuantity.value < quantity) continue; // без перепродажи
    tier.availableQuantity = new Int32(tier.availableQuantity.value - quantity);
    if (status === "paid")
      event.soldQuantity = new Int32(event.soldQuantity.value + quantity);
  }
  const end = Math.min(event.eventDate.getTime(), NOW.getTime());
  orders.push({
    _id: newId(),
    attendeeId: pick(attendees)._id,
    eventId: event._id,
    tierId: tier.tierId,
    quantity: new Int32(quantity),
    unitPrice: tier.price,
    totalAmount: Decimal128.fromString(String(Number(tier.price.toString()) * quantity)),
    orderDate: faker.date.between({ from: new Date(end - 150 * DAY), to: new Date(end) }),
    status
  });
}

for (const [name, docs] of Object.entries({ venues, attendees, events, orders })) {
  fs.writeFileSync(path.join(__dirname, `${name}.json`),
    EJSON.stringify(docs, null, 1, { relaxed: false }));
  console.log(`${name}: ${docs.length}`);
}
