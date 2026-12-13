# Jesus Glory Centre Ministries — Church Website

A responsive, multi-page React website with React Router, interactive pages, searchable sermon library, event pages, photo lightbox, giving information and a validated contact form.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing the website

All page copy, images, links, schedules, sermons, events and gallery items live in:

```text
src/data/siteData.js
```

Update the clearly marked placeholders there with confirmed church information:

- official history and remaining leader names (Bishop Geoffrey Gachie is confirmed)
- service days and times
- event dates, times and venues
- phone, email and WhatsApp details
- M-Pesa paybill / till / account numbers
- official sermon videos and audio

Do not publish any placeholder payment details as real instructions.

## Pages

`/`, `/about`, `/ministries`, `/ministries/:slug`, `/services`, `/sermons`, `/sermons/:id`, `/events`, `/events/:slug`, `/gallery`, `/giving`, `/contact`

A catch-all 404 page handles unknown URLs.

## Notes

- The official YouTube channel is `https://www.youtube.com/@JesusGloryCentreMinistries` (`youtubeChannel` in `src/data/siteData.js`). It is linked in the footer, on Home and on the Sermons page.
- Live services are configured in `youtubeLive` (`src/data/siteData.js`). The `LiveStream` component embeds whatever is live on the official channel and appears on the Home and Sermons pages, with “Watch Live” links in the header, footer, mobile menu and Services page. To pin one specific video instead, paste its YouTube ID into `youtubeLive.pinnedVideoId`.
- Sermons are official church messages embedded from that channel (`sermons` in `src/data/siteData.js`), grouped into Faith, Discipleship, Prayer and Hope. Add or refresh messages by copying an entry and updating the YouTube video ID, title and speaker.
- The contact form validates input and shows confirmation feedback. Connect the submit handler in `src/components/ContactForm.jsx` to your email or form service to deliver messages.
- Most photos are church-supplied local files in `public/images/`; the Pexels helper remains in `siteData.js` for reference.
- The church-supplied hero photo and logo are local files: `public/images/hero.jpg` and `public/images/church-logo.png`. A matching favicon is at `public/favicon.png`.
- Youth Ministry photos are local files at `public/images/youth-1.jpg` … `youth-3.jpg`, edited in the `youthPhotos` array in `src/data/siteData.js`. They appear on the Youth Ministry page, the ministry listing and the main gallery.
- Sunday School Rally photos are local files at `public/images/children-1.jpg` … `children-5.jpg`, edited in the `childrenPhotos` array in `src/data/siteData.js`. They appear on the Children's Ministry page and in the gallery under “Children’s ministry”.
- Woman Arise & Build Conference photos are local files at `public/images/women-1.jpg` … `women-6.jpg`, edited in the `womenPhotos` array in `src/data/siteData.js`. They appear on the Women's Ministry page and in the gallery under “Women’s ministry”.
- Bishop Geoffrey Gachie's confirmed portrait is `public/images/bishop-geoffrey-gachie.jpg`, shown in the Church Leadership section of the About page via `about.leadership` in `src/data/siteData.js`.
- SPA rewrite rules are included for Netlify (`public/_redirects`) and Vercel (`vercel.json`) so direct URLs work after deployment.
