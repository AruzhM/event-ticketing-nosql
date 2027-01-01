# 3. Competitor Analysis

## 3.1 Ticketon (Freedom Afisha)

Ticketon is an online ticketing platform in Kazakhstan that provides access to concerts, theatre performances, cinema screenings, and other entertainment events.

The platform displays event titles, dates, locations, and starting ticket prices together. This suggests that event information and pricing data are frequently accessed within the same read operation.

Our database addresses a similar access pattern by embedding ticket tiers and storing venue names directly inside event documents.

## 3.2 Zakazbiletov

Zakazbiletov is an online ticketing service that supports event discovery, ticket purchases, seat selection, and electronic tickets.

Its event pages display event descriptions, venue information, dates, and ticket prices. These features suggest frequent combined access to event, venue, and ticket information.

Our database supports similar operations through embedded ticket tiers and references between events, venues, attendees, and orders.

## 3.3 Comparative Analysis

| Feature | Ticketon | Zakazbiletov | Proposed System |
|---|---|---|---|
| Event browsing | Yes | Yes | Yes |
| City-based browsing | Yes | Yes | Yes |
| Ticket pricing | Yes | Yes | Yes |
| Online ticket ordering | Yes | Yes | Database-level support |
| Embedded ticket tiers | Unknown | Unknown | Implemented |
| Computed sales statistics | Unknown | Unknown | Implemented |
| Schema validation | Unknown | Unknown | Implemented |
| Individual seat selection | Not evaluated | Yes | Not implemented |

## 3.4 Project Differentiation

The proposed system focuses on a simplified, workload-oriented database architecture. Embedded ticket tiers reduce additional read operations, while the Extended Reference and Computed patterns support event browsing and sales statistics.

Unlike a full commercial ticketing platform, the project focuses on database consistency, schema validation, and efficient data access rather than payment integration or individual seat selection.

The internal database architectures of the competitors are not publicly verified. Therefore, this analysis is based on observable website functionality and inferred data access patterns.

## References

1. Ticketon. https://ticketon.kz/
2. Zakazbiletov. https://zakazbiletov.kz/ru/kazakhstan
3. Zakazbiletov Application. https://zakazbiletov.kz/ru/pages/21-o-prilozhenii

Accessed: January 1, 2027.