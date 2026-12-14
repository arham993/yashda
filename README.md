# Yashda Chemicals website

React + Vite + TypeScript + Tailwind CSS, Framer Motion, Lucide, React Router.

## Run
    npm install
    npm run dev        # local development
    npm run build      # production output in dist/

## Deploy
- Hostinger / Apache: upload the contents of dist/ (including the hidden .htaccess) to public_html.
- Vercel / Netlify: build command `npm run build`, output `dist`. Rewrites are included.
The site expects to be served from the domain root, not a sub-folder.

## Enquiry forms
Every form posts to a Google Apps Script web app (URL: VITE_FORM_ENDPOINT in .env), which adds a row to the "Enquiries" tab of the sheet.
The body is JSON sent as text/plain: subject, name, company, email, phone, product, quantity, message.
To use a different endpoint, change VITE_FORM_ENDPOINT in .env (or override it in .env.local or your host's settings) and rebuild.
If you edit the script, publish it with Deploy > Manage deployments > Edit > New version so the URL stays the same.

## Content
- Products: src/data/products.ts
- Industries: src/data/industries.ts
- Images: src/assets/images. Replace a file with the same name to swap it. Confirm usage rights for every picture before launch.

## Before launch
- Confirm contact details, product list, descriptions and industry text.
- Replace the preview images with verified, high-resolution photographs and add the real logo.
- Have the Privacy Policy and Terms reviewed (they are drafts).
- Send a test enquiry and confirm it reaches the sheet. Add sitemap.xml once the domain is final.

## GitHub Pages
`npm run build:pages` builds for https://arham993.github.io/yashda/. Publish the contents of dist/ to the gh-pages branch, with a copy of index.html named 404.html (so page links work) and an empty .nojekyll file.
