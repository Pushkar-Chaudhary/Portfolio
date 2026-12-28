# Search: what is in place and what only you can do

## In place

- Every route is finished HTML with its own title, description, canonical link, social tags and JSON-LD.
- `sitemap.xml` is generated at build time. Unknown addresses return a 404.
- The `www` address redirects to the main one. Do not also set a redirect from the main address to `www` in Vercel, or the two will loop.
- The sitemap lists each project's screenshots for image search. The activity page is marked `noindex`.
- Two Google Search Console verification tags are in `index.html`, and an older verification file is in `public/`. Keep them.
- Umami analytics loads on every page.

## After the site goes live

1. Open [Search Console](https://search.google.com/search-console) and check that `https://pushkarchaudhary.com.np` is still verified.
2. Under Sitemaps, submit `https://pushkarchaudhary.com.np/sitemap.xml`.
3. Use URL inspection to request indexing for `/`, `/services`, `/about` and `/projects`.
4. Test `/` and `/services` in the [Rich Results Test](https://search.google.com/test/rich-results).
5. Look at the Performance report every few weeks. Search for "itahari" in the queries and see which page appears.

## Off the site

These matter for a local name search as much as the pages do.

- Use the same name, title (Full-Stack Developer) and city on GitHub, LinkedIn, X, Instagram and daily.dev, each linking to the site.
- Set the website field on every public project repository and link back from the footer of each live project.
- Create a Google Business Profile only if you really serve clients from Itahari and can pass its verification.
- Ask real clients for reviews. Never write or buy them.

## Articles worth writing yourself

Each one should come from work you have done. None has been written or published for you.

| Idea | Search it answers | Start from |
| --- | --- | --- |
| Taking eSewa payments on a small website | esewa website integration | GetMeChiya, Sajilo Pasal |
| What a shop in Itahari needs before it needs a website | website development itahari | Services page questions |
| Encrypting messages in the browser with Web Crypto | web crypto rsa aes messaging | Aafno Kura |
| What to do when an AI model is overloaded | gemini api 503 fallback | Career Sathi |
| Rate limits that work on serverless hosting | rate limit vercel mongodb | Career Sathi |
| Becoming a full-stack developer from Itahari | full stack developer nepal | About page |
