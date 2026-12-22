# Signing the apps

The apps build without any of this. Without signing, Macs and Windows warn people before the first start, so set it up before you share the downloads widely. Each part switches itself on in `.github/workflows/app.yml` once its secrets exist. Add them under **Settings > Secrets and variables > Actions**.

## Mac

You need the [Apple Developer Program](https://developer.apple.com/programs/) (99 USD a year).

1. Create a **Developer ID Application** certificate. Export it from Keychain Access as a `.p12` with a password.
2. In App Store Connect, go to Users and Access > Integrations and make an API key with the Developer role. This is used to notarise the app.
3. Add these secrets:

| Secret | What goes in it |
| --- | --- |
| `MAC_CERTIFICATE` | the `.p12`, as base64: `base64 -i cert.p12 \| pbcopy` |
| `MAC_CERTIFICATE_PASSWORD` | the password for the `.p12` |
| `APPLE_API_KEY` | the whole text of the `.p8` file |
| `APPLE_API_KEY_ID` | the key's ID |
| `APPLE_API_ISSUER` | the issuer ID shown above the list of keys |

## Windows

Two ways:

- **[Azure Artifact Signing](https://learn.microsoft.com/en-us/azure/artifact-signing/quickstart).** People can sign up as individuals in the United States and Canada, and organisations in more countries. It is a paid plan. Make an account, a public trust identity and a certificate profile, then an app registration with the *Artifact Signing Certificate Profile Signer* role. Add the secrets `AZURE_TENANT_ID`, `AZURE_CLIENT_ID` and `AZURE_CLIENT_SECRET`, and the variables `AZURE_SIGNING_ENDPOINT`, `AZURE_SIGNING_ACCOUNT`, `AZURE_SIGNING_PROFILE` and `AZURE_SIGNING_PUBLISHER`.
- **[SignPath Foundation](https://signpath.org/)** signs open source projects free of charge. You apply once the project has a release, and each release is approved by hand. It would need its own step in the workflow.

A new certificate can still show a SmartScreen warning until enough people have downloaded the app.

## Linux

AppImage and `.deb` files have no equivalent of Apple's or Microsoft's checks. Every release comes with `SHA256SUMS.txt`, and with a signed record of the exact commit and workflow that built it (this works for all three systems):

```
gh attestation verify Blanket-Fort-linux.AppImage --repo nearbycoder/blanket-fort
```
