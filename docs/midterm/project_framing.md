# 1. Project Framing

## 1.1 Project Overview

The Event Ticketing Platform is a NoSQL database project designed to support event discovery, ticket reservations, and order management in Kazakhstan.

The system consists of four collections: events, venues, attendees, and orders. Ticket tiers are embedded within event documents.

## 1.2 Project Goal

The main goal is to design and implement a MongoDB database that supports efficient event browsing, reliable ticket purchases, and consistent data management.

## 1.3 Project Relevance

Online ticketing platforms require fast access to event information, ticket prices, venue details, and ticket availability.

The proposed database addresses these requirements through document-oriented modelling, schema validation, embedded documents, references, and transactional operations.

## 1.4 Project Objectives

- Implement a document-oriented database.
- Ensure data quality through schema validation.
- Support efficient event browsing and filtering.
- Maintain ticket availability during purchases and cancellations.
- Ensure consistency between related collections.
- Demonstrate application integration using the MongoDB Node.js Driver.

# 2. MongoDB Justification

MongoDB was selected because the platform has a read-intensive workload. The estimated daily workload includes 10,000 event browsing operations, 6,000 event detail requests, and 4,000 search operations.

Embedding ticket tiers inside event documents allows the application to retrieve ticket prices and availability without additional queries.

The Extended Reference Pattern stores the venue name directly in event documents, reducing the need for additional database reads.

The Computed Pattern stores the total number of sold tickets in the `soldQuantity` field, allowing sales statistics to be retrieved without repeatedly calculating totals from orders.

MongoDB supports multi-document transactions, which help maintain consistency during ticket purchases, order cancellations, and venue name updates.

Although denormalization introduces additional consistency requirements, the selected design reduces read complexity and supports the expected workload of the platform.