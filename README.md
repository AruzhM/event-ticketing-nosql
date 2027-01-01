# Event Ticketing Platform — MongoDB

## Project Overview

A NoSQL database project for an event ticketing platform in Kazakhstan, developed for the Advanced Databases (NoSQL) course at Astana IT University.

The system supports event discovery, ticket purchases, order management, ticket availability tracking, and sales statistics.

## Team Members

- Aruzhan Marat — SE-2525
- Nurzamin Nurtay — SE-2525

## Technologies

| Technology | Version |
|---|---|
| MongoDB Atlas | 8.0.40 |
| MongoDB Shell | 2.14.4 |
| MongoDB Database Tools | 100.20.1 |
| Node.js | 24.12.0 |
| npm | 11.6.2 |
| MongoDB Node.js Driver | 8.0.0 |
| Faker.js | 10.6.0 |
| Git | 2.45.1 |

## Database Architecture

Database name: `Samples`

The database contains four collections:

| Collection | Initial Documents | Description |
|---|---:|---|
| events | 200 | Events and embedded ticket tiers |
| venues | 50 | Event locations |
| attendees | 500 | Registered customers |
| orders | 3000 | Ticket orders |
| Total | 3750 | Initial dataset |

### Design Patterns

- **Embedding:** Ticket tiers are stored inside event documents.
- **Extended Reference Pattern:** Venue names are copied into event documents.
- **Computed Pattern:** The soldQuantity field stores ticket sales totals.
- **Referencing:** ObjectId references connect events, venues, attendees, and orders.

All four collections use strict schema validation with validationAction set to error.

## Repository Structure

```
event-ticketing-nosql/
├── app/
│   └── index.js
├── data/
│   ├── attendees.json
│   ├── events.json
│   ├── orders.json
│   ├── venues.json
│   ├── generate.js
│   ├── load.js
│   ├── check_references.js
│   └── test_validators.js
├── docs/
│   ├── a3/
│   └── midterm/
├── queries/
│   └── midterm/
├── schema/
│   └── create_collections.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```
git clone https://github.com/AruzhM/event-ticketing-nosql.git
cd event-ticketing-nosql
npm ci
```

### 2. Configure MongoDB Connection

Create a MongoDB Atlas cluster, configure database access, and allow your current IP address.

Set the connection string in PowerShell:

```
$env:MONGODB_URI = Read-Host "Enter MongoDB URI"
```

Enter your MongoDB connection string without quotation marks.

Test the connection:

```
mongosh $env:MONGODB_URI --eval "db.adminCommand({ping:1})"
```

The .env.example file provides a connection string template. Real credentials must never be committed to GitHub.

### 3. Generate Sample Data

```
node data/generate.js
```

The generator creates 50 venues, 500 attendees, 200 events, and 3000 orders.

### 4. Create Collections and Validators

```
mongosh $env:MONGODB_URI --file schema/create_collections.js
```

Warning: This script drops and recreates the project collections. Run it only against a dedicated project database.

### 5. Import Data

Load venues and attendees using insertMany:

```
node data/load.js
```

Import events and orders using mongoimport:

```
mongoimport --uri $env:MONGODB_URI --db Samples --collection events --file data/events.json --jsonArray
```

```
mongoimport --uri $env:MONGODB_URI --db Samples --collection orders --file data/orders.json --jsonArray
```

### 6. Verify Data Integrity

```
mongosh $env:MONGODB_URI --file data/check_references.js
```

Expected result:

```
{
  eventsWithoutVenue: 0,
  ordersWithoutAttendee: 0,
  ordersWithoutEvent: 0,
  ordersWithoutTier: 0
}
```

### 7. Test Schema Validation

```
mongosh $env:MONGODB_URI --file data/test_validators.js
```

Invalid documents should be rejected by the collection validators.

## CRUD Operations

| Query | Business Operation |
|---|---|
| Q01 | Browse upcoming events |
| Q02 | View event details |
| Q03 | Search events |
| Q04 | View order history |
| Q05 | Purchase tickets |
| Q06 | View sales statistics |
| Q07 | Cancel an order |
| Q08 | Publish new events |
| Q09 | Update venue information |
| Q10 | Safely delete an event |

Run a query using mongosh:

```
mongosh $env:MONGODB_URI --file queries/midterm/q01_upcoming_Events.js
```

Run the remaining queries using their corresponding filenames.

Write operations modify the database. Execute Q08 before Q10 because the deletion demonstration uses an event created by Q08.

## Node.js Application

Run the application:

```
node app/index.js
```

The application demonstrates:

- Connection to MongoDB Atlas.
- Reading five upcoming events.
- Registering a new attendee.
- Verifying the inserted document.
- Closing the database connection.

Each execution creates a new demonstration attendee.

## Documentation

### Assignment 3

- Entity Relationship Diagram
- Collection Relationship Diagram

### Midterm

- [Project Framing and MongoDB Justification](docs/midterm/project_framing.md)
- [Competitor Analysis](docs/midterm/competitor_analysis.md)
- [Use Case Diagram](docs/midterm/Use_Case_Diagram.png)
- [Sequence Diagram](docs/midterm/Sequence_Diagram.png)
- [Final CRD](docs/midterm/Final_CRD.png)

Editable Draw.io files are also available in the documentation directory.

## Security

Database credentials are stored in environment variables. Sensitive configuration files and node_modules are excluded from version control.

## Academic Information

Astana IT University

School of Software Engineering

Course: Advanced Databases (NoSQL)

Group: SE-2525

Academic Year: 2026–2027