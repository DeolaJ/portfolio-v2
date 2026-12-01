---
# Contentful "notes" fields
title: 'Close to the Customer, From a Distance: Context Is an Engineering Tool'
subtitle: 'What has helped me stay close to customers from far away, and what teams can do to make it easier for everyone.'
slug: 'close-to-the-customer-from-a-distance'
tags: ['Customer Empathy', 'Remote Work', 'Product Engineering', 'Writing', 'Energy Tech']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 13
series: 'How I Work'
readingTimeMinutes: 4
summary: 'Most engineering mistakes come from missing context, not bad code, and working remotely widens that gap. This note shows the habits that close it from a distance: reading customer requests where they are first written, writing one-pagers and runbooks for Sales and Customer Success, building a demo site and watching real sessions. It ends with cheap, team-level practices that make context easier for everyone to find.'
metaDescription: 'Customer context for engineers working remotely: reading customer channels, writing for sales and support, and watching how people really use your product.'
primaryKeyword: 'customer context for engineers'
keywords:
  [
    'customer context for engineers',
    'remote product engineer',
    'staying close to customers remotely',
    'customer empathy for engineers',
    'engineering context gap',
    'release one-pager for customer success',
    'testing runbook for sales and support',
    'session recordings for product engineers',
    'sales demo website for saas',
    'engineers in customer channels',
    'remote engineering habits',
  ]
socialHashtags: ['productengineering', 'remotework', 'customercontext', 'energytech']
audience: 'Product engineers, especially remote ones, and the leads and Customer Success teams who want engineers to understand the why behind requests.'
context: "Draws on working remotely on epilot's Journeys team: reading customer project channels, writing release one-pagers and testing runbooks for Customer Success and Sales, building a sales demo website for a fictional utility, and watching session recordings of configuration users. It matters because missing business context, not bad code, causes many engineering mistakes, and the practices described are cheap habits any team can adopt."
canonicalUrl: 'https://deolaj.com/notes/close-to-the-customer-from-a-distance'
crossPost:
  - platform: 'Substack'
    why: 'The draft was written with Substack in mind, and the reflective, habit-focused tone suits a newsletter.'
  - platform: 'LinkedIn Article'
    why: 'Reaches product, Customer Success and Sales leaders who shape how context flows to engineers.'
relatedNotes: ['ship-the-whole-thing', 'write-it-down-first', 'notes-from-the-on-call-rotation']
reviewChecklist:
  - 'Confirm the four-day turnaround dates (raised October 30, live November 3), and that describing the customer as "one of our largest customers" is fine with them and with epilot comms.'
  - 'Confirm "about 1,500 sessions" this year for the demo website, and that marketing is happy for the fictional utility site and its use at E-world to be mentioned publicly.'
  - "Confirm it's fine to say publicly that we watch session recordings of configuration users, and that the framing matches how those recordings are consented and anonymized."
---

Most of the engineering mistakes I've seen weren't caused by bad code. They were caused by missing context: building exactly what was asked for without knowing why it was asked. I work remotely as a senior product engineer at epilot, on the team that builds Journeys, the no-code customer flows energy suppliers put on their websites and portals. Distance makes that context gap wider. In this post I'll share what has helped me stay close to customers from far away, and a few things I think teams can do to make it easier for everyone.

## The context gap

Here's how it usually goes. A requirement arrives as a ticket. It's clear, it's scoped, it makes sense. I start building. Then, halfway through, the real story shows up: a customer call someone else was on, a comment in a sales thread, a detail about how one utility actually runs its service team.

None of this is anyone's fault. Business context lives in conversations, and conversations happen in calls and threads I'm not part of. Working remotely just means there's no hallway for it to leak through. I've built the wrong thing very correctly more than once, and it's not a great feeling.

The ticket isn't the point. It's the reason behind the ticket. And the reason is usually what tells you which trade-off to make when the ticket doesn't say.

## Go where the conversations already are

So what do you do when the context you need lives in rooms you're not in? You go where it's already written down.

The most useful thing I've done is join customer project channels directly. Not to answer every question. Just to read requests in the customer's own words, before they've been translated into a ticket.

It pays off fast. This fall, one of our largest customers raised two requests on October 30. Because I saw them as they came in, I could ask clarifying questions in the same thread, the same day. Both were live on November 3. Four days, from raised to running.

That's not really a speed story. It's a context story. The work itself wasn't hard. Knowing exactly what they needed, without three rounds of back-and-forth through other people, was what made it fast.

## Write for the people who sell and support it

For features I ship, I write a release one-pager and a testing runbook. The one-pager explains what changed and why it matters, in plain language, for Customer Success and Sales. The runbook walks through how to try it, step by step.

I started doing this to help them. It turned out to help me more. Writing for someone who isn't an engineer forces me to say what a feature is _for_, not just what it does. If I can't explain why a customer would care, that's a sign I'm missing context.

And once people have something to read, they come back with questions, which is context flowing the other way. When a colleague worked through one of my runbooks, they flagged that an option felt buried: you had to configure something elsewhere before you could even see it. They were right, and I'd never have noticed from inside the code.

## Build the thing you'd demo

I also built a sales demo website: a fictional utility's site with real journeys on it, the kind of self-service flows our customers put on their own websites. It went with us to the E-world trade fair and shows up in deal demos. It's had about 1,500 sessions this year. Modest, but every one of them is someone seeing the product the way an energy customer would.

Building it changed how I look at my own work. Inside the builder, a journey is configuration. On a website, it's a first impression. A confusing label or a slow first step matters a lot more when you picture a sales colleague clicking through it in front of a buyer.

## Watch how people actually use it

Interviews are great, but people describe what they think they do. Session recordings show what they actually do. So I regularly watch recordings of configuration users, the people at our customers who build journeys, working with features I've shipped.

It's humbling. Features I thought were obvious get approached sideways. Settings I considered secondary turn out to be the first thing people click.

In one session I noticed something simple: our help docs didn't point to our developer docs. People who needed the technical details were hitting a dead end. A small fix, and not one I'd ever have found by reading tickets.

## What teams can do

Most of this I do on my own initiative. None of it should have to depend on that. A few things that make context easier for everyone, remote or not:

- **Share customer meeting notes broadly.** Not just with the people who were in the call. A place where notes land by default does more than any status meeting.
- **Send short daily digests.** A few lines on what customers asked for, what's blocked and what went live. Short enough that people actually read them.
- **Give engineers the why, not every call.** Engineers don't need to sit in every customer meeting. They need the reasoning that came out of it.
- **Treat docs as a two-way channel.** One-pagers and runbooks aren't just handoffs. They're how questions find their way back to the people building.

None of these are expensive. They're mostly habits, and habits compound.

## Wrapping up

Context isn't a nice-to-have that arrives once the real work is done. It's an engineering tool, as useful as a good test suite and just as worth investing in. Distance makes it harder to come by, but not impossible. You go looking for it, and then you make it a little easier for the next person to find.

_What's one habit that keeps you close to your customers, even when you're not in the room?_
