# Gridloom — Responsive Product Pricing Cards

**Live demo:** https://manthra1325-collab.github.io/responsive-pricing-cards/

A responsive, accessible SaaS pricing section built for the **"Responsive Product Pricing Cards"** internship project using plain HTML, CSS, and vanilla JavaScript (no frameworks, libraries, or build step).

## Project Files

- `index.html` — Semantic HTML5 structure containing the pricing section, Monthly/Yearly toggle buttons, polite screen-reader live region, and three `<article>` plan cards (**Starter**, **Pro**, and **Team**).
- `style.css` — Modern SaaS styling with CSS custom properties, 3-column CSS Grid on desktop, single-column layout below `800px`, non-overlapping ribbons, composed hover transforms, high contrast (`≥ 5.47:1`), visible `:focus-visible` outlines, and `prefers-reduced-motion` support.
- `script.js` — Reads prices strictly from `data-monthly` and `data-yearly` attributes (no hardcoded numbers in JavaScript), formats them with `Intl.NumberFormat("en-IN")`, toggles `aria-pressed` and `.active`, shows the `"Save about 20%"` note in yearly mode, announces updates via a polite live region, and reorders the card DOM nodes with `matchMedia` across the `800px` breakpoint.
- `README.md` — Project overview, setup, deployment guide, and explanation of how the billing toggle works.

## Features

- Fictional SaaS brand (**Gridloom**) with three plans:
  - **Starter:** ₹499/month or ₹4,790/year
  - **Pro (`Popular`):** ₹999/month or ₹9,590/year (slightly larger on desktop with an indigo border)
  - **Team (`Best Value`):** ₹1,999/month or ₹19,190/year (emerald teal ribbon)
- Real `<button>` toggle controls with `aria-pressed` and `.active` styling.
- **"Save about 20%"** note appears automatically in Yearly view.
- Ribbons sit in a reserved top slot inside each card so they never cover any text.
- Hovering lifts cards by `translateY(-6px)` with a stronger shadow using composed CSS custom properties (`--card-lift` and `--card-scale`), so the **Pro** card keeps its larger size on hover.
- Under `prefers-reduced-motion: reduce`, hover movement and transitions are disabled.
- Responsive order without CSS `order`: **Starter → Pro → Team** on desktop (`≥ 800px`), and **Pro → Starter → Team** below `800px` by reordering the actual DOM nodes with `window.matchMedia` (including on live resize), so visual, keyboard, and screen-reader order always match.

## How the Toggle Works

1. Every `.price-value` element stores its monthly and yearly prices exclusively in `data-monthly` and `data-yearly` HTML attributes.
2. When the user clicks **Monthly** or **Yearly**, `updateBilling(mode, true)` in `script.js` updates each button's `aria-pressed` attribute and `.active` class.
3. The script reads `priceEl.dataset.monthly` or `priceEl.dataset.yearly`, formats it as Indian Rupees using `Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })`, and sets `.price-unit` to `"per month"` or `"per year"`.
4. It shows or hides the `"Save about 20%"` notes based on the active mode.
5. Finally, it writes a concise summary into a visually hidden `aria-live="polite"` status element so screen readers announce the updated prices without interrupting the user.

## How to Run with Live Server

1. Open the `pricing-cards` folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey) if you don't already have it.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Your browser will open the page automatically (usually at `http://127.0.0.1:5500/`).

## How to Deploy on GitHub Pages

1. Push the contents of `pricing-cards/` to a public GitHub repository (for example, `pricing-cards`) on the `main` branch.
2. Open your repository on GitHub and click **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. After about 1 minute, your site will be live at `https://<your-username>.github.io/<repo-name>/`.
