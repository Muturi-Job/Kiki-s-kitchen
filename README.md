# Kiki's Kitchen

A responsive restaurant website for Kiki's Kitchen in Kitengela, Kenya.

The app presents current menu items and prices, a filterable menu, restaurant interior photos, customer reviews, opening hours, location details, table reservations, and takeaway ordering.

## Features

- Responsive single-page restaurant experience
- Current menu categories: Fries Corner, Main Specials, Breakfast, Milkshakes, and Platter
- Menu prices displayed in Kenyan shillings
- Category-based menu with keyboard-accessible tabs
- Add-to-order controls with quantity management
- Table reservation and takeaway drawers
- WhatsApp-ready reservation and order messages
- Restaurant gallery and customer reviews
- Restaurant photo gallery using approved Google Maps listing photos
- Embedded Google Maps location and restaurant social links
- Mobile navigation and sticky action bar
- Scroll reveal effects with reduced-motion support
- Local business structured data for search engines

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Lucide React

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

The Vite development server is configured to use port `3000` and is available at [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
```

Build output is generated in `dist/`.

### Preview the Build

```bash
npm run preview
```

### Type Check

```bash
npm run lint
```

## Project Structure

```text
src/
  App.tsx                 # Main application layout and state
  main.tsx                # React entry point
  index.css               # Global styles and Tailwind theme
  assets/images/          # Restaurant and dish photography
  components/             # Page sections and interactive UI
  data/restaurant.ts      # Restaurant details, menu, gallery, and reviews
```

## Configuration

Restaurant contact details, address, opening hours, WhatsApp number, social links, menu items, and gallery content are centralized in [src/data/restaurant.ts](/mnt/c/users/jobmu/Documents/SmithySystems/Kiki-s-kitchen/src/data/restaurant.ts).

Before publishing:

1. Replace placeholder phone, email, address, and WhatsApp details.
2. Add the correct opening hours and social profiles.
3. Confirm menu prices and dish descriptions.
4. Replace placeholder customer reviews where needed.
5. Update the metadata and structured restaurant data in [index.html](/mnt/c/users/jobmu/Documents/SmithySystems/Kiki-s-kitchen/index.html).

## Ordering and Reservations

Reservations and orders are composed as WhatsApp messages using the configured restaurant number. There is no payment processing or server-side order database; submission opens WhatsApp for the customer to send the message directly.
