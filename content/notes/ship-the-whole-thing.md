---
title: How I decide a feature is done
subtitle: A save button in epilot’s Journey Builder changed what I look for after a release.
slug: ship-the-whole-thing
publishedAt: '2026-11-14'
author: Adeola Adeyemo
series: How I Work
tags:
  - Product Engineering
  - Engineering Culture
  - Career
  - Rollouts
  - Writing
imageLink: /notes/covers/ship-the-whole-thing.webp
imageAlt: A craftsperson inspects the joints underneath a wooden chair.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

One of the more useful pieces of feedback I've had on a feature was that someone needed to save their work and my feature was in the way. I had been working on checks for epilot's Journey Builder. The whole idea was to help people spot mistakes before a customer got stuck. On this occasion the person who got stuck was the one I was trying to help. 😅

A Journey is a flow an energy supplier can build for its customers, like submitting a meter reading. The person building it can put a submit button on more than one path. We spotted a configuration where more than one submit could be reached and treated it as an error. From the builder's point of view, they had opened a working Journey to edit something and suddenly couldn't save.

We changed that check to a warning. The interesting bit for me was that the code had found exactly what we asked it to find. I had more work to do on the question we asked afterwards. Did finding this give us enough information to stop someone?

## Three things I try to do now

**Describe someone's next action.** When I write a proposal, I like to finish the sentence “Once this ships, someone can…” For this feature, finishing it with “see a list of issues” would have been easy. “Find the missing field, repair it and carry on editing” gave me a much better idea of what to build. It also gave QA something they could try.

**Follow one awkward case all the way through.** I like to pick an existing setup and try the change there. A brand-new Journey is a lovely place to test because everything is where you put it five minutes ago. An old one has renamed steps, workarounds and choices made by people who have since left the team. That's where I learn what I've accidentally asked customers to do.

**Leave something for the next person.** For a colleague in Customer Success, a paragraph explaining when a warning appears and what to do about it can be worth more than the release announcement. Writing that paragraph also makes me try the instructions myself. If I can't get back to the right field from the warning, I usually find another small piece of engineering to do.

I enjoy the part of frontend work where I can see a change immediately. That's partly why I got into it. What has changed over time is how long I stay interested after that first working version. These days I want to know whether the person who opened the builder got to finish what they came for.
