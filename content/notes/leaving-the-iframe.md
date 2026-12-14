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

It helped me to separate the things different people were asking for. The agency integrating the form wanted an installation they could explain and repeat. The supplier's web team wanted the experience of moving from its tariff page into the form to feel continuous. The person actually using the site just wanted the next question to stay in view. Giving all three of them a larger iframe wouldn't necessarily help any of them.

Consider a popup near the bottom of a step. Within its own document, the form knows exactly how much room it has. It doesn't automatically know that the parent page has a sticky header, or that the phone keyboard just took up half the screen. A taller iframe might fix a particular screenshot while leaving an awful lot of empty space on every shorter step. This was the sort of thing I wanted to try on a real host site before committing to another workaround.

## A second way to render the same Journey

We added a web component that can live in the host page. A shadow root gives us a place to scope the Journey's internal styles. The form can take part in the surrounding page layout, and we can deliberately expose the styling choices customers need. A shadow root is a styling boundary. I still treat the scripts on that page as part of the environment I'm choosing to run in.

One decision I'm happy with is that the person integrating the Journey gets the same SDK for either renderer. Here's the shape of an inline embed, using example values.

```js
$epilot.embed('YOUR_JOURNEY_ID').asWebComponent().mode('inline').append('#journey');
```

Switching to the iframe version changes the renderer call to `asIframe()`. The destination and the Journey ID still mean the same thing. It also gives the person integrating it a manageable experiment. They can try both on _their_ page before deciding. [The SDK guide includes both versions](https://docs.epilot.io/docs/journeys/sdk/).

## The CSS that stopped applying

One of the less obvious differences surfaced in CSS people had already written. In an iframe, a Journey has a document of its own. An agency can put its colour variables on `:root`, reference them in different blocks and reasonably expect the whole Journey to pick them up. Move that stylesheet into a shadow tree and its document-root selector no longer describes the element the agency was trying to style.

We accounted for that when bringing custom styles into the web component. Here's the idea in a small example.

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

What I like about this example is that the customer hadn't done anything unusual. They'd used a perfectly reasonable selector in the environment we'd given them. If we had tested only the default design, the new renderer would have looked finished. Trying a Journey styled by someone outside our team exercised a promise we'd made without ever putting it in an SDK method.

Prefilling is a separate promise. An agency may open the form from a tariff page with a product or an address already selected. Asking them to change the renderer, the site layout and their data mapping in one go would make a failed test difficult to interpret. We kept the embed options familiar across renderers. I wrote more about the contract behind that in [the note on stable field IDs](/notes/never-key-on-a-label).

## Giving the person installing it fewer decisions

Building a renderer was only part of this project. Someone had to put it on a website they'd probably already shipped. We published the embed SDK as a package and made it usable from a script on a page. In Journey Builder the configurator could produce a snippet for the options the author chose. That mattered because the person who knows which Journey to embed isn't always the person who can deploy a change to the website.

Picture the handover from the supplier to its agency. “Put this Journey inline below the tariff table” gives the agency a destination, a mode and a starting snippet. They can try it on a page with the real header and footer before it goes live. If the customer later wants the same Journey full screen from a button, it's clearer which part of that decision belongs to the site and which belongs to the form.

There is a trade-off in handing out snippets. A snippet can sit on a website for years after the person who installed it has moved on. For me that's an argument for supporting the existing iframe through the same SDK, and for making the new behaviour something a site owner can try deliberately. A package upgrade shouldn't quietly turn a page inside an iframe into part of the host page.

## How I'd compare the two

I'd use the same published Journey, the same surrounding page and the same initial values. First I'd complete it in each renderer with the site's usual navigation and branding in place. Then I'd try revealing a conditional section, opening a dialog, pressing Escape and moving focus back into the page. I'd also let a validation message wrap on a phone. Those interactions change the amount of space the Journey needs while someone is using it.

Finally I'd make sure a visit from each renderer shows up in the measurement we're using to follow adoption. We had a period when tracking missed iframe visits. Looking only at percentages made the web component appear to be gaining ground. Running one known visit through each path is a much better check on that chart than finding a plausible story for why one line is going up.

My favourite check for this kind of work is wonderfully low tech. Build a host page, give it an opinionated button style and enough content to scroll, then complete the form on a small screen. A component demo can tell me that the button works. That page tells me whether I can actually reach it.
