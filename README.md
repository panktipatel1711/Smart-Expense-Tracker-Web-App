# 📊 Smart Expense Tracker Web App (MERN Stack PWA)

A multi-tenant, high-performance financial logging platform engineered using the MERN stack architecture. This application is designed to act as a robust proof of work for software engineering roles, showcasing real-time data streaming, state synchronization, automated contextual categorization rules, and proactive budget threshold notification alarms.

---

## 🎯 Project Objective & Predictive Insights
The primary goal of this application is to digitalize and centralize personal finance management. By logging income and daily expenses, users gain absolute transparency over their capital flow.

### 🔮 Predictive Value-Add:
- **Month-End Cashflow Prediction:** Analyzes the baseline income against historical debit velocity to project whether the user will conclude the month with a positive net liquidity reserve or drop into debt bounds.
- **Dynamic Budget Overrun Forecasting:** Tracks daily burn rates per category. If consumption patterns accelerate, the system flags a warning indicator *before* a physical breach happens.
- **Spending Habit Classification:** Uses a contextual rules pattern engine to process plain-text transaction logs, predicting which luxury domains are draining capital reserves.

---

## 🚀 Key Feature Matrix
- **Stateless Identity Protection:** Full authentication pipeline secured via cryptographic password salting (`bcryptjs`) and ephemeral Bearer access tokens (`jsonwebtoken`).
- **Contextual Ingestion Rules Engine:** Programmed with keyword string identification parsing that maps manual text memos directly to structural categories (e.g., matching text "Uber" automatically to *Transport*).
- **Asymmetric Multi-Currency Translation:** Converts heterogeneous foreign inputs (e.g., USD logs) down to standardized base currencies (`INR`) on the fly.
- **Optimized Data Aggregations:** Runs server-side multi-stage matrix groupings via Mongoose inside the database layer, keeping the server execution runtime fast.
- **Progressive Responsive Design:** A utility-first styling matrix using unified CSS grids that scale flawlessly across wide desktop workstations and compact mobile viewport layouts.

---

## 🛠️ Architecture & Technology Stack
- **Frontend SPA Layer:** React.js framework deployed using the modern Vite compiler toolset.
- **Data Visualization Tier:** Recharts responsive component models rendering live structural vectors.
- **Server Engine Layer:** Node.js runtime operating with Express.js backend routers.
- **Data Persistence Layer:** MongoDB Cloud Atlas non-relational cluster mapped via Mongoose Object-Document Models.
- **Input Sanitization Pipeline:** Request validations strictly governed by declarative Zod schemas.

---

## 📂 Structural Monorepo Layout Map
```text
Smart-Expense-Tracker-Web-App/
├── client/              # React SPA Vite Web Client Framework
│   ├── src/
│   │   ├── components/  # Reusable Dashboard Layout Components
│   │   ├── context/     # Auth State Injection Providers
│   │   └── pages/       # Core View Panes (Dashboard, Login)
│   └── package.json
└── server/              # Node.js Processing Platform Engine API
    ├── config/          # Database Drivers Connectivity Anchors
    ├── controllers/     # Core Business Logic Execution Routines
    ├── models/          # Mongoose Strict Schema Validations
    ├── routes/          # REST Gateway Processing Directives
    └── package.json