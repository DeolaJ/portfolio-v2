---
# Contentful "notes" fields
title: 'Notes From the On-Call Rotation: What Production Taught a Frontend-Leaning Engineer'
subtitle: 'What the on-call rotation taught me this year, and why more UI-leaning engineers should sign up.'
slug: 'notes-from-the-on-call-rotation'
tags: ['On-Call', 'Reliability', 'Product Engineering', 'Engineering Culture']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 14
series: 'How I Work'
readingTimeMinutes: 6
summary: "What a frontend-leaning engineer learned as a first responder on the on-call rotation: reproduce before you theorize, follow a request into code you don't own, and fix the class of bug instead of the instance. It also covers measuring your measurement, writing incident summaries for Customer Success, and why UI-leaning engineers belong on call."
metaDescription: "What a frontend engineer on call learns: reproduce before theorizing, follow requests into code you don't own, and fix the class of bug, not the instance."
primaryKeyword: 'frontend engineer on call'
keywords:
  [
    'frontend engineer on call',
    'on-call for frontend developers',
    'should frontend engineers do on-call',
    'first responder on-call rotation',
    'reproduce bugs before debugging',
    'debugging production issues',
    'fix the class of bug not the instance',
    'incident summary for customer success',
    'measure your measurement',
    'real user monitoring iframe sessions',
    'lessons from on-call rotation',
  ]
socialHashtags: ['oncall', 'productengineering', 'frontend', 'incidentresponse']
audience: "Frontend-leaning and product engineers who are new to on-call, or wondering whether to join their team's rotation."
context: 'Draws on first-responder weeks on the on-call rotation at epilot: slow embedded journeys, failures that crossed several services, quiet bugs in saved journey progress and a monitoring gap that made a migration look better than it was. It matters because it shows how a frontend-leaning engineer can follow production problems end to end, turn incidents into product improvements, and why UI-focused engineers make a rotation stronger.'
canonicalUrl: 'https://deolaj.com/notes/notes-from-the-on-call-rotation'
crossPost:
  - platform: 'dev.to'
    why: 'Hands-on debugging lessons for developers, especially frontend engineers weighing on-call.'
  - platform: 'LinkedIn Article'
    why: 'Speaks to engineering leads deciding who should be on their rotation.'
relatedNotes: ['leaving-the-iframe', 'catch-it-before-the-customer-does', 'ship-the-whole-thing']
reviewChecklist:
  - 'Confirm each incident is fine to describe publicly in this anonymized form. Look hardest at the saved-progress bugs (data from one record showing up in another context) and the third-party font issue: make sure neither reads like a security or data-protection disclosure, and cut them if in doubt.'
  - 'Decide whether the embed slowdown (under a second to about 3.9 seconds) should appear both here and in "Leaving the Iframe".'
  - 'Confirm the framing that on-call came after years of frontend-only work, and "this year on the rotation", match your actual history.'
  - "Confirm you're happy naming the vendor tools (CloudFront, CloudWatch, DynamoDB, Datadog) publicly, or swap them for generic terms."
---

_For context: I'm a Senior Product Engineer at epilot, the energy XRM for energy suppliers, grid operators and solution providers in Germany and Austria._

Most frontend engineers I know have a quiet deal with production: we ship, and someone else finds out what happened. For a long time, that deal suited me fine. Then I became a **first responder** on our on-call rotation, and production started talking to me directly, usually at inconvenient moments. This post covers what the rotation taught me this year: reproduce before you touch anything, follow the problem past your own code, fix the class of bug instead of the instance, and why more UI-leaning engineers should sign up.

## What first responder actually means

On our team, the first responder picks up whatever comes in that week. Alerts, customer reports routed through Customer Success, an odd graph someone spotted in chat. You triage, you figure out how bad it is, and you either fix it or get it to someone who can.

In practice that meant a lot of things I'd never have called my job. Debugging API failures in services I didn't write. Digging through CloudFront logs for CDN anomalies. Staring at CloudWatch metrics for an anomaly that turned out to be nothing, and another that turned out to be very much something. Querying DynamoDB to see what state a record was _actually_ in. Following a Datadog alert from a frontend error down to a backend handler and back up again.

I also wrote the team's weekly pulse during my first-responder weeks. That sounds like admin. But explaining what happened in plain sentences is the fastest way to find out you don't fully understand it yet.

## Reproduce first, theorize later

My first instinct with any bug used to be opening the code and forming a theory. On call, I learned to resist that. A theory feels like progress, but it's mostly a guess with good posture.

