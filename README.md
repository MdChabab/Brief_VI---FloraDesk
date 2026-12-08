# FloraDesk — Plant Inventory & Local Weather Dashboard

A responsive single-page web application built to digitize nursery inventory management and guide outdoor watering schedules using real-time local weather data.

---

## Project Overview

**FloraDesk** replaces manual paper tracking with an interactive, client-side dashboard. It loads an initial catalog from a local JSON dataset (`data/plants.json`), persists changes in the browser via `localStorage`, and connects to the **Open-Meteo API** to display live weather metrics and automated watering advice.

---

## Key Features

### 1. Real-Time Inventory KPIs
Automatically recalculated using JavaScript array methods (`reduce`) whenever plants are added, edited, or deleted:
- **Total References**: Count of distinct plant species/entries in the catalog (`allPlants.length`).
- **Available Units**: Total quantity of individual plants currently in stock.
- **Total Inventory Value**: Cumulative financial valuation calculated in **DH** (`price × quantity`).

### 2. Local Weather & Watering Advice Widget
- **Default & Custom Locations**: Defaults to **Youssoufia, Morocco** (and remembers the last searched city in `localStorage`).
- **Two-Step API Integration**: Uses the free, keyless **Open-Meteo Geocoding API** to resolve city names to coordinates, then queries the **Open-Meteo Forecast API** for live weather.
- **Live Metrics**: Displays temperature (`°C`), relative humidity (`%`), wind speed (`km/h`), and precipitation (`mm`).
- **Automated Watering Recommendations**:
  - `precipitation > 0`: *"Risk of rain: reduce outdoor watering."*
  - `temperature >= 35°C`: *"Strong heat: watch plant hydration."*
  - Otherwise: *"Normal conditions: keep your usual watering."*
- **UI States**: Includes an animated loading spinner and explicit error messages for network failures or unrecognized cities.

### 3. Full CRUD & Critical Stock Alerts
- **Initial Load & Persistence**: Fetches initial records from `./data/plants.json` via `fetch()` (`async/await`) on first visit, then saves and reads all updates from `localStorage`.
- **Critical Stock Badge**: Automatically displays a **"Critical Stock"** alert badge on any plant card with `quantity <= 5`.
- **Add & Edit Slide-Over Drawer**: Accessible slide-over panel supporting both creation (prepended with `crypto.randomUUID()`) and in-place editing of existing plants.
- **RegEx Input Validation**: Validates plant name, scientific name, exposure, category, watering frequency, price (`^\d+(\.\d{1,2})?$`), quantity (`^\d+$`), and image URL before updating state.
- **Delete with Confirmation**: Removes items via event delegation on the catalog list after user confirmation.

### 4. Search, Filter & Multi-Criteria Sort
- **Live Search**: Instant case-insensitive filtering across both common names and scientific names.
- **Dynamic Category Filter**: Populates unique plant categories (`Aromatique`, etc.) directly from the active inventory.
- **Sorting**: Supports sorting by latest added, name (`A–Z` / `Z–A`), price (`Low–High` / `High–Low`), and stock quantity.
- **Empty States**: Displays contextual feedback when the inventory is empty or when no plants match active filters.

---

## Tech Stack

- **HTML5**: Semantic landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) and ARIA live regions (`aria-live="polite"`) for weather status updates.
- **CSS / Tailwind CSS v4**: Utility-first responsive layout (mobile, tablet, and 4-column desktop grid) loaded via CDN, paired with **Ionicons v8**.
- **Vanilla JavaScript (ES6+)**: Modular DOM rendering, `async/await` Fetch API, `localStorage` state persistence, RegEx validation, and event delegation.
- **External APIs**: [Open-Meteo Geocoding & Weather Forecast APIs](https://open-meteo.com/).

---

## Project Structure

```text
Brief VI/
├── assets/
│   ├── bg-1.jpg          # Weather card background
│   ├── bg-3.jpg          # KPI & filter card background
│   └── logo.png          # FloraDesk brand logo
├── data/
│   └── plants.json       # Initial seed dataset of plants
├── js/
│   └── app.js            # State management, CRUD, filtering, KPIs & weather logic
├── index.html            # Main dashboard layout & slide-over form
├── .gitignore            # Git exclusion rules
└── README.md             # Project documentation