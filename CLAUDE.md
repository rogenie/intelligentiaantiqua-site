# Intelligentia Antiqua site: notes for Claude sessions

Read `docs/brand-voice.md`, `docs/publishing.md`, and `docs/quality-gate.md` before writing a guide.

## Article queue (scheduled Mon/Wed/Fri runs read this first)

Guides can be merged ahead of time with a future `publishDate`. They stay hidden until that date in US Pacific time, and the deploy workflow rebuilds on Mon/Wed/Fri mornings so they go live on their own. Details: "The queue" in `docs/publishing.md`.

On a publish morning:

1. List `src/content/articles/` and note each `publishDate`. Everything there, queued or live, is a taken topic.
2. If a guide is already dated today, do NOT write another guide for today. Check that the latest "Deploy to GitHub Pages" run today succeeded and that `https://intelligentiaantiqua.com/articles/<slug>/` returns 200 (use WebFetch; container curl to the site is proxy-blocked). If the page is not live, start the deploy workflow (`gh api -X POST repos/rogenie/intelligentiaantiqua-site/actions/workflows/deploy.yml/dispatches -f ref=main`), wait for it, and check again. Report the title and live link.
3. Then, if fewer than 3 guides are queued after today, write ONE new guide for the next open Mon/Wed/Fri date (`publishDate` and `updatedDate` both that date), open one PR, and squash-merge when `quality` passes.
4. If no guide is dated today, write today's guide as usual and publish it now.

Never put two guides on the same date. A live guide must not link to a queued one.

## Content focus: famous predictions, cited (Dec 22, 2026, asked for by Creator Rogenie)

Famous people's SI (AI) predictions now lead the content plan. When choosing a queue topic:

- About one new guide in three covers a prediction: one person or one claim ("Will work really be optional?"), with the original quote, the date it was said, and what has happened since. The other two keep covering scams, privacy, and how-to topics.
- Trace every quote to the interview, post, paper, or a major outlet quoting it word for word. Viral prediction lists are leads, never sources. Judge the claim, not the person. No price or investment predictions.
- `famous-ai-predictions` is the scoreboard. When a deadline passes or someone moves a date, update that guide and its diagram, and bump `updatedDate`.
- Keep them short: aim for under 900 words.