After a release, embedded journeys for one customer went from rendering in under a second to about 3.9 seconds. The customer noticed before we did, which is never a great feeling. It would have been easy to stare at the diff and guess. Instead I **reproduced it first**, measured where the time was going, and only then went looking at code. The root cause was obvious once I could see it, and we got first render back under a second.

Another one: after a different release, embedded journeys started sending requests to an external product catalog with an empty first step. Nothing crashed. The page looked fine. You'd only spot it by watching what actually went over the wire. Reproducing it made the fix straightforward, and then I verified it in production, because "fixed on my machine" is not a status anyone in Customer Success can use.

## Follow the request into code you don't own

Here's what nobody tells you about being frontend-leaning on call: the bug almost never stays in the frontend.

Journey creation from a blueprint failed twice in production. The symptom was in the UI; the cause was that the target organization had no design at all. How does that happen? Editing one design quietly removed the "default" mark from the others, so designs could go missing without anyone deleting anything.

That trail ran through three services, and I owned none of them. I could have filed a ticket and waited. Instead I followed the request from the browser to the API to the data, worked it through with the engineers who did own those services, and we fixed it across all three. Journey creation no longer fails when there's no design, and an organization can no longer lose its default design by editing a different one.

Following a request is a skill, and it's learnable. You get better at reading logs you didn't write. You get comfortable asking an owner "can you sanity-check my reading of this?" instead of "can you look at this?" The second one hands off the problem. The first one keeps you in it.

## Fix the class, not the instance

The incidents that worried me most were the quiet ones. Saved journey progress was leaking between journeys run for different records, so data from one context could show up in another. A separate bug meant that submitting one journey wiped saved progress in other contexts. Neither threw an error. Both were the kind of thing that erodes trust slowly, one confused end customer at a time.

We fixed both. But the fix isn't the point. It's the question that comes after: _what made this possible, and where else could it happen?_

That question changed how I close incidents. A fix for one record is a patch. A fix for the rule that let it happen is a product improvement. Several of this year's incidents ended with a new test or a new check in the builder, so the same mistake gets caught during configuration, not after go-live. One small example: an automation helper failed silently on multi-select fields. The fix was small. Making sure _silent_ wasn't an option anymore was the part that mattered.

Prevention can overshoot, though. A new in-builder check we shipped was too strict and blocked a customer from saving. The right answer was to turn it into a warning. A guardrail that stops people from doing their job is just a different incident.

## Measure your measurement

My favorite lesson of the year was also the most humbling. For a few weeks, the journey app's real-user monitoring stopped receiving sessions from inside iframes. Nobody noticed, because nothing looked broken. The numbers looked _great_, actually. A migration we were tracking seemed to be going better than it really was, because a whole category of sessions had quietly dropped out of the data.

I'll admit I enjoyed those numbers for longer than I'd like.

Since then, when a metric moves in a direction I like, I check that the thing measuring it is still alive. Dashboards don't tell you when they've stopped seeing. You have to ask.

## Sometimes speed is the whole job

Not every incident needs a deep investigation. An embed stylesheet started loading fonts from a third-party CDN. For one customer that was a data-protection concern, and in the German energy market, data protection is not a nice-to-have. The fix itself was small. What mattered was turning it around quickly and being clear about what had changed.

## Write it up for the people who talk to customers

Every incident has two audiences: the engineers who need the root cause, and the Customer Success colleagues who have to explain it to a customer who's already annoyed. I started writing a short summary for the second group every time. What happened, who was affected, what we changed, and whether the customer needs to do anything.

It's quick, it saves back-and-forth, and it's a decent forcing function: if I can't explain the fix in three sentences to someone who doesn't read code, I'm not done.

## Why frontend engineers belong on call

I used to think on-call was for backend people. The alerts are about latency and error rates and queues, so surely that's their territory?

It isn't, and the rotation made me a better product engineer for exactly that reason. On call, you see how things _actually_ fail for real customers. You see the organization with no default design, the saved progress in the wrong place, the embed on a website you've never heard of. That changes what you build next. I now start a feature by asking "how will this break, and how would I know?" before I ask how it should look.

If you lean frontend and you've been avoiding the rotation, I get it. It's uncomfortable to be paged about systems you didn't write. But the discomfort is where the learning is. And the frontend perspective is genuinely useful in an incident: you know what the user saw, which is usually where the story starts.

## What I'm taking with me

Production is the most honest reviewer I've ever had. It doesn't care about my intentions, my diff, or my test coverage. It just shows me what happens. Most of what I learned this year comes down to letting it show me before I decide what I think.

I'm still frontend-leaning. I'm just a lot less surprised by the backend now.

_What's the incident that changed how you build software?_
