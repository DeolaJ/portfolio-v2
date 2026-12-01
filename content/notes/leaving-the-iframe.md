---
# Contentful "notes" fields
title: "Leaving the Iframe: Rebuilding How a Product Lives on Someone Else's Website"
subtitle: 'Why we moved embedded journeys out of the iframe and into the host page, and what I broke along the way.'
slug: 'leaving-the-iframe'
tags:
  ['Web Components', 'Frontend Architecture', 'Developer Experience', 'Product Engineering', 'CSS']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 3
series: 'Building Journeys'
readingTimeMinutes: 6
summary: "Why we moved embedded journeys from an iframe to a web component with shadow DOM, and what that fixed: first-party cookies, resizing, inherited brand styles and host page tools that can finally see the content. You'll also see what it broke (custom CSS on :root, Content Security Policy, a slow first render), why data injection should be keyed by stable IDs, and why you should measure your measurement during a migration."
metaDescription: 'Iframe vs web component embeds: why we moved embedded journeys into the host page with shadow DOM, what it fixed, and what broke during the migration.'
primaryKeyword: 'iframe vs web component'
keywords:
  [
    'iframe vs web component',
    'embed widget without iframe',
    'iframe third-party cookies blocked',
    'iframe auto resize height',
    'shadow dom custom css',
    'root vs host shadow dom',
    'web component content security policy',
    'migrate iframe to web component',
    'prefill embedded form data',
    'embed sdk for third-party websites',
    'google fonts gdpr germany',
    'track embed type in rum',
  ]
socialHashtags: ['webcomponents', 'frontend', 'productengineering', 'embedding']
audience: "Frontend engineers who ship widgets, forms or flows that run on other people's websites."
context: "Draws on a year of owning how epilot journeys (the no-code flows energy suppliers build for tariff sign-ups, quote requests and similar) are embedded on customer websites, including the public Journey SDK published on npm as @epilot/journey-embed-sdk. It matters because embedded journeys are where website visitors convert, so tracking, styling and prefill have to work on pages epilot doesn't control. The candid part (regressions, a tracking bug that flattered the numbers) is the hook for social copy."
canonicalUrl: 'https://deolaj.com/notes/leaving-the-iframe'
crossPost:
  - platform: 'dev.to'
    why: 'Hands-on frontend content with code: shadow DOM, :root vs :host, CSP and third-party cookies.'
  - platform: 'Hashnode'
    why: 'Strong web component and frontend architecture readership.'
  - platform: 'LinkedIn Article'
    why: 'The measure-your-measurement lesson travels well beyond frontend engineers.'
relatedNotes: ['never-key-on-a-label', 'one-journey-every-door', 'rules-without-regret']
reviewChecklist:
  - 'Confirm the numbers are current and fine to share publicly: 26 customer organizations on the new embedding, and the first-render regression (under a second to about 3.9 seconds).'
  - "Get permission for the three quotes (a support colleague, the utility's agency, a customer ticket) or paraphrase them, and make sure none of them identifies the customer or the agency."
  - "Check that the simplified code snippets, which are illustrations and not the exact @epilot/journey-embed-sdk API, don't contradict the public docs."
  - 'Get epilot comms sign-off on the candid parts: the regressions, flat support ticket volume during the migration, and the tracking bug.'
  - "Treat the fourth quote, from 'one engineer' (We just can't control the host app from the iframe), like the other three: get permission or paraphrase."
---

Every product that runs on someone else's website learns the same lesson eventually: you're a guest. You don't own the fonts, the cookies, the scroll bar or the analytics. For most of this year I owned how epilot journeys get embedded on customer websites, and this post is about moving from a box inside the page to something that actually feels like part of it. I'll cover why the iframe stopped being enough, what we built instead, what I broke along the way, and the lesson I keep coming back to.

## First, what's a journey?

At epilot, a **journey** is a guided, multi-step flow that energy suppliers build in our no-code Journey Builder: a tariff calculator that ends in a signed contract, a request for a heat pump quote, a move-in form. Journeys live on the supplier's own website. Which means they live on a page we didn't build and can't control.

For years, every embedded journey ran in an **iframe**.

## Why the iframe made sense

An iframe is a page inside a page. It's the safest way to put your product on a stranger's website: our styles can't break their layout, theirs can't break ours, and scripts on either side mostly leave each other alone. It's also quick to ship.

It was simple. It was safe. And that's where the problem started.

## Where the box started to hurt

So why leave something that safe? Because isolation cuts both ways. The same wall that protected the journey also cut it off from everything around it. Over time the complaints settled into a familiar list:

- **Tracking.** Analytics cookies set inside an iframe count as third-party cookies, and most browsers now block them. As a colleague in support put it: “since the journey is run in an iframe the cookie will be treated as '3rd party cookie' which is by now disabled by most of the browsers.” For a marketing team, that's a blind spot exactly where someone converts.
- **Height and scrolling.** The most common iframe complaint by far. Frames that didn't resize, double scroll bars, pop-ups cut off at the edge of the box.
- **Brand.** Journeys couldn't inherit the site's fonts and colors, so they always looked a little like a visitor.
- **Host page tools.** Accessibility overlays and conversion tools on the customer's page couldn't reach anything inside the frame.
- **Installation.** The old embed script was fiddly to install and broke when customers adapted it, which meant support cases and late go-lives.

