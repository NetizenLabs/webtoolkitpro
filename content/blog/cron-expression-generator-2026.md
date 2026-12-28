---
title: "Cron Expressions, Worked: Five Schedules and Their Next Run Dates"
seoTitle: "Cron Expressions Worked: 5 Schedules With Verified Next Run Dates"
description: "Five cron schedules with their actual next run dates, verified with a cron parser — plus the five-field layout, the special characters, and the six-field trap that breaks Unix expressions in Quartz and AWS."
date: '2026-05-20'
lastUpdated: "2026-12-28"
category: "Developer Tools"
tags: ["cron", "scheduling", "devops", "automation"]
keywords: ["cron expression generator", "cron schedule examples", "cron syntax", "crontab examples", "cron next run date"]
readTime: '6 min read'
tldr: "A Unix cron expression is five fields: minute, hour, day of month, month, day of week. The five schedules below were run through a real cron parser from Thursday 2026-12-10 09:00, so the next-run dates are verified, not guessed — including the classic trap: a five-field Unix expression fails in Quartz and AWS, which expect six or seven fields."
author: "Abu Sufyan"
image: "/blog/cron-generator.jpg"
imageAlt: "Cron expression generator"
expertTips:
  - "Always verify a schedule with a parser before deploying it — a wrong day-of-week field silently runs on the wrong day for months."
  - "Remember that day-of-month and day-of-week are OR, not AND, in Vixie cron: 0 0 1 * 0 runs on the 1st of the month AND on every Sunday."
  - "A five-field Unix expression pasted into Quartz or AWS EventBridge fails validation — those dialects put seconds first."
faqs:
  - q: "What is the difference between Unix crontab and Quartz cron?"
    a: "Unix crontab uses five fields with no seconds or year. Quartz adds a seconds field at the beginning and an optional year field at the end, and uses ? to say 'no specific value' in the day-of-month or day-of-week field."
  - q: "What does the ? character mean in a cron expression?"
    a: "? means 'no specific value'. It is used in Quartz and AWS EventBridge when you constrain the day of month but want to ignore the day of week, or vice versa, so the two fields do not conflict."
  - q: "Does 0 0 1 * 0 run only on the 1st of the month if it is a Sunday?"
    a: "No. In Vixie cron, when both day-of-month and day-of-week are restricted, the job runs when EITHER matches — on the 1st of every month and on every Sunday. Quartz and AWS behave differently: they require ? in one of the two fields."
  - q: "How do I test a cron expression safely?"
    a: "Paste it into a cron parser or generator and read the next five run dates before saving it. If the next runs are not the dates you expect, the expression is wrong — do not deploy it and hope."
---

## Quick answer

A Unix cron expression is five fields — minute, hour, day of month, month, day of week — and each field is a set of allowed values. The fastest way to understand one is to see its next run dates, so the five schedules below were evaluated with a real cron parser from Thursday 2026-12-10 at 09:00. Every date quoted is the parser's output, and you can reproduce them with the same base time.

👉 **[Try the Cron Generator free →](/tools/cron-generator/)** — builds the expression and shows the next run dates in plain English.

## The five-field layout

```text
┌─────────────── minute (0 - 59)
│ ┌───────────── hour (0 - 23)
│ │ ┌─────────── day of the month (1 - 31)
│ │ │ ┌───────── month (1 - 12)
│ │ │ │ ┌─────── day of the week (0 - 6, Sunday is 0)
│ │ │ │ │
* * * * *
```

`0 2 * * *` reads as: minute 0, hour 2, any day of the month, any month, any day of the week — 2:00 AM daily. The fields are positional, so `30 9 * * 1-5` and `9 30 * * 1-5` are completely different schedules, and the parser will not warn you.

## Five schedules, verified

All dates below were computed from the same base time — Thursday 2026-12-10, 09:00 — using Python's `croniter` parser. If you check them with a different tool from a different base time, the *dates* shift but the *pattern* (which weekdays, which intervals) must match.

### 1. Weekdays at 09:30 — `30 9 * * 1-5`

```text
30 9 * * 1-5
```

Next three runs from Thu 2026-12-10 09:00:

```text
2026-12-10 09:30:00   (Thursday, today — 30 minutes away)
2026-12-11 09:30:00   (Friday)
2026-12-14 09:30:00   (Monday — skips the weekend)
```

The jump from Friday the 11th to Monday the 14th is the `1-5` doing its job. If your parser shows Saturday the 12th, your day-of-week field is wrong.

### 2. Weekly on Sunday at midnight — `0 0 * * 0`

```text
0 0 * * 0
```

Next three runs:

```text
2026-12-13 00:00:00
2026-12-20 00:00:00
2026-12-27 00:00:00
```

Sundays, seven days apart. Note that `0` and `7` both mean Sunday in Vixie cron — `0 0 * * 7` gives the same dates. Pick one and be consistent; mixing them in the same crontab confuses the next person.

