# Event Ticketing Platform — NoSQL

## Project Information

- **University:** Astana IT University
- **Course:** Advanced Databases (NoSQL)
- **Assignment:** Assignment 3 — Data Modeling: How to Think in Documents
- **Topic:** #12 — Event Ticketing Platform
- **Group:** SE-2525

## Team Members

- Aruzhan Marat
- Nurzamin Nurtay

## Project Overview

The Event Ticketing Platform is a MongoDB-based data model designed to support event discovery, ticket purchases, ticket availability management, and order history in Kazakhstan.

The database design focuses on efficient read operations, scalability, and data consistency.

## Database Collections

| Collection | Description |
|---|---|
| events | Event information and embedded ticket tiers |
| venues | Event locations and venue details |
| attendees | Customer information |
| orders | Ticket purchases and order history |

## Data Modeling Approach

- Embedding ticket tiers inside event documents.
- Referencing venues, attendees, and orders.
- Supporting a read-heavy application workload.
- Preventing unbounded document growth.
- Maintaining historical ticket prices.

## Design Patterns

### Computed Pattern

Stores `soldQuantity` in event documents to improve sales statistics retrieval.

### Extended Reference Pattern

Stores `venueName` in event documents to reduce additional database lookups.

## Repository Structure

```text
event-ticketing-nosql/
├── docs/
│   └── a3/
│       ├── ERD diagram
│       └── CRD diagram
├── data/
│   └── samples/
│       ├── events.json
│       ├── venues.json
│       ├── attendees.json
│       └── orders.json
└── README.md
```

## Database Diagrams

- [Entity-Relationship Diagram and Collection Relationship Diagram](docs/a3/)

## Sample Documents

- [MongoDB JSON Samples](data/samples/)

## Technologies and Tools

- MongoDB
- MongoDB Compass
- MongoDB Extended JSON
- Draw.io
- GitHub
- Google Docs

## Project Scope

This assignment focuses on database modeling and design. The proposed data model will serve as the foundation for the upcoming Midterm Project.
