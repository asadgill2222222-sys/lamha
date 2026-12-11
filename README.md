# LAMHA Ladies Salon

Static website for a ladies-only salon in Muwaileh Commercial, Sharjah.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `index.html`
- `inspiration.html`
- `process.html`
- `products.html`
- `services/bridal.html`
- `services/colour.html`
- `services/facials.html`
- `services/hair.html`
- `services/nails.html`
- `services/threading-brows.html`
- `services.html`

Missing URLs use `404.html`. The sitemap lists the 14 content pages.

## Deployment

In Vercel select the **Other** preset and the repository root. Leave the install and build commands empty and use `.` as the output directory.

The configured origin is https://lamha-ladies-salon.vercel.app/. To change domains, run the following from the repository root and redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

The script updates absolute URLs in HTML, the sitemap, robots.txt and this README. Repeating it with the same origin leaves those files unchanged.

## Mobile loading

Serve responsive WebP images with `srcset`, `sizes`, width and height. Preload the hero with matching candidates and high fetch priority. Use lazy loading and asynchronous decoding below the hero. Both self-hosted WOFF2 fonts use `font-display: swap`. Pages share one stylesheet and one deferred script. Give replacement images and fonts new filenames because Vercel caches these assets as immutable.

## Salon details

The owner still needs to confirm the WhatsApp number **058 530 7199**. The site displays the **4.8** rating read live from Google Maps on 10 Dec 2026, without a review count. Photographs labelled **Style inspiration** are reference images and do not show the client’s work.
