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
Copy `.env.example` to `.env`, set VITE_FORM_ENDPOINT to a form service or your own API that accepts a JSON POST, and rebuild.
Without it, forms open the visitor's email app addressed to sales@yashdachemicals.com.

## Content
- Products: src/data/products.ts
- Industries: src/data/industries.ts
- Images: src/assets/images. Replace a file with the same name to swap it. The current set is AI-generated and low resolution; use verified, high-resolution photos before launch.

## Before launch
- Confirm contact details, product list, descriptions and industry text.
- Replace the preview images with verified, high-resolution photographs and add the real logo.
- Have the Privacy Policy and Terms reviewed (they are drafts).
- Connect the form endpoint. Add sitemap.xml once the domain is final.

## GitHub Pages
`npm run build:pages` builds for https://arham993.github.io/yashda/. Publish the contents of dist/ to the gh-pages branch, with a copy of index.html named 404.html (so page links work) and an empty .nojekyll file.
