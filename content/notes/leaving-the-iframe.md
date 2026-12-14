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

If you want to find out how tall your form really is, put it halfway down a page someone else built. Open it on your phone, choose an option that reveals three more questions, then try scrolling to the Continue button. Which page just moved?

I worked on the SDK energy suppliers use to embed epilot Journeys on their websites. In our own preview a Journey gets all the space it needs. On a supplier's site it might sit under a sticky header, inside a narrow column, or behind a button that opens an overlay. Even a perfectly ordinary address form can feel quite different in those places.

## Why I wanted to keep the iframe

An iframe gives the form its own document. If the host site's stylesheet changes every button on the page, there's a good chance I want that boundary! For an existing installation, there's also value in being able to upgrade the embed without asking the agency that built the website to redesign anything.

The awkward part is that the host page and the form now have to agree on height and scrolling. When a validation message makes a step taller, or an overlay opens near the bottom, people experience the result as one website. Nobody filling in a meter reading is thinking about which team owns the second scrollbar.

## A second way to render the same Journey

We added a web component that can live in the host page. A shadow root gives us a place to scope the Journey's internal styles. The form can take part in the surrounding page layout, and we can deliberately expose the styling choices customers need. A shadow root is a styling boundary. I still treat the scripts on that page as part of the environment I'm choosing to run in.

One decision I'm happy with is that the person integrating the Journey gets the same SDK for either renderer. Here's the shape of an inline embed, using example values.

```js
$epilot.embed('YOUR_JOURNEY_ID').asWebComponent().mode('inline').append('#journey');
```

Switching to the iframe version changes the renderer call to `asIframe()`. The destination and the Journey ID still mean the same thing. It also gives the person integrating it a manageable experiment. They can try both on _their_ page before deciding. [The SDK guide includes both versions](https://docs.epilot.io/docs/journeys/sdk/).

My favourite check for this kind of work is wonderfully low tech. Build a host page, give it an opinionated button style and enough content to scroll, then complete the form on a small screen. A component demo can tell me that the button works. That page tells me whether I can actually reach it.
