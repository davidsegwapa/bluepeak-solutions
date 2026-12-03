# BluePeak Solutions website

A static, responsive website (no build step, no dependencies).

## Structure

```
bluepeak-solutions/
├── index.html              Page content and structure
├── css/
│   └── styles.css          All styling (colours are CSS variables at the top)
├── js/
│   └── main.js             Menu, scroll animations, counters, contact form validation
├── assets/
│   ├── favicon.svg         Browser tab icon
│   ├── logo-mark.svg       Mountain mark only
│   └── logo-full-dark.svg  Full logo for dark backgrounds
└── README.md
```

## Open it in VS Code

1. Unzip the folder and open it with File > Open Folder.
2. Install the "Live Server" extension, right-click `index.html` and choose "Open with Live Server".
   (Opening `index.html` directly in a browser also works.)

## Things to fill in

- **WhatsApp and email:** the number and email address are set in `CONFIG` at the top of `js/main.js`, and in the contact icon links and footer of `index.html`. Update all three places if they change.
- **Contact form:** it validates the details, then opens WhatsApp or the visitor's email app with the enquiry filled in; the visitor presses send there. For direct delivery to your inbox, connect a form service (for example Formspree or Netlify Forms) later.
- **Social links:** none added yet.
- **Pricing:** the "from R1,000" text is in the `#pricing` section of `index.html`.

## Deploying

Upload the whole folder to Netlify (drag and drop), GitHub Pages or any web host.
