# SwiftShip - Package Delivery Tracking

A clean, modern package tracking website with a prominent search bar and real-time status display.

## Features

- **Instant tracking** – Enter a tracking number to see delivery status
- **Timeline view** – Visual timeline of package movement
- **Multiple carriers** – Demo data for UPS, USPS, and SwiftShip formats
- **Responsive design** – Works on desktop and mobile

## Demo Tracking Numbers

Try these to see sample results:

- `1Z999AA10123456784` – In transit (UPS)
- `9405511899223197845123` – Delivered (USPS)
- `SWIFT-2024-001` – Processing (SwiftShip)

## Run Locally

Open `index.html` in your browser, or use a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .
```

Then visit `http://localhost:8000`.

## Project Structure

```
├── index.html    # Main page
├── styles.css    # Styling
├── script.js     # Tracking logic & mock data
└── README.md     # This file
```