Or, as one engineer summed it up: “We just can't control the host app from the iframe.”

Isolation isn't the point. Fitting in is.

## The quiet failure: data injection

One problem never showed up as a complaint, because it never showed up at all.

**Data injection** lets the host page pass data into a journey so customers aren't asked for the same thing twice. If someone already entered their address in the site's checkout, the journey should start with it filled in. The catch: injected data was keyed by step position and block name.

Picture a marketer who renames the “Adresse” block to “Lieferadresse” on a Friday afternoon. Nothing errors. Nothing warns. On Monday the prefill has simply stopped, and the first sign is a customer typing an address they already gave you.

Here's roughly what the old shape looked like:

```typescript
// Before (simplified): keyed by step position and block name
dataInjectionOptions: {
  initialStepIndex: 2,
  initialState: [
    {},
    { "Persönliche Informationen": { firstName: "Ada" } },
    { "Adresse": { city: "Berlin", zipCode: "10115" } }
  ]
}
```

The fix was to key injection by **stable block IDs**, which don't change when a block is renamed or moved. Nobody wants to hand-type IDs, so a data injection builder in Journey Builder generates the payload for you, with smart pre-fill on top. Simplified again:

```typescript
// After (simplified): keyed by stable block IDs, generated for you
dataInjectionOptions: {
  blocks: {
    "7f3a2c1e": { firstName: "Ada" },
    "b91d04e6": { city: "Berlin", zipCode: "10115" }
  }
}
```

Same data. Only one version survives a rename.

## What we built instead

The heart of the new approach is a **web component**: a custom HTML element that renders the journey directly into the host page, with its internals wrapped in a **shadow DOM** (Document Object Model), a scoped subtree whose styles don't leak in or out. You keep most of the iframe's isolation without the box. Cookies are first-party again, tools on the page can see the content, and inherited styles like fonts and colors flow in from the site.

Around that, most of the work was about making the right thing the easy thing:

- **One Journey SDK** (software development kit), published on npm as `@epilot/journey-embed-sdk`, installable from a CDN (content delivery network), as an async script, or as a package.
- **A rebuilt iframe embed**, because some sites genuinely want full isolation, and that should still be a good option.
- **An Embed configurator** in Journey Builder, so you pick options and copy a snippet instead of editing one by hand.
- **Full screen, style and portal injection**, plus keeping the host page's tracking parameters and page title intact.
- **Docs with an interactive Storybook**, so developers can try options before writing any code.

In June, the SDK became the default embed method.

### The :root surprise

One gotcha deserves its own section. Many customers write custom CSS for their journeys, and a lot of it targets `:root`, because inside an iframe the journey _is_ the document. Inside a shadow root there's no document root to match, so those rules quietly did nothing. The fix was to expand `:root` to `:host` when injecting custom CSS into the shadow root. Roughly:

```css
/* Written for the iframe (simplified) */
:root {
  --brand-color: #00563f;
  font-family: 'Brand Sans', sans-serif;
}

/* What ends up inside the shadow root (simplified) */
:root,
:host {
  --brand-color: #00563f;
  font-family: 'Brand Sans', sans-serif;
}
```

Small change. Very visible when it's missing.

## What I broke along the way

I'd love to tell you the switch was seamless. It wasn't.

- One customer's first render went from under a second to about 3.9 seconds until we fixed it.
- The embed stylesheet pulled in Google Fonts, which is a data protection concern in Germany. Fixed.
- Custom CSS broke under shadow DOM until the `:host` rewrite above landed.
- Some customers switched to web components without updating their **Content Security Policy** (CSP), the header that tells the browser which scripts and styles a page may load. The browser did exactly what it was told.

Support ticket volume didn't drop during the migration, either. In hindsight that's not surprising: a migration _creates_ questions before it removes them.

## Measure your measurement

To follow the migration, we tagged every session with its embed type in Datadog RUM (real user monitoring): `iframe`, `sdk-iframe`, `web-component`, `sdk-web-component` and `standalone`.

Then our own tracking had a bug that hid iframe sessions for a few weeks. For a while, the numbers looked better than reality. Nothing about the chart looked wrong. It looked like progress.

That's the lesson I'd underline twice. When a metric moves exactly the way you hoped, check that whatever draws the chart still sees everything it should. **Measure your measurement.**

## What changed for customers

Today, 26 customer organizations use the new embedding. A large regional utility moved every one of its embeds to web components and went live in April. Its agency confirmed:

> “Tracking is working (we tested electricity and gas, as well as heating and PV…)”

(PV is photovoltaics, so solar.) Another customer compared both options in a support ticket and summed it up better than I could:

> “Web component: full screen and the journey work … Iframe: problems with scrolling and display.”

The same embedding now also runs journeys inside our own product's sidebar. There's no better test of an embed than being your own customer.

## Wrapping up

Leaving the iframe wasn't really a frontend project. It was about being a better guest: fitting in with the host's fonts, letting their tools see you, and not falling apart when they rename the furniture. The new embed made that possible. The regressions, the CSP surprises and the tracking bug taught me that every boundary you remove hands you a new responsibility, including the responsibility to double-check your own numbers.

_What's the sneakiest thing that broke when your product had to live on someone else's page?_
