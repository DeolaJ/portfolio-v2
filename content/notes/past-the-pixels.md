---
# Contentful "notes" fields
title: 'Past the Pixels: How I Went From Frontend Engineer to Product Engineer'
subtitle: 'What changed when my job moved past the browser: the questions I ask, the scope I own and what "done" means.'
slug: 'past-the-pixels'
tags: ['Career', 'Product Engineering', 'Customer Empathy', 'Engineering Culture']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 16
series: 'How I Work'
readingTimeMinutes: 5
summary: 'A first-person account of moving from frontend engineering to product engineering: how the starting question shifted from how to build something to whether it should be built at all, how scope grew from the browser to whole features across services, and how done came to mean adoption and measured outcomes. It closes with practical advice for frontend engineers considering the same move.'
metaDescription: 'How I went from frontend engineer to product engineer: what changed in the questions I ask, the scope I own and what done means, plus advice for the move.'
primaryKeyword: 'frontend engineer to product engineer'
keywords:
  [
    'frontend engineer to product engineer',
    'what is a product engineer',
    'product engineer vs frontend engineer',
    'how to become a product engineer',
    'frontend developer career path',
    'product engineering mindset',
    'career growth for frontend developers',
    'senior product engineer',
    'writing rfcs as an engineer',
    'support tickets as product signals',
  ]
socialHashtags: ['productengineering', 'frontend', 'careergrowth', 'softwareengineering']
audience: 'Frontend engineers wondering what product engineering looks like in practice, and the leads who want to grow them into it.'
context: "Draws on the author's path at epilot, from small UI fixes and a React component library for journeys to owning features that span their own API, a micro-frontend and other teams' services. It shows how a product engineer at an energy XRM company thinks about problems, scope and outcomes, including support requests, sales demos and on-call, which makes it a good anchor for the How I Work series."
canonicalUrl: 'https://deolaj.com/notes/past-the-pixels'
crossPost:
  - platform: 'dev.to'
    why: 'The opening is about the dev.to bio, and its frontend readers are exactly who the advice is for.'
  - platform: 'LinkedIn Article'
    why: 'A career-shift story with concrete advice that engineering managers and peers share.'
relatedNotes: ['ship-the-whole-thing', 'a-utility-that-doesnt-exist', 'write-it-down-first']
reviewChecklist:
  - 'Fill in the square-bracket placeholders: how you got into frontend development, what your work looked like before epilot, and the podcast link (or delete that line).'
  - 'Check that May 2024 for your earliest epilot merge requests matches when you joined, and that the examples (two-row bullet points, nested lists in a renderer, a shared Chip component) are fine to mention.'
  - 'If you update your dev.to bio (still "Senior Frontend Engineer") before publishing, adjust the first paragraph.'
  - 'Confirm that naming Concorde, Validation Rules and the Journey SDK, and the figures "more than ten RFCs" and "more than a dozen services", is fine to share publicly.'
  - 'Fill in the placeholder in "Where I started": [Add: how I got into frontend development, and what my work looked like before epilot.]'
  - 'Fill in or delete the optional placeholder before the closing question: [Add, optional: "I talked about this on a podcast", with a link to the episode.]'
---

_For context: I'm a Senior Product Engineer at epilot, the energy XRM for energy suppliers, grid operators and solution providers in Germany and Austria._

My dev.to bio still says _Senior Frontend Engineer_. My actual title is **Senior Product Engineer**. I haven't updated the bio, which says something about how titles work: they trail the work. By the time the new one arrived, the job had already shifted under me. In this post, I want to describe what actually changed (the questions I ask, the scope I own and what "done" means) and share some advice for frontend engineers who are curious about making the same move.

## Where I started

[Add: how I got into frontend development, and what my work looked like before epilot.]

My first merge requests at epilot, in May 2024, were about as frontend as it gets. Letting a paragraph block show bullet points in two rows. Fixing nested lists in a renderer. Adding a shared Chip component. Small, visual, satisfying. I could see the result in the browser within minutes.

For a good while after that, most of my work lived in the browser. In 2024 I wrote an RFC on state management for the Journey Builder. I spent about a year working on **Concorde**, a React component library for journeys that replaced Material UI and brought dark mode, theming and animations with it. In 2025 I worked on Custom CSS for journeys, and on accessibility for the European Accessibility Act. I'm still proud of that work.

