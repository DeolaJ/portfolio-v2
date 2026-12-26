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

I started coding in 2015 because my university friends and I had big ideas and nobody to build them.

We wanted to make a social e-commerce platform. I took to HTML and CSS quickly, because I could change a design and see it straight away. JavaScript and I needed longer to become friends. That's [a story of its own](https://deolaj.com/notes/how-i-dealt-with-impostor-syndrome-as-a-front-end-engineer).

Today I'm a Senior Product Engineer at epilot. I still draw, and I still love the moment something I've pictured looks right in the browser. So talking about “leaving frontend” feels strange. That part is very much alive.

## The early years

I did a four-month remote internship in 2017 and started working professionally in November 2018. In my first frontend role I owned both the interface design and the code, which was exciting and honestly a lot.

Talking to other developers helped. So did mentoring, because explaining something meant I had to understand it properly. I started in my fourth year at university, and by 2022 I'd had about 10 mentees.

At Formplus I worked on a PDF builder, which meant thinking about two people: one arranging the fields, and another filling in the document. I keep meeting versions of them. At epilot, an energy supplier builds a Journey, and a household uses it to do something like report a meter reading. A pleasant editor is only half of it.

## One layer at a time

My first changes at epilot were small: two columns for a list in a paragraph block, how nested lists rendered and a shared Chip component. The difference from my early CSS days was that utilities would put their own content into those components long after I'd moved on.

Then came validation rules. Someone had to decide how a supplier would describe a rule, where to save it and what happens when a second form uses it. I built the API and the rule management interface, and a teammate handled the condition format and usage tracking. I wrote about that in [my note on validation rules](/notes/let-customers-define-valid).

I didn't wake up one morning with new skills. I had a feature I wanted to see through, and a good reason to learn enough about the next layer to make a call there.

## Past the component

With our embed SDK, rendering a Journey nicely on our own page wasn't enough. Whoever installed it on a supplier's website needed a package, an example that matched their setup and a sensible way to update it.

Working in other teams' services took some getting used to. My best reviews started with a small reproduction, the code I'd followed and one assumption I needed the owner to check. That's much easier to answer than “Can you look at my feature?”

On call taught me another part of the job. A customer once hit an error while creating a Journey from a blueprint. The cause was an organisation with no default design. Where they noticed the problem told me very little about where the fix belonged. I wrote about [following that request](/notes/notes-from-the-on-call-rotation).

## If you're making the same move

Start with a feature you already know well. Follow one value from the field where someone types it to where it's used, then ask someone who's helped a customer with it what you missed.

And write the short customer explanation before you build. Who needs this? What can they do now? What happens to something they set up last year? Imagining a colleague demoing my answer has caught more than one gap for me.

I'm comfortable calling myself a product engineer now. I also still fuss over spacing. Owning more of the work just means I can follow an interaction all the way to the person using it.
