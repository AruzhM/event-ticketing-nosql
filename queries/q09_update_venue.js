// Q9 - Extended Reference Update
// Supports workload operations #1, #2 and #8
// Business question: How can a venue be renamed
// while keeping copied venue names consistent?

db = db.getSiblingDB("Samples");

const session = db.getMongo().startSession();
const sdb = session.getDatabase("Samples");

try {
    session.startTransaction();

    const event = sdb.events.findOne({
        title: "Astana Technology Forum 2027"
    });

    if (!event) {
        throw new Error("Demo event not found.");
    }

    const venue = sdb.venues.findOne({
        _id: event.venueId
    });

    if (!venue) {
        throw new Error("Venue not found.");
    }

    const newName = "Astana Grand Event Center";

    print("Before update:");
    printjson({
        venueName: venue.name,
        relatedEvents: sdb.events.countDocuments({
            venueId: venue._id
        })
    });

    const venueResult = sdb.venues.updateOne(
        { _id: venue._id },
        { $set: { name: newName } }
    );

    const eventsResult = sdb.events.updateMany(
        { venueId: venue._id },
        { $set: { venueName: newName } }
    );

    const inconsistentEvents = sdb.events.countDocuments({
        venueId: venue._id,
        venueName: { $ne: newName }
    });

    if (venueResult.matchedCount !== 1 ||
        inconsistentEvents !== 0) {
        throw new Error("Consistency check failed.");
    }

    session.commitTransaction();

    print("Venue updated successfully.");

    printjson({
        oldName: venue.name,
        newName: newName,
        venuesUpdated: venueResult.modifiedCount,
        eventsUpdated: eventsResult.modifiedCount,
        inconsistentEvents: inconsistentEvents
    });

} catch (error) {
    if (session.inTransaction()) {
        session.abortTransaction();
    }
    throw error;
} finally {
    session.endSession();
}
