---
title: How I decide a feature is done
subtitle: Nine habits I picked up building, releasing and supporting features at epilot.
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

I once helped ship a check in epilot's Journey Builder that did such a good job of spotting a problem that someone couldn't save their work. 😅 They'd opened a live form to make an edit. The trouble started when our new check decided the form they'd been using all along was too risky to save.

A Journey is a flow an energy supplier builds for its customers, like submitting a meter reading. The author can put a submit button on more than one path. Our check noticed that two buttons could be reached. That was worth pointing out, but we had no way of knowing which button, if either, the author wanted to remove.

We changed that check to a warning. The interesting bit for me was that the code had found exactly what we asked it to find. I had more work to do on the question we asked afterwards. Did finding this give us enough information to stop someone?

I think about that customer when I decide whether my part of a feature is done. The check worked, the message appeared, and they were still sitting there unable to save. Over time I've picked up a few habits for catching that gap earlier. Here are nine I use in my work at epilot.

## Follow the feature across teams

When we added sign-in partway through a public Journey, the interesting decisions sat between the form, the site hosting it and the portal somebody signs in to. I wrote down one person's trip through all three and asked the engineers who knew those systems to check it. That gave me somewhere to take the work when it crossed a team boundary. An engineer could correct my understanding of their part without having to adopt the entire feature.

## Write down the next action

When I write a proposal, I like to finish the sentence “Once this ships, someone can…” For this feature, finishing it with “see a list of issues” would have been easy. “Find the missing field, repair it and carry on editing” gave me a much better idea of what to build. It also gave QA something they could try.

For a larger change I try to do this while there are still several options on the table. An RFC is much less helpful to a reviewer if by the time they get it I've already spent a week building the panel I'm asking them to question.

## Fix the problem in every place it can happen

A Journey can be edited through the builder or saved through the API. Putting all our checks in a React component would have helped the person with the editor open and left another caller free to save the same broken reference. We shared the checks, then let the interface decide which findings to show an author. I like a fix where the next integration gets the benefit without having to know the history of the original ticket.

## Keep the original request

When someone asks me for a CSS selector, I can usually give them one. I also write down what they wanted to change. A handful of different snippets can be the same request in disguise. Once we saw people repeatedly asking about input appearance, focus colours and button states, we had much better candidates for design settings. The best outcome for a colleague who just wants a filled input is being able to choose one the next time without asking me.

## Check what produced the number

I once looked at a comparison between visits using two different ways to embed a Journey. One appeared to be gaining ground rather nicely. One of the paths had also stopped reporting visits correctly. Before I use a chart like that to explain a change in customer behaviour, I try a visit I know should count and follow where it went. If we're using the results to decide whether to retire an older option, the people still using it deserve to be counted.

## Give yourself a way back

I like to pick an existing setup and try the change there. A brand-new Journey is a lovely place to test because everything is where you put it five minutes ago. An old one has renamed steps, workarounds and choices made by people who have since left the team. That's where I learn what I've accidentally asked customers to do.

For changes that write to saved content, I go one step further. Open that older Journey, edit it using the new feature, turn the feature off and open the result again. Can the old version still read the work the customer did five minutes ago? I want to know that before asking the next group of customers to try it.

## Go back to the colleague who raised it

For a colleague in Customer Success, the useful part of a release note is often one paragraph. When will a customer see the warning and how do they get back to the field? I try the steps as I write them. If I have to hunt for the field myself, I can still fix the link before someone has to talk a customer through it.

The exchange works particularly well for me as a remote engineer. A colleague who heard the original request can tell me where my example differs from the customer's setup. If I can, I give them a way to try that exact setup and tell me what happens. It beats asking whether the feature “looks good”.

## Make a mistake in the form

I like to try a form once with a keyboard and get something wrong on purpose. Where does focus go? Does the error tell me what to change? A missing accessible name in a shared component deserves a test there. Getting back to the right field after submitting a whole form deserves a test in the form. Which layer should own the fix becomes much easier to answer once I've tried the task as the person who has to recover from the mistake.

## Use the agent, then read the change

A coding agent can trace a path across an unfamiliar service for me, draft a test or help turn a set of design references into useful CSS. I still need to know which selector we promise to support and whether the test covers a customer opening an old configuration. I'll often try a case I never included in the prompt. It's a good way to discover whether I understand the change well enough to put my name on it.

The question I come back to is quite ordinary. Can the person who asked for this now do the thing they came to do? For the customer at the beginning of this note, the answer only became yes when we let them save the form. That's the point I'd call the feature done.
