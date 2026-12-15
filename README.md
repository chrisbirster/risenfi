# Rise N FI

**Build income. Buy back time.** An independent publication for people trying their first side project while they still have a job. Start with one bill, test an offer and count every hour it takes. Make the calendar part of the story.

## Run locally

Use Node 22 or newer and npm. There are no package dependencies, network requests at build time, database, account system or paid services.

```sh
npm run dev
npm test
SITE_URL=https://your-public-host.example npm run build
```

The development server listens on [localhost:4173](http://127.0.0.1:4173) and rebuilds on edits to `src` and `public`. Refresh after editing. Set `PORT` to change the port. The test command builds a clean static site before running Node's tests. Run the production build **after** testing.

## Publish a story

1. Add an entry to `src/articles.json`, `src/podcast.json` or `src/videos.json` using a neighbor as the template. Slugs are unique across all three. Plain text gets escaped on output.
2. Add a 3:2 WebP to `public/art/<slug>.webp`. Add an MP3 or H.264/AAC MP4 to `public/media` under the same slug. Media needs a transcript, running time and a matching English WebVTT for video. Set an episode number for podcasts.
3. Put the slug first in the issue order in `src/catalog.mjs`. The first podcast powers the homepage player. Review the related stories in `src/pages.mjs`. Run the tests.
4. Add an experiment tied to the story in `src/experiments.mjs`. The homepage rotates on Monday using the reader's local date, anchored on December 14, 2026. The eight launch prompts repeat after eight weeks. Replace or extend them as the archive grows.

The editorial pages, search index, feed enclosures, metadata, robots file and sitemap are generated at build time. The two calculators run locally. Only bookmarks and guide progress use local storage. No tracking scripts or audience counters are included.

## Hosting and launch

- Publish the contents of `dist/` at the site root with directory indexes and HTTP byte-range support. The repo includes a static Vercel configuration replacing the previous Next.js starter. Check the connected project's build overrides and legacy v0 synchronization before promoting the rewrite.
- Set `SITE_URL` to the final HTTPS origin for canonical links, social cards, RSS and sitemap. Otherwise the builder uses the Vercel deployment URL when present, then localhost. Both feeds need a public origin for outside readers. All stories are in `/feed.xml` and podcast audio in `/podcast.xml`. Directory submission, podcast cover art and email campaigns are separate launch tasks.
- Subscribe offers RSS by default. Set `NEWSLETTER_URL` to a hosted email signup page to enable the optional link. No addresses are collected here. Review disclosures if signing readers up or adding affiliates.
- Test the homepage filters, the player, keyboard search, mobile menu, saved list, reload of the starter checklist, video captions and both calculator examples. Check the four-day example for 12 sessions and 14 hours back. The order example should show $8 per hour before tax.
- The original repo contained demo copy and placeholder posts. The archive landing paths survive. Individual demo article URLs do not carry over. Review any inbound links before switching production.

## Pilot production

The launch edition contains five original articles, three short audio pilots and two animated explainers. Examples are hypothetical. The publication discloses AI assistance. Replace pilot voices with a host recording or confirm commercial usage terms before monetization. Speech was synthesized offline using [sanoTTS Heart](https://github.com/Ampixa/sanoTTS/tree/2357bfd08370cd13f52c7de24a8784094d548e1f/web/voices/heart). No model files ship here. Art is original AI-generated collage and the scores are original synthesized music. DM Sans and Fraunces are locally hosted with their OFL licenses.

## The next four issues

| Issue | Hook | Reporting assignment |
|---|---|---|
| First money | Can a cake menu sell for $75? | Ask three bakeries how they take orders. Get permission before quoting anyone. Report rejections too. |
| Real hourly rate | Where did Saturday go? | Follow one order from the first email to delivery. Compare time logs with the original quote. |
| Repeat customers | What happens to 200 candle holders after a wedding? | Talk to event rental operators about cleanup. Price the materials and travel. |
| Time back | Would you trade 12 evenings for four Fridays? | Walk through the calculator with a willing reader and anonymize their numbers. |

Each week, start with a real question, publish the full math, record the story in the host’s voice and cut one visual explanation. Keep illustrative exercises separate from reported outcomes.
