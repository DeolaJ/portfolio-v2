---
title: Why I built a website for an energy company that doesn’t exist
subtitle: What a fictional utility taught me about embedding real epilot Journeys.
slug: a-utility-that-doesnt-exist
publishedAt: '2026-12-10'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Product Engineering
  - Sales Engineering
  - Customer Empathy
  - Web Components
imageLink: /notes/covers/a-utility-that-doesnt-exist.webp
imageAlt: A scale model of a neighbourhood includes houses, power infrastructure and a planning table.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

I built a website for a municipal utility that cannot actually supply you with electricity. It can, however, give you a much better idea of what ordering it online might feel like. That's the idea behind Stadtwerke 2.0, a demo site I built at epilot.

We already had real Journeys to show. A Journey is the part where you choose a tariff, ask for a heat pump quote or fill in your details. In a builder preview, you land directly on that first question. On a supplier's website, you usually start one decision earlier. You have to work out where to go.

## Give the demo a front door

I embedded the sales Journeys on the fictional supplier's site using our web component. Someone demonstrating a tariff flow could now start at the same place a household would start, choose the relevant service, and carry on into a working form. I also made design showcases for the E-world trade fair, so colleagues could show what happens when a supplier takes its own branding further.

I like how building this puts me on the receiving end of my own SDK. A builder preview doesn't have the host site's navigation above it. It doesn't tell me how far down a phone screen the first question lands, or whether a form with a different typeface looks like a separate company just took over. Those are things I can actually try on the demo site before I recommend an embed to someone else.

If you're curious about how the form sits inside the page, the [public Journey Embed SDK guide](https://docs.epilot.io/docs/journeys/sdk/) shows the same embedding option I used for the demo.

## What makes a demo worth maintaining?

For me, the test was whether someone else could use it to have a conversation without me driving the browser. Sales and project colleagues used it in demos, and people asked whether something like the site could be a starting point for their own setup. I liked that question. It told me which part of the demonstration they could imagine taking home.

I wouldn't infer a sale from a visit to the demo. One laptop at a trade fair can represent a lot of conversations, and someone rehearsing before a meeting can account for several visits. Hearing a colleague explain _which page they opened_ and _what the customer asked next_ helps me decide what to improve.

If you build embeddable software, I'd recommend making one ordinary website that uses it the way you expect a customer to. Give it navigation, put some content above your widget, then hand the link to a colleague. See if they can get from the homepage to the thing you were so keen to show them.
