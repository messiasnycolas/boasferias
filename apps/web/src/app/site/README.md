# site

The pages around the calculator: guides, about, privacy, contact, and the parts every page shares.

- `ui/page-meta.ts`: title, description, link preview, canonical URL and FAQPage data for each page.
- `ui/content-page.ts`: the reading layout (sky with the name, one card, footer); `ui/article.css` styles its card.
- `ui/guides.ts`: the guide texts. A link inside a text is written `[text](/path)`. `ui/guide-links.ts` keeps names and addresses apart, so the routes and the footer load without the texts.
- `ui/logo.ts`, `ui/site-footer.ts`: shared by the home page too.
- `ui/sky-ad.ts`: the biplane towing a banner under the home page's tagline, our own ad space. `SKY_AD` holds the banner's text and link: "SUA EMPRESA AQUI" and an email to us until a sponsor buys it (a sponsor's web link sets `rel` to `sponsored`; the banner fits about 18 capitals).
- `domain/pix.ts` and `ui/pix-donation.ts`: "Deixar um cafezinho", the whale in the footer. A static Pix code (Banco Central's BR Code) for Messias Software's key, with the txid `BOASFERIAS` so site donations stand out in the bank statement; the QR library (`qrcode-generator`) loads only when the panel opens.

Glossary: guia (guide) is a page that explains one CLT vacation rule and links to the calculator.
