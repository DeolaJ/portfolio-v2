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

I built a website for a fictional energy supplier at epilot. It's called Stadtwerke 2.0. You can choose a tariff and go through the form on the site, although I'm afraid we can't actually supply the electricity. 😅

We already had real Journeys to show. A Journey is the part where you choose a tariff, ask for a heat pump quote or fill in your details. In a builder preview, you land directly on that first question. On a supplier's website, you usually start one decision earlier. You have to work out where to go.

## Building Stadtwerke 2.0

I embedded the sales Journeys on the fictional supplier's site using our web component. Someone demonstrating a tariff flow could now start at the same place a household would start, choose the relevant service, and carry on into a working form. I also made design showcases for the E-world trade fair, so colleagues could show what happens when a supplier takes its own branding further.

In Germany a Stadtwerk is a local utility. That gave me a useful constraint when deciding what belonged on the site. A householder might arrive knowing they need electricity for a new flat. They probably don't know we call the part that collects their details a Journey. If I labelled the navigation the way we label our product modules, I'd have made a very convincing website for my colleagues and a rather confusing one for everyone else.

It also changed what I wanted from the page before the form. Put two tariff options next to each other and suddenly there's a real question for the demo. After I choose one, does the next screen remember which one? If the presenter has to ask me to select it again, that's where the integration stops. That's a much better conversation to have with an engineer than “Can you make the first screen a bit nicer?”

For once I had to install the thing I'd been helping other people install. In Journey Builder the first question is right there when the preview opens. On the demo site I had navigation, copy and a sticky header above it. I could finally see how far someone on a phone had to scroll before they even got to the question. I also had to decide whether the form should inherit the site's typeface. These were exactly the choices an agency had to make with our SDK.

If you're curious about how the form sits inside the page, the [public Journey Embed SDK guide](https://docs.epilot.io/docs/journeys/sdk/) shows the same embedding option I used for the demo.

## The trade fair test

The E-world showcases gave me a deadline and two slightly different jobs. Someone walking past a stand has a few seconds to decide whether a flow looks like something their company might use. The person who stays for the demo has much more specific questions. Can their agency embed it on an existing service page? Can they give different products their own look? A polished first screen helps with the first job. For the second, the presenter needs to be able to keep clicking.

That's why I used the same embed a customer would use. A one-off page built especially for the stand would give me all the control I wanted over the presentation. It would also make “How would we do this on our website?” surprisingly hard to answer. With a working example, a colleague can point to the part the supplier owns, the part the Journey author controls, and the point where the two share data.

## How Sales used the site

Sales and project colleagues took the site into customer demos. At our customer User Day we also heard from people who wanted a site like it as a starting point for their own work. I was quite pleased about that. I'd built it to help someone picture a finished service. They were already thinking about which parts they could use.

I wouldn't infer a sale from a visit to the demo. One laptop at a trade fair can represent a lot of conversations, and someone rehearsing before a meeting can account for several visits. Hearing a colleague explain _which page they opened_ and _what the customer asked next_ helps me decide what to improve.

I added session analytics to find out whether the site got used between events. The more useful follow-up for me was asking a colleague which page they'd opened in a meeting. Knowing they went straight to the tariff page, for example, gives me a specific flow to rehearse before their next demo. A busy afternoon on the dashboard doesn't tell me that.

A question I like to ask the presenter afterwards is where they stopped driving the demo. If someone asks “Could I try the other tariff?”, hand them the device and let them find it from the homepage. They might succeed via a route we hadn't planned. Or they may spend the whole time looking for a product name we use internally. Either observation tells me something concrete about how to label the next demonstration.

It helped with my own customer work too. When I built a tariff calculator design for a utility, I recommended the web component. By then I'd installed it on the demo site and could explain which styling the agency controlled and which changes belonged in the Journey. I wrote about those choices in [my note on the embed SDK](/notes/leaving-the-iframe).

## What would someone actually take home?

A Blueprint is a ready-made starting configuration in epilot. Hearing that people wanted a site like this as a starting point made me look at it a little differently. A convincing fictional tariff is great in a presentation. A utility installing a starting template would need to know where to substitute its own products, branding and contact details. Those are two different promises. I'd start by asking someone to copy just one flow for their own use and watch which parts they expect to carry over.

There's a maintenance question in there too. A demo doesn't complain when its instructions grow out of date. I'd give each showcased flow one short rehearsal an engineer or a sales colleague can run from the homepage. Choose a tariff, reach the matching form, check the selection and return to the site. That's small enough to run before a meeting and specific enough to tell us what broke.

If you work on an embed, give a colleague the homepage of a site using it and let them drive. I spent a lot of time making our form look good. Building Stadtwerke 2.0 made me care just as much about how someone finds it in the first place.
