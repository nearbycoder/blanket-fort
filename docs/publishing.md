# Publishing

## The website

`.github/workflows/site.yml` tests, builds and publishes the site to GitHub Pages on every push to `main`.

1. In the repository, open **Settings > Pages** and set the source to **GitHub Actions**.
2. Enter `blanketfort.online` as the custom domain.
3. Where the domain was bought, add these records:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `nearbycoder.github.io` |

4. When GitHub has checked the domain, tick **Enforce HTTPS**. Keeping the fort offline needs HTTPS.

For a different domain, build with `FORT_DOMAIN=example.org npm run build:web`.

## The apps

Push a tag such as `v1.0.0`. `.github/workflows/app.yml` builds the Mac, Windows and Linux apps, puts them in a release and rebuilds the website so its download buttons appear. See [Signing](signing.md) first if you have certificates.
