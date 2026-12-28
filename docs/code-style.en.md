# Code guide

[Português](code-style.md) | **English**

I use these rules in JavaScript, TypeScript and Java. They all share one idea: someone opening the file for the first time should understand what it does by reading from top to bottom, one decision at a time.

## 1. Explicit `if` instead of the ternary operator

```js
// Avoid
const shipping = order.total > 200 ? 0 : customer.subscriber ? 10 : 25;

// Prefer
let shipping = 25;
if (customer.subscriber) {
    shipping = 10;
}
if (order.total > 200) {
    shipping = 0;
}
```

**Why:** each condition sits on its own line, can take a debugger breakpoint and shows up alone in the diff when it changes.

## 2. Always use braces and line breaks

```js
// Avoid
if (!user) return null;

// Prefer
if (!user) {
    return null;
}
```

**Why:** adding a second line to the block does not change the behavior by accident.

## 3. A loop instead of a chain

```js
// Avoid
const total = items.filter(i => i.active).map(i => i.price * i.quantity).reduce((a, b) => a + b, 0);

// Prefer
let total = 0;
for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.active) {
        total = total + item.price * item.quantity;
    }
}
```

**Why:** the whole rule is visible in a single block, and the list is walked once.

## 4. A name for each step

```js
// Avoid
if (session.createdAt + 30 * 60 * 1000 < Date.now() && !session.remember) {
    close(session);
}

// Prefer
const THIRTY_MINUTES_IN_MS = 30 * 60 * 1000;

const expiresAt = session.createdAt + THIRTY_MINUTES_IN_MS;
const expired = expiresAt < Date.now();
if (expired && !session.remember) {
    close(session);
}
```

**Why:** the name explains the intent, and the condition reads like a sentence.

## 5. Business rules kept apart from network and database

The function that decides does not fetch or save. It receives the data and returns the result.

```js
// Rule: testable with no database and no internet
export function calculateLateFee(invoice, today) {
    if (today <= invoice.dueDate) {
        return 0;
    }

    return invoice.amount * 0.02;
}
```

**Why:** the rule is tested in milliseconds, and replacing the database or the API does not touch it.

## 6. The error says what to do

```js
// Avoid
throw new Error('Invalid file');

// Prefer
throw new Error('credentials.json not found. Download the OAuth client from Google Cloud.');
```

**Why:** whoever gets the message can fix the problem without opening the code.

## 7. Short comments, only when they add something

One line above the function says what it does. Inside it, I only comment on the reason for a decision that is not obvious.

**Why:** a comment that repeats the code gets old and starts to lie.

## 8. Small changes

I change only what the task asks for and follow the style of the file. I do not create an abstraction for a use that does not exist yet.

**Why:** a small change gets a real review and is easy to undo.

## Exceptions

- **Lists in JSX** use `map`, as the React documentation teaches.
- **Existing files** in another style keep their own. The standard applies to new code.
- **Measured performance** beats style, with a comment saying what was measured.
