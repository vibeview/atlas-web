# Atlas on the web

A demo travel site used to show web app testing. **It has deliberate bugs.**

Atlas on the web is the browser sibling of [Atlas](https://github.com/vibeview/atlas), the sample travel app for phones
and TVs. Find a place, open it, pick dates, add it to a trip, sign in and check out. It is the site
[VibeView](https://vibeview.io) uses to demonstrate web testing: tests written in plain words, exploratory runs that hunt
for bugs, and running those tests in CI.

Live at <https://vibeview.github.io/atlas-web/>.

Nothing here is real. There is no server: destinations ship with the page, and accounts, trips and bookings live in your
browser's local storage. Payments run in test mode and never reach a payment provider. The site asks search engines not
to index it.

## Deliberate bugs

A handful of realistic bugs were planted on purpose, the kind a person clicking around would report. They are not listed
here; finding them is the point. Please don't open issues or pull requests that fix them.

## Test data

Everything below is public demo data, published on purpose.

### Demo account

| Email             | Password          |
| ----------------- | ----------------- |
| `demo@atlas.test` | `Atlas-Demo-2026` |

The demo account has two-step verification turned on. After the password, the site asks for a 6-digit authenticator
code (TOTP, RFC 6238: SHA-1, 6 digits, 30-second period) from this base32 secret:

```
MF2GYYLTFV3WKYRNMRSW23ZNGJTGCIJB
```

Add it to any authenticator app, or generate a code on the command line:

```sh
oathtool --totp -b MF2GYYLTFV3WKYRNMRSW23ZNGJTGCIJB
```

Accounts you create with the sign-up form go straight in, without the code step.

### Test cards

Checkout is clearly marked **TEST MODE**.

| Card number           | Result                        |
| --------------------- | ----------------------------- |
| `4242 4242 4242 4242` | Payment succeeds              |
| `4000 0000 0000 0002` | Declined, with an error shown |

Use any future expiry date (MM/YY), any 3-digit CVC and any name. Other card numbers are refused.

## Testing hooks

Every interactive element has a stable `data-testid` and an accessible name. Routes use the URL hash, so deep links such
as `#/destinations/kyoto` work on static hosting.

| Page              | Path                         |
| ----------------- | ---------------------------- |
| Home              | `#/`                         |
| Destinations      | `#/destinations`             |
| Search            | `#/search?q=hiking`          |
| Destination       | `#/destinations/<slug>`      |
| Trip              | `#/trip`                     |
| Sign in / sign up | `#/sign-in`, `#/sign-up`     |
| Checkout          | `#/checkout` (signed in)     |
| My bookings       | `#/bookings` (signed in)     |

To start from a clean state, clear the site's local storage.

## Run locally

Requires Node.js 20.19 or later.

```sh
npm ci
npm run dev       # http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve dist/
```

Pushes to `main` build and deploy to GitHub Pages through `.github/workflows/pages.yml`.

## Credits

Destination names and descriptions come from the Atlas sample app. Pictures are drawn in SVG.

## License

[MIT](LICENSE)

## Photos

Destination photos are from [Unsplash](https://unsplash.com) under the [Unsplash License](https://unsplash.com/license),
credited in [CREDITS.md](CREDITS.md). They are not covered by the code licence.
