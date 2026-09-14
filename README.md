# The Grognard Codes (the-grognard-codes-dot-com)

A personal portfolio, repository index, and engineering blog exploring the intersection of classical software craftsmanship, tabletop RPG systems, and pragmatic AI coding.

Styled with a vintage **HeroQuest / tabletop RPG** aesthetic—carved stone, burnished gold, and aged parchment—matching the portrait medallion.

---

## Featured Repositories

- **[Realmwise](https://github.com/the-grognard-codes/realmwise)**: Local-first Flutter app for cataloging tabletop RPG books with SQLite, ISBN barcode scanning, OpenLibrary & RPGGeek enrichment, and conflict-aware cloud sync (Google Drive, OneDrive, Dropbox).
- **[FumBBL Rebuild](https://github.com/the-grognard-codes/fumbbl-rebuild-chatgpt)**: Modernization of the historic Blood Bowl client/server from Java 8 to Java 21, Jetty 12, and a modern HTML5 PixiJS browser client.
- **[The Grognards Agent Config](https://github.com/the-grognard-codes)**: Multi-model delegation and token-reduction routing rules for ChatGPT, Codex, and OpenCode (customized from [nsEytgXm/subagents_configs](https://github.com/nsEytgXm/subagents_configs)).
- **[The Grognard Codes dot com](https://github.com/the-grognard-codes/the-grognard-codes-dot-com)**: This site—engineered as a zero-dependency, ultra-lightweight static site deployed on GCP.

---

## Local Development

No package builds or heavy dependencies required. Simply open `index.html` in any modern browser, or run a local web server:

```powershell
# Using Python
python -m http.server 8000

# Or using Node
npx serve .
```

Then navigate to `http://localhost:8000`.

---

## Hosting on Google Cloud Platform (GCP)

This site is optimized for **$0.00/month hosting** on Google Cloud Platform with automated Let's Encrypt / Google Trust Services TLS certificates and custom domain mapping (`thegrognardcodes.com`).

See the complete deployment guide:
📖 **[GCP_HOSTING_GUIDE.md](GCP_HOSTING_GUIDE.md)**

Quick deploy with Firebase Hosting:
```powershell
firebase login
firebase deploy --only hosting
```
