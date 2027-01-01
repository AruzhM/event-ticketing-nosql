// Q7 - Cancel an Order
// Workload operation #7
// Business question: How can a paid order be cancelled
// while restoring ticket availability?

db = db.getSiblingDB("Samples");

const session = db.getMongo().startSession();
const sdb = session.getDatabase("Samples");

try {
    session.startTransaction();

    const order = sdb.orders.findOne({
        status: "paid"
    });

    if (!order) {
        throw new Error("No paid order found.");
    }

    const event = sdb.events.findOne({
        _id: order.eventId
    });

    if (!event) {
        throw new Error("Event not found.");
    }

    print("Order before cancellation:");
    printjson(order);

    const orderResult = sdb.orders.updateOne(
        { _id: order._id, status: "paid" },
        { $set: { status: "cancelled" } }
    );

    const eventResult = sdb.events.updateOne(
        {
            _id: order.eventId,
            soldQuantity: { $gte: order.quantity },
            "ticketTiers.tierId": order.tierId
        },
        {
            $inc: {
                soldQuantity: -order.quantity,
                "ticketTiers.$.availableQuantity": order.quantity
            }
        }
    );

    if (orderResult.modifiedCount !== 1 ||
        eventResult.modifiedCount !== 1) {
        throw new Error("Cancellation failed.");
    }

    session.commitTransaction();

    print("Order cancelled successfully.");

    print("Order after cancellation:");
    printjson(sdb.orders.findOne({ _id: order._id }));

    print("Updated event:");
    printjson(sdb.events.findOne(
        { _id: order.eventId },
        { title: 1, soldQuantity: 1, ticketTiers: 1 }
    ));

} catch (error) {
    if (session.inTransaction()) {
        session.abortTransaction();
    }
    print("Error: " + error.message);
} finally {
    session.endSession();
}