But the questions I asked back then were mostly frontend questions. How should this look? How should it behave? Is it accessible? Is it fast? Those are good questions. They just aren't all of them.

## The question changed first

Before any of the tech changed, the question I started with did.

As a frontend engineer, I usually started with _how do I build this?_ The design existed, the API mostly existed, and my job was to connect them well. As a product engineer, I start further back: _what problem is this solving, for whom, and how will we know it worked?_ Sometimes the honest answer is that we shouldn't build it at all. Or not yet.

That shift is a big part of why I've written more than ten RFCs. Writing things down forces you to state the problem before you fall in love with a solution. It also gives people in support, sales and product a place to tell you you're wrong while it's still cheap to be wrong.

## Scope stopped ending at the browser

Then the features got bigger than my comfort zone. A **Validation Rules** engine needed its own API and its own micro-frontend, so I took on both. When we rebuilt journey embedding with web components, the work didn't stop at the component: there was a **Journey SDK** to publish on npm and a lot of other people's websites to think about. Authentication for public journeys touched more than a dozen services, including backends owned by other teams. In-builder configuration checks had to share their logic with the API, so the builder and the backend wouldn't disagree about what "valid" means.

Very little of that was frontend work in the narrow sense. Learning backend wasn't the point. It's that the _feature_, not the tech stack, became the boundary of my job. If the feature needed a schema, an API, a migration and a UI, that was one piece of work, and it was mine.

Working in other teams' services also taught me a quieter skill: earning trust in code I don't own. If you've ever opened a merge request in someone else's backend, you know the feeling. You write a description longer than the diff, and you ask before you assume.

## What "done" means now

As a frontend engineer, "done" meant merged, deployed and matching the design. Today that's roughly the halfway point.

Done now means people are using it, and I know whether it helped. I treat support requests as **product signals**: when the same question shows up five times, I count one missing feature rather than five tickets. I try to measure outcomes honestly, including when the numbers are less flattering than I'd hoped. And I stay close to the people who sell and support what I build, which is how I ended up building a demo website that colleagues now use in sales demos. That one gets its own post.

Done also includes the unglamorous parts. I'm an on-call first responder now, and nothing teaches you the real shape of a system faster than being the first person to look when it misbehaves. It's humbling, in a useful way.

## AI made breadth cheaper, not judgment

I'd be leaving something out if I didn't mention AI. A lot of my engineering is AI-assisted now, and it has changed what's practical. Getting oriented in a service I've never seen, or tracing a bug across several repositories, is far cheaper than it used to be.

That matters for product engineering, because breadth gets cheaper. What doesn't get cheaper is knowing which problem is worth solving, or noticing when a confident answer is wrong. If anything, those skills matter more now.

## If you're a frontend engineer thinking about the shift

I don't think there's one path, but here's what I'd tell someone sitting where I used to sit.

**Follow your feature past the API call.** Next time your UI calls an endpoint, read the handler behind it. You'll be surprised how often a "frontend bug" is really a data-model question.

**Write before you build.** A one-page problem statement is a cheap way to practice product thinking. If you can't explain who it's for, you're not ready to estimate it.

**Read the support queue.** It's the most honest product research most of us have access to, and plenty of engineers never open it.

**Pick a number before you ship.** Decide what "worked" looks like up front, so you can't quietly redefine it afterward.

**Keep your frontend craft.** Don't treat it as something to grow out of. Caring about accessibility, design systems and the last ten percent of polish is a real advantage when you own the whole feature, because users only ever see the last layer.

**Ask for the messy feature.** The one that crosses services and teams. It's uncomfortable, and it's where you'll learn the most.

## The title changed once

Frontend engineering taught me to care about the person on the other side of the screen. Product engineering asked me to follow that person further: into the support request, the sales demo, the on-call alert, and the question of whether we should have built the thing at all. The title changed once. The questions keep changing, and I've made peace with that.

[Add, optional: "I talked about this on a podcast", with a link to the episode.]

_If you've made a similar move, what was the moment you realized your job had changed?_
