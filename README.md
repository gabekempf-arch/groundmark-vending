# GroundMark Vending

**Intelligent Vending Fleet Management Powered by Vendi AI**

GroundMark Vending is a complete operations platform for vending machine operators. Vendi is the brain of the system — an on-device and fleet-wide intelligence layer that provides real-time inventory visibility, predictive restocking, route optimization, theft/spoilage alerts, and actionable insights.

## Features

- **Live Fleet Dashboard**: Real-time KPIs, sales, alerts, and machine status
- **Machine Management**: Detailed inventory, status, and performance for every machine
- **Vendi AI Brain**: Interactive AI assistant that analyzes your fleet data and answers operational questions
- **Route Intelligence**: Smart restock recommendations and optimized driver routes
- **Inventory & Sales Analytics**: Product-level visibility and historical trends
- **Alerts**: Low stock, expiry, offline machines, and anomalies detected by Vendi

## Demo Data

The app includes realistic sample fleet data (machines, inventory, sales velocity) so you can explore all features immediately. In a production deployment, this would connect to your Vendi hardware and existing telemetry systems (Nayax, Cantaloupe, etc.).

## Running Locally

Open `index.html` in any modern browser. No build step required.

## Publishing

This repository is configured for GitHub Pages. Once enabled, the app is live at:

`https://gabekempf-arch.github.io/groundmark-vending/`

## Tech

Pure HTML/CSS/JavaScript + Tailwind CSS + Chart.js. Vendi AI logic is implemented client-side for this demo (production uses on-device models + fleet aggregation).

---

Built as a complete reference implementation of the GroundMark Vending concept with Vendi as the intelligence core.
