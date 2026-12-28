# Pushkar Chaudhary Portfolio

The site is built with React and Vite. After the build, `scripts/prerender.js` writes every route out as finished HTML with its own title, canonical link, social tags and structured data. Vercel serves those pages and the API functions in `api/`. Animations respect the user's reduced-motion preference.

## Routes

- `/`: the 3D desk with the projects marked `featured` beside it, a short introduction and the email address
- `/projects` and `/projects/:slug`: all work, and a case study for each project
- `/about`, `/services`, `/stack`, `/experiments`, `/contact`
- `/dashboard`: WakaTime and GitHub activity (kept out of search)
- `/guestbook`: public messages from visitors signed in with Google or GitHub
- `/home` redirects to `/`; unknown addresses return a real 404

Titles, descriptions and structured data live in `src/routes.js`. When you add a page, add it there, add `src/views/<Name>.jsx`, and add a rewrite in `vercel.json`. The sitemap is generated from the same list.

## Development

Use Node.js 22.23.4 or later.

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## The avatar, the desk and the game

`src/lib/liveAvatar.worker.js` bends one still picture so the avatar looks at the cursor and blinks. Without WebGL2, or with reduced motion on, the still picture stays. The eye and head positions in the shader match `src/assets/avatar-original.png`; a new avatar needs new numbers.

`src/lib/desk.worker.js` builds the desk with three.js in a worker; it loads when the page is idle and is replaced by a still picture (`src/assets/desk-still.webp`) if WebGL is missing. Point at a project and its screenshot is shown on the monitor; the light switch also lights the room. Sizes are in units of ten centimetres.

`src/lib/myDay.js` holds the hours of an ordinary day in Nepal. They set the line under the headline, what the monitor says, and whether the chair is empty, taken or slept in. `src/lib/ride.js` is the game on the monitor; the best time stays in the visitor's browser.

## 3D lettering

The hanging words (नमस्ते, on the experiments page) are real 3D letters drawn with three.js in `src/lib/hangingWord.js`. Their outlines come from Anek Devanagari and are stored in `src/data/letterforms.json`. To change a word, edit `WORDS` in `scripts/build-letterforms.js` and run:

```bash
npm run letterforms
```

The three.js code loads after the page. With reduced motion on, the letters hang still; without WebGL, they are drawn flat.

## Environment variables

Vite loads `.env` automatically during local development. Set secrets there and configure them as environment variables in Vercel for deployment. The Supabase URL and anon key below are public client settings; never expose private credentials with a `VITE_` prefix.

- `GITHUB_USERNAME` — Account used for contribution activity.
- `GITHUB_TOKEN` — Optional token for GitHub GraphQL requests.
- `WAKATIME_USER_ID` — Optional public WakaTime profile identifier.
- `WAKATIME_OAUTH_ACCESS_TOKEN` — Optional token with the WakaTime `read_stats` scope for private statistics.
- `WAKATIME_CLIENT_ID` and `WAKATIME_CLIENT_SECRET` — Local OAuth setup credentials; not needed in production after obtaining an access token.
- `SPOTIFY_CLIENT_ID` and `SPOTIFY_REFRESH_TOKEN` — Used by the current-playback endpoint.
- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` — Public Supabase project settings used by Guestbook. The anon key is designed for browser use; never put a Supabase `service_role` key in a `VITE_` variable.
- `GMAIL_USER` — Gmail address used to send Guestbook thank-you emails.
- `GMAIL_APP_PASSWORD` — Gmail app password for the account. Use spaces or no spaces; both work.
- `GMAIL_FROM_NAME` — Optional display name for outgoing Guestbook emails. Defaults to `Pushkar Chaudhary`.

The WakaTime and Spotify authorization helpers save tokens to `.env.local`; never commit or share the file.

### WakaTime authorization

Create a WakaTime OAuth app with `https://wakatime.com/oauth/test` as its authorized redirect URL. Add its client ID and secret to `.env.local`, then run:

```bash
npm run wakatime:authorize
```

Authorize the app, paste the redirected URL into the terminal, and restart the dev server. For deployment, set `WAKATIME_OAUTH_ACCESS_TOKEN` in Vercel.

### Spotify authorization

Add `http://127.0.0.1:8888/callback` as a redirect URI in the Spotify app settings and set `SPOTIFY_CLIENT_ID` in `.env.local`. Then run:

```bash
npm run spotify:authorize
```

Open the printed URL and approve access. The helper writes the refresh token to `.env.local`. Set both Spotify variables in Vercel to enable `/api/spotify`.

The About page’s favorite-song embed is a separate, manually selected track.

### Guestbook setup

The Guestbook stores messages in Supabase Postgres and uses Supabase Auth for Google and GitHub OAuth. To enable it:

1. Create a Supabase project and run [`supabase/migrations/20261123000000_guestbook.sql`](supabase/migrations/20261123000000_guestbook.sql) in the SQL Editor.
2. In Supabase Authentication, enable Google and GitHub providers and enter each provider's OAuth client ID and secret. Use `https://<project-ref>.supabase.co/auth/v1/callback` as the provider callback URL.
3. Set the Supabase Site URL to your deployed site and add both `http://localhost:5173/guestbook` and `https://pushkarchaudhary.com.np/guestbook` to the allowed redirect URLs. Add any Vercel Preview URL patterns you use as well.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` from the Supabase project settings. Add the same two public settings to Vercel for the Production and Preview environments, then redeploy.

5. Run [`supabase/migrations/20261228000000_visits.sql`](supabase/migrations/20261228000000_visits.sql) in the SQL Editor to turn on the visitor numbers in the footer and on Activity. It stores a random id, the country and a view count per day, for 60 days. Umami still collects its own analytics, but reading them back needs a paid plan.

Row-level security makes messages publicly readable and only allows an authenticated user to post under their own account. A database trigger limits each account to five posts per hour. The browser only uses Supabase's public anon key; never expose a service-role key.

### Guestbook thank-you emails

Guestbook emails use Gmail SMTP through Nodemailer, the same approach used by AafnoKura:

1. Enable 2-step verification on the Gmail account.
2. Create a Gmail app password.
3. Set `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and optionally `GMAIL_FROM_NAME` in Vercel or `.env`.
4. Redeploy the project.

## Project data

Edit `src/data/projects.js` to update case studies, links, screenshots, and technologies. Put new screenshots in `src/assets/projects` as PNG and run `npm run images` to create the WebP files the site uses.

Search setup and content ideas are in [`docs/search.md`](docs/search.md).

## Deployment

Vercel serves the prerendered pages from `dist/` and routes the API functions in `api/`. Add the repository to Vercel, configure the required environment variables, and deploy.

## Contact

- Email: pushkarchaudhary256@gmail.com
- GitHub: https://github.com/Pushkar-Chaudhary
- LinkedIn: https://www.linkedin.com/in/pushkarchau/
- X: https://x.com/pushkar_chau07
