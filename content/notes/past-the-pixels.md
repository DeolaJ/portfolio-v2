---
title: How my frontend work grew into product engineering
subtitle: From learning CSS for a university idea to owning the editor, API and rollout of a feature at epilot.
slug: past-the-pixels
publishedAt: '2026-12-12'
author: Adeola Adeyemo
series: How I Work
tags:
  - Career
  - Product Engineering
  - Customer Empathy
  - Engineering Culture
imageLink: /notes/covers/past-the-pixels.webp
imageAlt: An illustrator uses a stylus beside a sketchbook and keyboard.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

I started learning to code in 2015 because some friends and I wanted to build a social e-commerce platform at university. We had plenty of features in mind and nobody who could build them. I took to HTML and CSS because I could play with a design and immediately see what I'd changed. JavaScript and I needed a little more time to become friends. I told the longer version in [my note on learning frontend](https://deolaj.com/notes/how-i-dealt-with-impostor-syndrome-as-a-front-end-engineer).

I still draw, and I still enjoy that moment when something I've been picturing finally looks right in the browser. So when people ask how I moved into product engineering, it feels a little strange to talk about leaving frontend. That part of the work is very much alive for me.

## My first few years in frontend

I did a four-month remote internship starting in January 2017. I started working professionally in November 2018. In my first frontend role I was responsible for both the interface design and the implementation, which was exciting and, honestly, a lot to take in. Talking to other developers helped. So did mentoring people who were just starting out, because I'd have to go back and understand something well enough to explain it.

At Formplus, working on a PDF builder meant thinking about two people. One person arranged the fields, and somebody else had to fill in the document they produced. I keep meeting versions of those two people. At epilot, an energy supplier builds a Journey and a household uses it to do something like report a meter reading. A pleasant editor is only half the experience.

Some of my first changes at epilot were to a paragraph block that needed a two-column list, the way nested lists rendered and a shared Chip component. I enjoyed them for much the same reason I enjoyed CSS when I started. I could open the browser and see what I'd done. The difference was that someone at a utility would put their own content into those components long after I finished working on them.

Later I worked on validation rules for those forms. Someone had to decide how a supplier would describe a rule, where we would save it and what should happen when a second form started using it. I built the API and the rule-management interface. A teammate worked on the condition format and on tracking where a rule was used. Between us we had to make sure the editor could tell someone what they'd affect before they changed a shared rule.

I didn't wake up one morning with a different set of skills. I had a feature I wanted to see through and a good reason to learn enough about the next layer to make a decision there. Sometimes that meant asking a teammate who understood a service better than I did to read my proposal before I wrote any code.

## The work on the other side of the component

The embedding work is a good example. I could write a component that rendered a Journey beautifully on a page we owned. The person installing it on an energy supplier's website needed a package they could use, an example that matched their setup and a sensible way to update it later. Suddenly I cared quite a lot about what happened to an existing website when we changed a method in the SDK. I'd never meet most of the developers who had copied the original snippet.

Working in other teams' services took some getting used to. The most productive reviews for me started with a small reproduction, the part of the code I'd followed and one assumption I needed the owner to check. That was also a much easier question for a busy teammate to answer than “Can you look at my feature?” Sometimes they'd point me to an existing API and save me building the whole thing twice.

The on-call rotation taught me another part of the job. A customer once saw an error in the UI creating a Journey from a blueprint. The problem came down to the organisation having no default design. The fact that the error appeared next to a button told me where the person had noticed it, and very little about where the fix belonged. I wrote [a separate note about following that request](/notes/notes-from-the-on-call-rotation).

## Where to start if you work in frontend

A nice place to start is a feature you already know well. Follow a value from the field where someone types it to the place it's used. If it comes back in an error message, try correcting it as the person who entered it. Then find someone who has helped a customer through that same task and ask which part you missed.

If you're mentoring someone making a similar move, I'd start with the work they already do well. A frontend engineer who knows how people recover from a bad input has something valuable to bring to the design of the API error. Ask them which information they need to guide the customer back to the right field. Then look together at whether the service can actually provide it. That's a real design decision they can own without waiting until they know the whole backend.

One habit I'd borrow much earlier is writing the short customer-facing explanation before building the feature. Who needs it? What can they now do? What happens to something they configured last year? I have caught more than one gap just imagining a colleague trying to demonstrate my answer. Afterwards, hearing which part they actually had to explain tells me whether I solved the problem I thought I was solving.

I also ask different questions about a pull request now. Passing tests can tell me I've implemented the behaviour we specified. They won't tell me whether an agency can find the new SDK option, or whether the colleague who raised the original issue knows it's ready to try. I like having a hand in that last part. It sometimes turns up the most interesting bit of work in the whole feature.

I still make a point of going back to the browser, even on work that keeps me in a design document or backend service for several days. Take a field with a new validation rule. Reading the saved rule tells me what the system accepted. Trying the form with a keyboard tells me whether the person who entered a wrong value can work out what to do next. I want to know both.

I'm comfortable calling myself a product engineer now. I also still draw, fuss over spacing and enjoy getting an interaction to feel right. Owning more of the work means I get to follow that interaction all the way to the person using it. For me, that's a good reason to keep learning.
