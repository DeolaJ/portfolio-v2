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

In Germany a Stadtwerk is a local utility. That gave me a useful constraint when deciding what belonged on the site. A householder might arrive knowing they need electricity for a new flat. They probably don't know we call the part that collects their details a Journey. If I labelled the navigation the way we label our product modules, I'd have made a very convincing website for my colleagues and a rather confusing one for everyone else.

It also changed what I wanted from the page before the form. Put two tariff options next to each other and suddenly there's a real question for the demo. After I choose one, does the next screen remember which one? If the presenter has to tell me to select it again, I can see exactly where the integration ends. That's a much better conversation to have with an engineer than “Can you make the first screen a bit nicer?”

I like how building this puts me on the receiving end of my own SDK. A builder preview doesn't have the host site's navigation above it. It doesn't tell me how far down a phone screen the first question lands, or whether a form with a different typeface looks like a separate company just took over. Those are things I can actually try on the demo site before I recommend an embed to someone else.

If you're curious about how the form sits inside the page, the [public Journey Embed SDK guide](https://docs.epilot.io/docs/journeys/sdk/) shows the same embedding option I used for the demo.

## The trade fair test

The E-world showcases gave me a deadline and two slightly different jobs. Someone walking past a stand has a few seconds to decide whether a flow looks like something their company might use. The person who stays for the demo has much more specific questions. Can their agency embed it on an existing service page? Can they give different products their own look? A polished first screen helps with the first job. For the second, the presenter needs to be able to keep clicking.

That's why I used the same embed a customer would use. A one-off page built especially for the stand would give me all the control I wanted over the presentation. It would also make “How would we do this on our website?” surprisingly hard to answer. With a working example, a colleague can point to the part the supplier owns, the part the Journey author controls, and the point where the two share data.

## What makes a demo worth maintaining?

For me, the test was whether someone else could use it to have a conversation without me driving the browser. Sales and project colleagues used it in demos, and people asked whether something like the site could be a starting point for their own setup. I liked that question. It told me which part of the demonstration they could imagine taking home.

I wouldn't infer a sale from a visit to the demo. One laptop at a trade fair can represent a lot of conversations, and someone rehearsing before a meeting can account for several visits. Hearing a colleague explain _which page they opened_ and _what the customer asked next_ helps me decide what to improve.

I added session analytics because I wanted to know whether anyone went back to the demo after an event. What I'd look for alongside that is a repeatable task. If a colleague uses the tariff page in three different meetings, I want to know what question it answers for them. If they always leave the page halfway through and open a different tab, I'd like to know what's in that tab. Counting visits alone won't tell me either of those things.

A question I like to ask the presenter afterwards is where they stopped driving the demo. If someone asks “Could I try the other tariff?”, hand them the device and let them find it from the homepage. They might succeed via a route we hadn't planned. Or they may spend the whole time looking for a product name we use internally. Either observation tells me something concrete about how to label the next demonstration.

That feedback is useful back in engineering too. The [work on the embed SDK](/notes/leaving-the-iframe) gave me a choice between an iframe and a web component. Having had to put a real page together, I could explain that choice in terms a web team cared about, including who owned the surrounding layout and how much of their branding the form should inherit.

## What would someone actually take home?

A Blueprint is a ready-made starting configuration in epilot. The question about turning the demo into one made me look at the site a little differently. A convincing fictional tariff is great in a presentation. A utility installing a starting template would need to know where to substitute its own products, branding and contact details. Those are two different promises. I'd start by asking someone to copy just one flow for their own use and watch which parts they expect to carry over.

There's a maintenance question in there too. A demo doesn't complain when its instructions grow out of date. I'd give each showcased flow one short rehearsal an engineer or a sales colleague can run from the homepage. Choose a tariff, reach the matching form, check the selection and return to the site. That's small enough to run before a meeting and specific enough to tell us what broke.

If you build embeddable software, I'd recommend making one ordinary website that uses it the way you expect a customer to. Give it navigation, put some content above your widget, then hand the link to a colleague. See if they can get from the homepage to the thing you were so keen to show them.
