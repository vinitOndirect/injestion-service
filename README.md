# High-Scale Energy Ingestion Service

## Executive Summary
This service is the core ingestion and analytics engine for a Fleet platform managing 10,000+ Smart Meters and EV Fleets. It ingests two independent telemetry streams every 60 seconds from each device, correlates them, and provides fast analytical insights into power efficiency and vehicle performance.

## Domain Context: Hardware & Logic
- **Smart Meter (Grid Side):** Reports `kwhConsumedAc` (total AC energy consumed from the grid) and `voltage`.
- **EV & Charger (Vehicle Side):** Reports `kwhDeliveredDc` (actual DC energy stored in the battery), `soc` (State of Charge), and `batteryTemp`.
- **Power Loss Thesis:** AC Consumed > DC Delivered due to conversion loss. Efficiency below 85% may indicate hardware faults or energy leakage.

## Functional Overview
### A. Polymorphic Ingestion
- **Endpoints:**
  - `POST /v1/ingest/meter` — Accepts `{ meterId, kwhConsumedAc, voltage, timestamp }`
  - `POST /v1/ingest/vehicle` — Accepts `{ vehicleId, soc, kwhDeliveredDc, batteryTemp, timestamp }`
- **Validation:** DTOs and class-validator ensure correct payloads.

### B. Data Strategy (PostgreSQL)
- **Operational Store (Hot):**
  - `meter_status` and `vehicle_status` tables hold the latest status for each device (UPSERT logic).
- **Historical Store (Cold):**
  - `meter_history` and `vehicle_history` tables are append-only, optimized for high-volume writes and long-term analytics.

### C. Persistence Logic
- **History Path:** Every reading is INSERTed into the history tables for audit and reporting.
- **Live Path:** The latest status is UPSERTed into the status tables for fast dashboard queries.

### D. Analytical Endpoint
- **GET /analytics/performance/:vehicleId**
  - Returns a 24-hour summary for a vehicle:
    - Total energy consumed (AC) vs. delivered (DC)
    - Efficiency Ratio (DC/AC)
    - Average battery temperature
  - **Performance:** Uses indexed, time-bounded queries to avoid full table scans.

## Technical Stack
- **Framework:** NestJS (TypeScript)
- **Database:** PostgreSQL
- **Containerization:** Docker Compose for local development and deployment

## Scaling & Data Correlation
- **Data Volume:** Handles 14.4 million records daily (10,000 devices × 2 streams × 720 readings/day).
- **Separation of Concerns:** Hot (status) and cold (history) tables ensure both fast operational queries and scalable analytics.
- **Indexing:** Time and device indexes on history tables enable efficient 24-hour lookups without scanning billions of rows.
- **Correlation:** Analytics endpoint joins meter and vehicle data by time and device for accurate efficiency calculations.

## Getting Started
1. **Clone the repository**
2. **Start services:**
   ```sh
   docker-compose up --build
   ```
3. **API Endpoints:**
   - Ingestion: `POST /v1/ingest/meter`, `POST /v1/ingest/vehicle`
   - Analytics: `GET /analytics/performance/:vehicleId`

## Environment Variables
- See `docker-compose.yml` for all required variables (PostgreSQL connection, app port, etc).

## Architectural Choices
- **Write-Heavy Optimization:** Append-only history tables, upsert status tables.
- **Read-Heavy Analytics:** Indexed queries, time-bounded analytics, no full table scans.
- **Data Correlation:** Analytics endpoint efficiently correlates AC and DC streams for each vehicle.

## License
MIT
