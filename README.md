# THE FOOD HOUSE — QR-Based Digital Restaurant Menu

A lightweight, mobile-first restaurant digital menu and ordering web application built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frameworks, zero build steps, ready for instant static hosting on **Netlify**.

## Features

- **QR Code Table Detection**: Automatically reads `?table=1`, `?table=2`, etc. from the URL and displays the table number in the header and order summary. Shows a helpful scan prompt if no table parameter is present.
- **Instant Search & Category Filtering**: Live search by dish name or description, paired with horizontal scrollable category pills (`All`, `Starters`, `Main Course`, `Chinese`, `Indian`, `Beverages`, `Desserts`).
- **Food Item Details Sheet**: Tap any dish card to open a mobile-friendly bottom sheet with a large photo, full description, special instructions field, and quantity selector.
- **Persistent Shopping Cart**: Saves cart items and optional guest details in `localStorage`, with a sticky bottom cart bar (`View Cart | X Items | ₹XXX`).
- **WhatsApp Order Handoff**: Generates a formatted order summary with table number, guest details, items, quantities, and total, then opens WhatsApp prefilled to the restaurant's configured number.

## Project Structure

```text
.
├── index.html          # Semantic HTML5 layout & bottom sheets
├── style.css           # Mobile-first CSS3 styles & responsive breakpoints
├── script.js           # Menu data, QR table detection, cart & WhatsApp logic
├── assets/
│   ├── logo.png        # Restaurant logo
│   ├── banner.jpg      # Hero banner image
│   └── food/           # Dish photography
└── README.md
```

## Configuration

All restaurant settings live in one central object at the top of `script.js`:

```js
const RESTAURANT_CONFIG = {
  name: 'THE FOOD HOUSE',
  tagline: 'Fresh Food | Great Taste',
  isOpen: true,
  whatsappNumber: '919876543210', // Country code + number, no '+' or spaces
  currency: '₹',
  // ...
};
```

To add, edit, or remove dishes, update the `MENU_ITEMS` array in `script.js`.

## Generating Table QR Codes

Deploy the site (e.g. drag-and-drop the folder to [Netlify Drop](https://app.netlify.com/drop) or connect your Git repo), then generate QR codes pointing to:

- Table 1: `https://your-site.netlify.app/?table=1`
- Table 2: `https://your-site.netlify.app/?table=2`
- Table 5: `https://your-site.netlify.app/?table=5`

## Local Testing

Open `index.html` using any local static server (for example `npx serve .` or VS Code Live Server) and append `?table=5` to the URL to test the full table QR flow.
