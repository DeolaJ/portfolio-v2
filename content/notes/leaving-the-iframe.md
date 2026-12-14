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

One of the awkward parts of embedding our forms was scrolling. Open a Journey on a supplier's website, choose an option that reveals three more questions and try to reach Continue on your phone. Sometimes you scroll the form. Sometimes you scroll the page around it. It's one task for the customer and two separate documents for the engineer trying to fix it.

I worked on the SDK energy suppliers use to embed epilot Journeys on their websites. In our own preview a Journey gets all the space it needs. On a supplier's site it might sit under a sticky header, inside a narrow column, or behind a button that opens an overlay. Even a perfectly ordinary address form can feel quite different in those places.

## Why we kept the iframe

An iframe gives the form its own document. If the host site's stylesheet changes every button on the page, there's a good chance I want that boundary! For an existing installation, there's also value in being able to upgrade the embed without asking the agency that built the website to redesign anything.

The awkward part is that the host page and the form now have to agree on height and scrolling. When a validation message makes a step taller, or an overlay opens near the bottom, people experience the result as one website. Nobody filling in a meter reading is thinking about which team owns the second scrollbar.

It helped me to separate the things different people were asking for. The agency integrating the form wanted an installation they could explain and repeat. The supplier's web team wanted the experience of moving from its tariff page into the form to feel continuous. The person actually using the site just wanted the next question to stay in view. Giving all three of them a larger iframe wouldn't necessarily help any of them.

Consider a popup near the bottom of a step. Within its own document, the form knows exactly how much room it has. It doesn't automatically know that the parent page has a sticky header, or that the phone keyboard just took up half the screen. A taller iframe might fix a particular screenshot while leaving an awful lot of empty space on every shorter step. This was the sort of thing I wanted to try on a real host site before committing to another workaround.

## A second way to render the same Journey

We added a web component that can live in the host page. A shadow root gives us a place to scope the Journey's internal styles. The form can take part in the surrounding page layout, and we can deliberately expose the styling choices customers need. A shadow root is a styling boundary. I still treat the scripts on that page as part of the environment I'm choosing to run in.

I wanted an agency to be able to try the new embed without learning another API. We kept one SDK for both renderers. This is how you put a Journey inline on a page you own. Replace the example ID and point the last call at the element where the form should appear.

```js
$epilot.embed('YOUR_JOURNEY_ID').asWebComponent().mode('inline').append('#journey');
```

Switching to the iframe version changes the renderer call to `asIframe()`. The destination and the Journey ID still mean the same thing. It also gives the person integrating it a manageable experiment. They can try both on _their_ page before deciding. [The SDK guide includes both versions](https://docs.epilot.io/docs/journeys/sdk/).

## The CSS that stopped applying

One of the less obvious differences surfaced in CSS people had already written. In an iframe, a Journey has a document of its own. An agency can put its colour variables on `:root`, reference them in different blocks and reasonably expect the whole Journey to pick them up. Move that stylesheet into a shadow tree and its document-root selector no longer describes the element the agency was trying to style.

We changed how we applied those styles inside the shadow root. A rule written for the document root also needed to match the element hosting the Journey. Here's a small version of the change.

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

The reason this one stuck with me is that the stylesheet was fine. We'd changed where it ran. Every Journey using our default design could look right and I'd still have broken the colours on a customer's sign-up page. That's why I include a design someone else has already styled when I try a change to the renderer.

Prefilling is a separate promise. An agency may open the form from a tariff page with a product or an address already selected. Asking them to change the renderer, the site layout and their data mapping in one go would make a failed test difficult to interpret. We kept the embed options familiar across renderers. For the field names, IDs and payloads involved, see [the companion note on prefilling forms](/notes/never-key-on-a-label).

## Giving the person installing it fewer decisions

Building a renderer was only part of this project. Someone had to put it on a website they'd probably already shipped. We published the embed SDK as a package and made it usable from a script on a page. In Journey Builder the configurator could produce a snippet for the options the author chose. That mattered because the person who knows which Journey to embed isn't always the person who can deploy a change to the website.

Picture the handover from the supplier to its agency. “Put this Journey inline below the tariff table” gives the agency a destination, a mode and a starting snippet. They can try it on a page with the real header and footer before it goes live. If the customer later wants the same Journey full screen from a button, it's clearer which part of that decision belongs to the site and which belongs to the form.

There is a trade-off in handing out snippets. A snippet can sit on a website for years after the person who installed it has moved on. For me that's an argument for supporting the existing iframe through the same SDK, and for making the new behaviour something a site owner can try deliberately. A package upgrade shouldn't quietly turn a page inside an iframe into part of the host page.

## Testing the embed on a host page

I'd use the same published Journey, the same surrounding page and the same initial values. First I'd complete it in each renderer with the site's usual navigation and branding in place. Then I'd try revealing a conditional section, opening a dialog, pressing Escape and moving focus back into the page. I'd also let a validation message wrap on a phone. Those interactions change the amount of space the Journey needs while someone is using it.

Finally I'd make sure a visit from each renderer shows up in the measurement we're using to follow adoption. We had a period when tracking missed iframe visits. Looking only at percentages made the web component appear to be gaining ground. Running one known visit through each path is a much better check on that chart than finding a plausible story for why one line is going up.

For a first test, give the host page an opinionated button style, a sticky header and enough copy to scroll. Open it on your phone. It's a small amount of setup, and you'll see quite quickly whether the customer can reach Continue. I wish more of my early component previews had looked like that page.