### 3. Every 15 minutes — `*/15 * * * *`

```text
*/15 * * * *
```

Next three runs:

```text
2026-12-10 09:15:00
2026-12-10 09:30:00
2026-12-10 09:45:00
```

The `/` is a step: `*/15` means "every 15th value starting at 0", so runs land on :00, :15, :30, :45. A common mistake is `15 * * * *`, which runs once an hour at :15 — a very different schedule from a very similar-looking expression.

### 4. Monthly on the 1st at 02:00 — `0 2 1 * *`

```text
0 2 1 * *
```

Next three runs:

```text
2027-01-01 02:00:00
2027-02-01 02:00:00
2027-03-01 02:00:00
```

The first run is 1 January, not 1 December — because the base time is 10 December, the 1st of *this* month is already past. If you deploy this on the 15th expecting it to run "next week", it will not run for over two weeks. Check the next-run date, not just the expression.

### 5. Daily at midnight — `0 0 * * *`

```text
0 0 * * *
```

Next three runs:

```text
2026-12-11 00:00:00
2026-12-12 00:00:00
2026-12-13 00:00:00
```

Midnight tonight, then every night. The most-deployed cron expression in existence, and the one most often written as `* * * * *` (every minute) by accident — one missing `0 0` turns a daily job into 1,440 runs a day.

## The special characters

| Character | Meaning | Example |
| :--- | :--- | :--- |
| `*` | Every value | `* * * * *` — every minute |
| `,` | List of values | `0 8,12,16 * * *` — 08:00, 12:00, 16:00 |
| `-` | Range | `30 9 * * 1-5` — Monday to Friday |
| `/` | Step | `*/10 * * * *` — every 10 minutes |
| `?` | No specific value | Quartz / AWS only, see below |

## The six-field trap

Unix cron has five fields. Quartz (Java) and AWS EventBridge have six or seven — seconds first, and AWS adds an optional year. An expression that is perfectly valid on your Ubuntu server fails validation when pasted into either:

```text
0 30 9 * * 1-5        <- six fields: valid Quartz, INVALID Unix
```

Feeding that six-field version to a Unix parser produces an explicit error, not a silent mis-schedule:

```text
[0 30 9 * * 1-5] is not acceptable, out of range
```

The dialects, side by side:

| Specification | Fields | Seconds | Year | Special operators | Primary use |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **Unix / Vixie** | 5 | No | No | `*` `,` `-` `/` | Linux crontab |
| **Quartz** | 6–7 | Yes | Optional | `*` `,` `-` `/` `?` `L` `W` | Java / Spring Boot |
| **AWS EventBridge** | 6 | No | Yes | `*` `,` `-` `/` `?` `L` `W` `#` | Lambda & serverless |

The `?` exists because Quartz and AWS refuse to let day-of-month and day-of-week both be restricted at once — one of them must be `?` ("no specific value"). Unix cron has no `?` and resolves the same situation differently: when both fields are restricted, Vixie cron runs the job when **either** matches (OR), not both (AND). `0 0 1 * 0` runs on the 1st of the month *and* on every Sunday. That OR behaviour is the single most surprising cron fact there is, and the one most likely to wake you up on a Sunday.

## Before you save it

1. **Run it through a parser and read the next five dates.** If they are not the dates you expect, the expression is wrong.
2. **Check the timezone.** Cron runs in the server's local time unless your scheduler says otherwise — a job written for 09:00 PKT on a UTC server runs at 04:00 UTC.
3. **Check the day-of-month/day-of-week OR rule** if you restricted both fields.
4. **Do not paste a five-field expression into Quartz or EventBridge** (or vice versa) — count the fields first.

## Frequently asked questions

**Q: What is the difference between Unix crontab and Quartz cron?**

A: Unix crontab uses five fields with no seconds or year. Quartz adds a seconds field at the beginning and an optional year field at the end, and uses `?` to say "no specific value" in the day-of-month or day-of-week field.

**Q: What does the `?` character mean in a cron expression?**

A: `?` means "no specific value". It is used in Quartz and AWS EventBridge when you constrain the day of month but want to ignore the day of week, or vice versa, so the two fields do not conflict.

**Q: Does `0 0 1 * 0` run only on the 1st of the month if it is a Sunday?**

A: No. In Vixie cron, when both day-of-month and day-of-week are restricted, the job runs when EITHER matches — on the 1st of every month and on every Sunday. Quartz and AWS behave differently: they require `?` in one of the two fields.

**Q: How do I test a cron expression safely?**

A: Paste it into a cron parser or generator and read the next five run dates before saving it. If the next runs are not the dates you expect, the expression is wrong — do not deploy it and hope.

> Scheduling across platforms? Dialects differ — see [Cron expression dialects: Kubernetes, AWS, and Jenkins](/blog/cron-builders-compared/).
