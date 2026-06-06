# Nova Shop

A polished, responsive e-commerce storefront built with semantic HTML, modern CSS, and vanilla JavaScript.

Nova Shop demonstrates a complete front-end shopping journey: product discovery, search and filtering, product details, account flows, cart management, checkout, reviews, and protected admin views. The interface is designed as a commercial lifestyle brand rather than a generic store template.

## Highlights

- Responsive storefront for mobile, tablet, and desktop
- Realistic product catalog with pricing, discounts, stock, and specifications
- Instant search with product suggestions
- Category, price, and rating filters
- Featured, newest, rating, and price sorting
- Dynamic best-seller ranking
- Persistent cart, wishlist, account, reviews, and recently viewed products
- Multi-step checkout with validation and order confirmation
- Sign-up, sign-in, duplicate-account prevention, and logout flows
- Product reviews with rating breakdowns, dates, verification, and helpful votes
- Protected profile, admin, and analytics experiences
- Accessible navigation, form labels, focus states, skip links, and reduced-motion support

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Homepage, catalog, search, filters, collections, and brand content |
| `product.html` | Product details, specifications, reviews, and recommendations |
| `checkout.html` | Cart review, shipping, payment, and order confirmation |
| `profile.html` | Customer orders, wishlist, and recently viewed products |
| `admin.html` | Protected inventory, order, and review overview |
| `analytics.html` | Protected revenue, conversion, category, and traffic reporting |

## Best-Seller Logic

Best sellers are not assigned using static labels. Products receive a weighted score based on:

```text
purchase count × 0.45
review count   × 0.20
average rating × 50
popularity     × 2
```

The highest-scoring products are ranked dynamically on the homepage.

## Authentication Demo

Customers can create an account directly from the sign-in dialog. The demo includes:

- Email-format validation
- Password-strength validation
- Password confirmation
- Duplicate-account prevention
- Persistent browser sessions
- Logout and protected-page states

Administrator credentials:

```text
Email: admin@nova.com
Password: Admin123!
```

> Authentication is implemented with `localStorage` for demonstration purposes. It is not suitable for real user credentials.

## Checkout Demo

The checkout guides shoppers through:

1. Cart review
2. Shipping information
3. Payment-form validation
4. Order confirmation

No real payment is processed. Test card details can be entered using a standard demo-style number:

```text
Card number: 4242 4242 4242 4242
Expiry: 12/30
CVC: 123
```

## Getting Started

No build step or package installation is required.

1. Download or clone the project.
2. Open the project directory.
3. Launch `index.html` in a modern browser.

For more reliable local navigation, serve the directory with any static HTTP server:

```powershell
npx serve .
```

Then open the local URL shown in the terminal.

## Project Structure

```text
nova-shop/
├── index.html       # Storefront and product catalog
├── product.html     # Product detail experience
├── checkout.html    # Multi-step checkout
├── profile.html     # Customer account
├── admin.html       # Store administration
├── analytics.html   # Store performance reporting
├── styles.css       # Shared design system and responsive styles
├── script.js        # Product data and application behavior
└── README.md
```

## Technical Approach

The project intentionally avoids a framework and build pipeline. Shared behavior lives in `script.js`, including:

- Product rendering and ranking
- Search, filtering, and sorting
- Cart and wishlist state
- Authentication and route guards
- Review management
- Checkout and order creation
- Profile, admin, and analytics rendering

Browser storage keeps the demo state persistent between page visits.

## Accessibility and Responsive Design

- Semantic landmarks and heading hierarchy
- Keyboard-visible focus indicators
- Accessible labels for forms and icon buttons
- Skip-to-content navigation
- Dialog and drawer ARIA states
- Minimum touch-friendly control sizes
- Responsive product, checkout, account, and dashboard layouts
- Support for `prefers-reduced-motion`

## Production Considerations

Nova Shop is a front-end portfolio prototype. A production deployment would also require:

- Server-side authentication and authorization
- Password hashing and secure HTTP-only session cookies
- Database-backed products, inventory, users, reviews, and orders
- Server-side validation for every mutation
- A PCI-compliant payment provider such as Stripe
- Real inventory reservations and order-status workflows
- Optimized, self-hosted or CDN-delivered product images
- Automated unit, integration, accessibility, and browser tests
- Monitoring, rate limiting, fraud controls, and error reporting

Client-side route guards and browser storage improve the demo experience but are not security boundaries.

## Portfolio Notes

This version was rebuilt from an earlier storefront after a production-readiness audit. The refactor addressed incomplete authentication, static merchandising logic, an unfinished checkout, generic product content, inconsistent styling, accessibility gaps, encoding errors, and mobile layout issues.

## License

This project is intended for learning and portfolio demonstration.
