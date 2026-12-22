# 64bit.io

Source for my personal site, [64bit.io](https://64bit.io).

It's plain HTML and CSS with a little JavaScript, no framework and no build step. Cloudflare Workers serves the `public/` folder as static files, and every push to `main` deploys.

## Running it locally

```
npx wrangler dev
```

Then open http://localhost:8787.

## Adding a write-up

1. Copy `public/projects/template.html` to `public/projects/<page-name>.html`, remove `<meta name="robots" content="noindex">`, and fill in the metadata and content.
2. Put any project images in `public/images/<page-name>/` and reference them as `/images/<page-name>/...`.
3. Link it from the Projects list on the home page as `/projects/<page-name>`, without `.html`.
4. Add it to `public/sitemap.xml`.

## Credits

Writing, photos, and design © Spencer Moore unless noted otherwise. Set in [Newsreader](https://github.com/productiontype/Newsreader) by Production Type, under the SIL Open Font License (`public/fonts/OFL.txt`).
