---
title: "Savings app: AI reads, rules decide"
summary: "A case study: helping a fictional savings app’s support team answer faster when an investment is missing, without letting AI decide."
role: Design and development
---

## Context

This is a case study: the company, its customers and its data are fictional.

An app lets people track all their savings in one place. About 300 times a week, a customer writes in because a fund they hold (an investment that pools shares or bonds) isn't listed. Their message looks like this one, which translates as "hi, can you add tanagra flexible allocation i eur acc? can't find it":

> salut, vous pouvez ajouter tanagra flexible allocation i eur acc ? je le trouve pas

Someone reads each message, looks the fund up in a reference database, adds it if needed, then replies. It takes about 24 hours a week. The hard part is that the same fund often comes in several versions, with different fees and prices. Pick the wrong version and the customer sees the wrong figures for their savings.

## What I did

- **AI reads, it doesn't decide.** It picks out the fund's name and any clue about its version. It sees neither the customer's contact details nor the reference database.
- **Written rules choose the answer**: add the fund, show the customer it's already there, decline, or ask a question. I started with the first two, which weigh most in handling time.
- **A person stays in charge.** A screen shows each proposal with what's needed to decide, and the reply already written. Only cases whose reliability has been measured go out without them.
- **Mistakes don't all weigh the same.** Adding the wrong fund affects every customer, one question too many bothers a single person. The evaluation takes that into account.
- **A trial mode** compares what the program would have done with what the person decides, before letting it act alone.

## Outcome

On the 30 requests with a known right answer, all 30 proposals are correct. Of the 50 requests in the test set, 15 are handled with no intervention and 35 wait for approval. Applied to the case study's volumes, that is about 5 of the 24 weekly hours.
