# High-Scale Energy Ingestion Service

Welcome! This project is the backend engine for a fleet management platform that ingests and analyzes real-time data from thousands of smart meters and electric vehicles. The goal is to provide actionable insights into energy efficiency and vehicle performance at scale.

## What Does It Do?

- **Ingests Data:** Every minute, each smart meter and vehicle sends a telemetry update. The backend validates and stores these readings.
- **Tracks History & Status:** All readings are saved for long-term analytics, while the latest status for each device is kept up-to-date for fast dashboard queries.
- **Analyzes Performance:** The system can quickly summarize a vehicle's energy usage and efficiency over the last 24 hours, helping operators spot issues like energy loss or hardware faults.

## How the Data Flows

- **Smart Meters** report how much AC power is pulled from the grid (`kwhConsumedAc` and `voltage`).
- **Vehicles** report how much DC power is stored in the battery (`kwhDeliveredDc`), battery temperature, and state of charge.
- **Efficiency** is calculated by comparing AC consumed to DC delivered. If efficiency drops below 85%, it could mean something's wrong.

## API Overview

- `POST /v1/ingest/meter` — Accepts smart meter readings.
- `POST /v1/ingest/vehicle` — Accepts vehicle telemetry.
- `GET /analytics/performance/:vehicleId` — Returns a 24-hour performance summary for a vehicle (total AC/DC energy, efficiency ratio, average battery temp).

## Database Design

- **Hot Path:** `meter_status` and `vehicle_status` tables always have the latest reading for each device (using upsert logic).
- **Cold Path:** `meter_history` and `vehicle_history` tables store every reading ever received (append-only, optimized for high write volume).
- **Indexes** on device and timestamp fields make analytics fast, even with millions of records per day.

## Tech Stack

- **NestJS** (TypeScript)
- **PostgreSQL**
- **Docker Compose** for easy local setup

## Scaling Notes

- Designed to handle 14.4 million records per day (10,000 devices × 2 streams × 720 readings).
- Hot/cold separation means dashboards are always fast, and analytics can scale horizontally.
- Time-bounded queries and proper indexing prevent slowdowns as data grows.

## Getting Started

1. Clone this repo.
2. Run `docker-compose up --build` to start the database and backend.
3. Use the API endpoints above to send data or fetch analytics.

## Environment

- All config (database, ports, etc.) is set in `docker-compose.yml`.

## Why This Architecture?

- **Write-heavy ingest:** Append-only tables for history, upserts for status.
- **Read-heavy analytics:** Indexed, time-bounded queries—no full table scans.
- **Separation of concerns:** Fast operational queries and scalable analytics, without trade-offs.
