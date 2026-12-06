# Article template

Copy this skeleton to `src/content/articles/<slug>.mdx`. Delete this intro note. The skeleton fails the quality gate until every placeholder is gone. Read [brand-voice.md](brand-voice.md) before you write a sentence, including its Schwartz persuasion and search-engine sections. File shape: [style-guide.md](style-guide.md).

```md
---
title: "REPLACE_ME with the search phrase first, 80 characters or fewer"
description: "REPLACE_ME: answer the headline question in 110 to 160 characters."
slug: replace-me
pillar: ai-basics
tags:
  - beginners
publishDate: YYYY-MM-DD
updatedDate: YYYY-MM-DD
author: Intelligentia Antiqua Research Desk
readingLevel: beginner
featuredImage: "/images/articles/replace-me.svg"
featuredImageAlt: "REPLACE_ME with a sentence that describes the picture for someone who cannot see it."
featuredImageWidth: 800
featuredImageHeight: 450
keyTakeaways:
  - "REPLACE_ME"
  - "REPLACE_ME"
  - "REPLACE_ME"
sources:
  - title: "REPLACE_ME"
    url: "https://example.com/replace-me"
    publisher: "REPLACE_ME"
    accessed: "YYYY-MM-DD"
  - title: "REPLACE_ME"
    url: "https://example.com/replace-me-2"
    publisher: "REPLACE_ME"
    accessed: "YYYY-MM-DD"
  - title: "REPLACE_ME"
    url: "https://example.com/replace-me-3"
    publisher: "REPLACE_ME"
    accessed: "YYYY-MM-DD"
faq:
  - question: "REPLACE_ME with a real People-also-ask question"
    answer: "Only restate a fact already cited in the body."
  - question: "REPLACE_ME"
    answer: "REPLACE_ME"
  - question: "REPLACE_ME"
    answer: "REPLACE_ME"
draft: true
---

You are in a specific moment. Name it in one or two lines, in the reader's own words and at her awareness level.

Then answer the main search question directly. The answer sits inside the first 40 to 60 words. Link the first source here.

Say what this guide will show, and the mechanism that makes it work. Keep the whole introduction to 150 words or fewer.

## What is the problem, in the reader's words?

Answer that question in this first sentence, with a source link in the section.

A one-line punch is fine.

Put an inline link in this section: [source](https://example.com/replace-me).

## What does guessing cost?

Answer in the first sentence. Use a fact from a standards body, a regulator, or a scientific review. Do not invent a person or a loss amount.

Link it: [source](https://example.com/replace-me-2).

No countdown. No scarcity. If a scammer pressures people, describe that pressure and cite it. Do not add your own.

## What should the reader do?

Answer in the first sentence. Then give the steps, and say why each one works. Link at least three other IA guides somewhere in the body, such as <a href="/articles/what-is-ai/">what Super Intelligence (AI) is</a>, with anchor text that says where the link goes.

Add at least two diagrams. Original SVG, with alt text, width, and height. The layout lazy-loads figures that use the Figure component.

<Figure
  src="/diagrams/replace-me.svg"
  width={520}
  height={280}
  alt="REPLACE_ME with a sentence a person can understand without the picture."
  caption="One line on what the picture adds."
/>

Link the third source: [source](https://example.com/replace-me-3).

## What should you read next?

One action, named in the first sentence. The next page on the start-here path.

<p class="next-step"><a href="/start-here/">Next: start here</a></p>

## A note on advice

This page is general education, not professional advice. It is not legal, medical, or financial advice. Read the [full disclaimer](/disclaimer/).
```

Pillar values: `ai-basics`, `using-assistants`, `privacy-and-data`, `scams-and-deepfakes`, `work-and-money`, `safety-debates`.

`readingLevel` is `beginner` or `intermediate`.

Guides published on or after 2026-12-07 must have at least 3 `faq` entries, at least 3 links to other IA guides, a title of 80 characters or fewer, a description of at least 110 characters, and an introduction of 150 words or fewer. The quality gate checks these.

Optional frontmatter:

```yaml
reviewedBy: "A real person's name, only if that person actually reviewed the file"
howTo:
  name: "REPLACE_ME"
  description: "REPLACE_ME"
  steps:
    - name: "REPLACE_ME"
      text: "Must match the steps a reader can see."
```

Do not put a banned hype phrase in the file, even to say you are avoiding it. The gate matches the word itself. The list is in [quality-gate.md](quality-gate.md).

There are no affiliate links today. The mailing-list block is placed by the layout, so do not add a form. Book links wait for the book slot described in [brand-voice.md](brand-voice.md). The Family AI Safety Kit is disclosed on its own page. Do not add a checkout button to a guide. A calm mention uses the kit callout, says the guide is the free method, and says the cards are a convenience.
