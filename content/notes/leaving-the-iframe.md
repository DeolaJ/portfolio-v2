---
title: What I learned building an SDK for other people’s websites
subtitle: Why our toolkit gives customers two ways to put a Journey on their website.
slug: leaving-the-iframe
publishedAt: '2026-11-18'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - APIs
  - Web Components
  - Architecture
  - Developer Experience
  - Product Engineering
imageLink: /notes/covers/leaving-the-iframe.webp
imageAlt: An open steel window frames a green courtyard.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Try filling something in inside an iframe on your phone. What's scrolling, the thing you're filling in or the page around it?

An iframe is a window into another web page. It's how many energy suppliers put our Journeys (step-by-step online services, like signing up for a tariff) on their own websites. I'm a Senior Product Engineer at epilot, and I worked on the SDK, the small toolkit developers use to do that.

## What the iframe gets right

The Journey is walled off. If the supplier's website styles every button bright pink, the Journey doesn't notice. We can also improve it without asking the agency that built the website to redesign anything.

The awkward part is that the two pages have to agree on height and scrolling. A popup near the bottom of a step doesn't know the website has a header stuck to the top, or that the phone keyboard just took half the screen. Nobody sending a meter reading cares who owns the second scrollbar.

## A second way in

We added a web component, which places the Journey directly in the supplier's page instead of behind a window. It can fit the layout around it and use the styling choices we expose. The trade-off is that the wall is thinner: other code running on that page can reach the Journey too.

I didn't want developers to learn a second toolkit, so both work through the same one.

```js
$epilot.embed('YOUR_JOURNEY_ID').asWebComponent().mode('inline').append('#journey');
```

Swap `asWebComponent()` for `asIframe()` and the rest stays the same, so people can try both on _their_ page before deciding. The [SDK guide](https://docs.epilot.io/docs/journeys/sdk/) has both.

## The styles that stopped applying

This one stuck with me. Agencies had already written code to set their brand colours. In the new version, some of it no longer applied, because the Journey didn't have a page of its own any more.

Their code was fine. We had changed where it ran. So we made the new version read it the same way, and now I always include an already styled Journey when I test a change like this.

## Think about who installs it

The person who knows which Journey to use often isn't the person who can update the website. So we made the builder generate the few lines of code to paste. “Put this below the tariff table” now comes with something an agency can simply try.

Those snippets live for years, long after whoever pasted them has moved on. For me that's a reason to keep supporting the iframe, and to make the new way something a website owner chooses. An update shouldn't quietly change how their page works.

My tip if you build something like this: test it on your phone, on a page with a stuck header and loud button styles. I wish more of my early previews had looked like that.
