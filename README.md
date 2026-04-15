# @strichbeste/password-utilities

A lightweight JavaScript utility library for **generating** and **validating** strong passwords.

[![npm version](https://img.shields.io/npm/v/@strichbeste/password-utilities.svg)](https://www.npmjs.com/package/@strichbeste/password-utilities)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE.md)

---

## Features

- 🔑 **`generateStrongPassword(length)`** – Generates a random password of a given length using a safe character set
- ✅ **`isStrongPassword(password)`** – Validates whether a password meets strong-password criteria

---

## Installation

**npm:**
```bash
npm install @strichbeste/password-utilities
```

**yarn:**
```bash
yarn add @strichbeste/password-utilities
```

---

## Usage

```js
const { generateStrongPassword, isStrongPassword } = require('@strichbeste/password-utilities');

// Generate a password of length 12 (default)
const password = generateStrongPassword(12);
console.log(password); // e.g. "pC%mD8TpCKn2"

// Generate a password of length 1
console.log(generateStrongPassword(1)); // e.g. "W"

// Validate a password
console.log(isStrongPassword('Hello World'));   // false
console.log(isStrongPassword('pC%mD8TpCKn2')); // true
```

---

## API

### `generateStrongPassword(length = 12) → string`

Generates a random password from the allowed character set:
`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+`

| Parameter | Type   | Default | Description                    |
|-----------|--------|---------|--------------------------------|
| `length`  | number | `12`    | Desired length of the password |

**Returns:** `string`

---

### `isStrongPassword(password) → boolean`

Validates whether a password is considered strong. A strong password must:
- Be **at least 8 characters** long
- Contain at least one **uppercase letter** `[A-Z]`
- Contain at least one **lowercase letter** `[a-z]`
- Contain at least one **digit** `[0-9]`
- Contain at least one **special character** `[!@#$%^&*()_+]`

| Parameter  | Type   | Description               |
|------------|--------|---------------------------|
| `password` | string | The password to validate  |

**Returns:** `boolean`

---

## Running Tests

```bash
npm test
```

Tests are written with [Jest](https://jestjs.io/).

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute.

---

## Security

Please report vulnerabilities via [SECURITY.md](SECURITY.md).

---

## License

[MIT](LICENSE.md) © strichbeste
