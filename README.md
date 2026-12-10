# µLearn CHN

Campus chapter website for College of Engineering Chengannur.

## Develop locally

Use Node.js 20.19+ or 22.12+ (the Vite requirement). From the repository root:

```sh
npm ci
npm run dev
npm run lint
npm run build
```

To clone the repository, use `https://github.com/midhunmanesh01-code/mulearn-wi.git`.

## Maintain the site

- Chapter links, event records, photo paths, and the published ExeCom snapshot are in `src/config/chn.ts`. The UI is in `src/App.tsx` and `src/styles/globals.css`.
- The hero poster stack and ExeCom badge layout use chapter-owned art and portraits, optimized locally in `public/chn-media/`. Source URLs are recorded in `chn-media-sources.json`. No Pinterest assets are bundled.
- The Events section sorts within academic years (July through June) and shows a swipeable poster spotlight. The same year's events are also available in the expandable archive. Intro to IoT Essentials shows only the month: the poster says July 23, while the source record says July 30. Confirm the day with the chapter before displaying it again.
- Confirm the current ExeCom term and roster before switching the published list to live contact information. Keep the snapshot wording on undated historical lists. Verify any date-sensitive counts and rank before refreshing the figures banner.
- Use short gallery captions based on the chapter's confirmed event names and dates. Avoid inferring a date from an upload timestamp.

[MIT License](LICENSE).
