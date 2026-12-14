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

## The question got bigger

At Formplus, working on a PDF builder meant thinking about two people. One person arranged the fields, and somebody else had to fill in the document they produced. I keep meeting versions of those two people. At epilot, an energy supplier builds a Journey and a household uses it to do something like report a meter reading. A pleasant editor is only half the experience.

A four-month remote internship in 2017 gave me an early opportunity to work with other people on software. By the time I started working professionally in November 2018, I was interested in all the details that make an interface feel like someone cared about it. I still am. A date picker that gives you back your place after you close it is a small detail until you're the person trying to complete a long form with a keyboard.

At epilot I worked on things like rendering nested lists correctly, giving a paragraph block a two-column layout and adding a shared Chip component. Those were enjoyable changes because I could see them immediately. They were also a good introduction to a product where somebody else configures the interface before a customer ever sees it. A list that looks tidy with my three example items has to survive somebody else's much longer copy.

Some of my early work on Journeys was about how lists and shared components rendered. Later I worked on validation rules. A new input in the editor was a small part of what that feature needed. Someone had to decide how to describe a rule, where to save it, how to reuse it and what to do if an author tried to remove one that another form still needed. I took on the API and the rule-management interface and worked with colleagues on the pieces that connected them.

I didn't wake up one morning with a different set of skills. I had a feature I wanted to see through and a good reason to learn enough about the next layer to make a decision there. Sometimes that meant asking a teammate who understood a service better than I did to read my proposal before I wrote any code.

## The work on the other side of the component

The embedding work is a good example. I could write a component that rendered a Journey beautifully on a page we owned. The person installing it on an energy supplier's website needed a package they could use, an example that matched their setup and a sensible way to update it later. Suddenly I cared quite a lot about what happened to an existing website when we changed a method in the SDK. I'd never meet most of the developers who had copied the original snippet.

Working in other teams' services took some getting used to. The most productive reviews for me started with a small reproduction, the part of the code I'd followed and one assumption I needed the owner to check. That was also a much easier question for a busy teammate to answer than “Can you look at my feature?” Sometimes they'd point me to an existing API and save me building the whole thing twice.

The on-call rotation taught me another part of the job. A customer once saw an error in the UI creating a Journey from a blueprint. The problem came down to the organisation having no default design. The fact that the error appeared next to a button told me where the person had noticed it, and very little about where the fix belonged. I wrote [a separate note about following that request](/notes/notes-from-the-on-call-rotation).

## If you're curious about doing more of this

A nice place to start is a feature you already know well. Follow a value from the field where someone types it to the place it's used. If it comes back in an error message, try correcting it as the person who entered it. Then find someone who has helped a customer through that same task and ask which part you missed.

If you're mentoring someone making a similar move, I'd start with the work they already do well. A frontend engineer who knows how people recover from a bad input has something valuable to bring to the design of the API error. Ask them which information they need to guide the customer back to the right field. Then look together at whether the service can actually provide it. That's a real design decision they can own without waiting until they know the whole backend.

One habit I'd borrow much earlier is writing the short customer-facing explanation before building the feature. Who needs it? What can they now do? What happens to something they configured last year? I have caught more than one gap just imagining a colleague trying to demonstrate my answer. Afterwards, hearing which part they actually had to explain tells me whether I solved the problem I thought I was solving.

I also ask different questions about a pull request now. Passing tests can tell me I've implemented the behaviour we specified. They won't tell me whether an agency can find the new SDK option, or whether the colleague who raised the original issue knows it's ready to try. I like having a hand in that last part. It sometimes turns up the most interesting bit of work in the whole feature.

The exercise works in the other direction too. These days I can spend quite a bit of time in a design document or a backend service. Going back to the form and trying the experience with a keyboard keeps me honest about what all that work buys the person using it.

I'm happy calling myself a product engineer with a love for the frontend. The strongest reason I have for owning more of the system is still that original one. I want the thing someone ends up using to turn out well.
