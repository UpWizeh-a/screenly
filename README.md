# Screenly

A responsive static storefront for streaming, music, apps, and software plans. Customers can browse the catalog, review order totals, and start an order through WhatsApp. Prices are displayed in USD.

## Update the catalog

Edit the `products` list in `index.html` to change services, plan details, or prices. The WhatsApp order links use the business number configured in the same file. Shared visual styles are in `assets/site.css`; customer terms and policies are in `policies.html`.

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The workflow deploys the site when changes are pushed to `main`; it can also be started from the **Actions** tab.
