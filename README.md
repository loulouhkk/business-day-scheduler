# Business Day Scheduler

A small, dependency-free CommonJS library for CRM follow-ups, reminders and task scheduling. Inspired by a real private CRM originally built with Claude Code, this public edition was independently generalized and contains no customer records, credentials, internal configuration or private history.

## Quick start

Copy `scheduler.js` into your Node.js project (Node.js 18+).

```js
const { calendar } = require('./scheduler');
const work = calendar(['2026-12-25']);
work.addBusinessDays('2026-12-24', 1); // '2026-12-28'
work.nextWorkingSlot('2026-12-24', 18); // { date: '2026-12-28', hour: 9 }
```

## API

- `calendar(holidays)`: supply an array of YYYY-MM-DD dates.
- `isBusinessDay(date)`: true for weekdays outside the holiday list.
- `addBusinessDays(date, count)`: move forward or backward, excluding the starting date for nonzero counts.
- `nextBusinessDay(date)`: return the same date if open, or the next open date.
- `nextWorkingSlot(date, hour, start, end)`: find the next permitted whole-hour slot (default 9–18, end exclusive).

Dates are UTC calendar values, not time-zone conversions. Supply the holidays for your jurisdiction. The library does not send emails or store data.

## Tests

Run `node scheduler.js` to execute built-in assertions for holidays, weekends, reverse scheduling and validation.

## Roadmap

- Configurable workweeks and time zones
- Separate test suite and CI
- TypeScript declarations and package distribution
- Community feedback and additional localization examples

## License

MIT. Contributions and issue reports are welcome.
