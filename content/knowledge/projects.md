# Projects

Source pages: [/resume](/resume), [/](/)

These are products Mike built or worked on at his jobs, as listed on his resume. The site does not
describe personal or open-source projects. Its navigation links to two other sites, "Eat With Mike"
(https://eatwith.mike-le.info/) and "Football With Mike" (https://fotbal.mike-le.info/).

## DBOS configuration tool (Finshape)

Electron desktop app for viewing, editing and validating DBOS configuration.

- Migrated the app from Next.js to Electron and worked on its next major version.
- Built schema-driven screens that load data models at runtime: entity details, editable data grids,
  project settings and workflow graphs.
- Led UI redesign work across the header, navigation, tabs and data tables, matching the Figma
  designs.
- Backend and full-stack features, including validation rules and Git branch management.
- Virtualized the validation sidebar to handle thousands of issues.
- Introduced AI-assisted development and code review workflows.

## DBOS Flow Designer (Finshape)

Low-code platform built on Node-RED for designing event-driven integration flows across DBOS services
and third-party systems.

- Built integration nodes for Kafka, GraphQL and workflow services.
- Refactored the OpenAPI generator used to create DBOS API nodes.
- Refactored the shared form library behind node edit dialogs and fixed a freeze on large generated
  APIs with lazy rendering.
- Added configurable mTLS to server nodes.
- Led Node-RED platform upgrades, including the move to Node-RED 4, and introduced Turborepo for local
  development and CI.

## Point-of-sale system for Asia&Go (Prague)

Electron desktop app with React, TypeScript, Node.js, SQLite and Mantine UI, for an Asian import
grocery retailer in Obchodní Centrum Lužiny.

- Payment terminal integration: an Ingenico card terminal over TCP using the IFSF POS-EPS protocol,
  including reversals, daily reconciliation and recovery of card charges when saving a sale fails.
- Checkout: barcode scanning, discounts, refunds, Czech cash rounding and real-time stock updates.
- Hardware: thermal receipt printer, cash drawer and a customer-facing display over a serial
  connection.
- Inventory: restocking from supplier invoices, write-offs, low-stock thresholds and weighted average
  cost tracking, with stock and cost recalculated when invoices are backdated.
- Reports: VAT, profit and margin, top products and unsold stock, with charts and PDF export.
- Finance: expense tracking, cash and bank balances, and monthly import of accounting data for VAT.
- Also: food safety, security, roles, logging, backup, localization and EET features.

## Point-of-sale system for Kieu s.r.o. (Prague)

Built from scratch for a grocery retailer; runs as a PWA on desktop and phones. Stack: React,
TypeScript, Redux, Node.js, Express, MongoDB, MUI, Tailwind, Recharts.

- Checkout with real-time stock updates.
- Barcode scanning on phones for restocking.
- Employee profiles, including shift-based pay calculations.
- Weekly and monthly reports with generated charts.

## Other products

Kollex (B2B ordering platform), Smunch (online canteen) and Zolar (solar installer back office and
configurator) are described in [experience.md](experience.md).
