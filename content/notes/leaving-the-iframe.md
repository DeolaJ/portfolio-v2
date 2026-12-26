---
title: What I learned building an SDK for other people’s websites
subtitle: Why epilot’s Journey Embed SDK supports both an iframe and a web component.
slug: leaving-the-iframe
publishedAt: '2026-11-18'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Web Components
  - Frontend Architecture
  - Developer Experience
  - Product Engineering
  - CSS
imageLink: /notes/covers/leaving-the-iframe.webp
imageAlt: An open steel window frames a green courtyard.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Try filling in a form inside an iframe on your phone. What's scrolling, the form or the page?

I'm a Senior Product Engineer at epilot, and I worked on the SDK energy suppliers use to put our Journeys on their websites. In our own preview a Journey gets all the space it needs. On a supplier's site it might sit under a sticky header, in a narrow column or behind a button that opens an overlay.

## What the iframe gets right

An iframe gives the form its own document. If the host site's stylesheet changes every button on the page, I want that boundary! There's also value in upgrading an existing embed without asking the agency that built the website to redesign anything.

The awkward part is that the page and the form have to agree on height and scrolling. A popup near the bottom of a step doesn't know the parent page has a sticky header, or that the phone keyboard just took up half the screen. A taller iframe might fix one screenshot and leave empty space on every shorter step.

Nobody filling in a meter reading is thinking about who owns the second scrollbar.

## A second way to render the same Journey

We added a web component that lives in the host page. The form can take part in the layout around it, and a shadow root scopes the Journey's styles. It keeps styles apart, not scripts. Whatever runs on the host page can still reach the form.

I didn't want agencies to learn a second API, so we kept one SDK for both.

```js
$epilot.embed('YOUR_JOURNEY_ID').asWebComponent().mode('inline').append('#journey');
```

Swap in `asIframe()` and the rest stays the same, so people can try both on _their_ page before deciding. The [SDK guide](https://docs.epilot.io/docs/journeys/sdk/) has both.

## The CSS that stopped applying

This one stuck with me. In an iframe, an agency can put colour variables on `:root` and expect the whole Journey to pick them up. Move that stylesheet into a shadow tree and `:root` no longer points at the element they were trying to style.

So inside the shadow root, rules written for the document root now also match the element hosting the Journey.

```css
/* Written for the iframe (simplified) */
:root {
  --brand-color: #00563f;
}

/* What ends up inside the shadow root (simplified) */
:root,
:host {
  --brand-color: #00563f;
}
```

The stylesheet was fine. We'd changed where it ran. Our default design could look perfect and a customer's sign-up page could still lose its colours. Now I include an already styled design whenever I test a renderer change.

## The person installing it

The person who knows which Journey to embed often isn't the person who can deploy the website. So we published the SDK as a package, made it usable from a script tag and had the builder generate the snippet. “Put this Journey inline below the tariff table” now comes with something an agency can try, and it's clearer what belongs to the site and what belongs to the form.

Snippets also live for years, long after whoever installed them has moved on. For me that's a reason to keep supporting the iframe, and to make the new behaviour something a site owner chooses to try. A package upgrade shouldn't quietly turn an iframe embed into part of the host page.

## How I test it

Same Journey, same page, same starting values, once per renderer. Open a conditional section and a dialog, press Escape, check where focus goes and let an error message wrap on a phone. Give the page an opinionated button style and a sticky header too.

It's a small setup, and you find out quickly whether someone can reach Continue. I wish more of my early previews had looked like that page.

For the data side, I wrote about [prefilling forms](/notes/never-key-on-a-label) separately.
