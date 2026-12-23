---
title: Designing Interfaces for Generative AI
description: A small first look at an interface idea I'm building into agentbahn, my upcoming framework for automating workflows with generative AI.
pubDate: 2026-12-23
tags:
  - generative-ai
  - ui-ux
  - agentbahn
draft: false
---

## The UX of LLMs needs to improve

One of my main interests is the UI/UX of gen AI-based apps. Surprisingly, very little has been done on this front by big labs! What we have is something Slack has had for 10+ years.

UI/UX challenges are due to the text in/out interface of LLMs. OpenAI's Skydive is a glimpse of what the new UX will look like, but it's still not addressing several problems.

Below is a bare-bones demo of what I'm working on. If you know the problem domain, you'll see what's different and where I'm going with this. It's taken me 2 years, tens of iterations, including fully building and using several solutions that went in completely different directions.

![A two-panel card tilted in perspective. The left panel is a diagram of the phrase "the bank of the river" being split into tokens, passed through 12 layers, and pooled into one vector of 768 numbers. The right panel explains the same steps in text titled "How BERT turns text into an embedding", with key terms highlighted and a "Test yourself" button.](./generative-ui-demo.png)

## Why I'm only showing this much

Unfortunately, some people lack open-source etiquette, steal ideas, present them as their own and don't give attribution.

You won't have to wait long to see it, though. It will soon come out as one of the features of agentbahn.

## What is agentbahn?

agentbahn is an all-in-one app that enables several ways of using LLMs to automate things. It's local first, compatible with all your personal subscriptions, safe, and above all it brings back some of the determinism we've traded for using LLMs.

Some features will look familiar, but completely different than the tools we're used to working with these days. Some features will look alien at first because LLMs are alien tech!

agentbahn will be out in alpha in a couple of weeks. Follow me on [X](https://x.com/mikaeilo) to get notified.
