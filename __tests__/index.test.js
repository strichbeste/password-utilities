const { generateStrongPassword, isStrongPassword } = require('../src/index');

// ─── generateStrongPassword ───────────────────────────────────────────────────

describe('generateStrongPassword', () => {
  test('returns a string of the specified length', () => {
    expect(generateStrongPassword(1)).toHaveLength(1);
    expect(generateStrongPassword(12)).toHaveLength(12);
    expect(generateStrongPassword(20)).toHaveLength(20);
  });

  test('uses default length of 12 when no argument is provided', () => {
    expect(generateStrongPassword()).toHaveLength(12);
  });

  test('returns a string', () => {
    expect(typeof generateStrongPassword(8)).toBe('string');
  });

  test('only contains allowed characters', () => {
    const allowed = /^[A-Za-z0-9!@#$%^&*()_+]+$/;
    const password = generateStrongPassword(50);
    expect(allowed.test(password)).toBe(true);
  });

  // v1.1.0 fix: generated passwords must ALWAYS be strong
  test('always returns a strong password (fix verification)', () => {
    for (let i = 0; i < 100; i++) {
      const pw = generateStrongPassword(12);
      expect(isStrongPassword(pw)).toBe(true);
    }
  });

  test('always returns a strong password for length 8', () => {
    for (let i = 0; i < 50; i++) {
      const pw = generateStrongPassword(8);
      expect(isStrongPassword(pw)).toBe(true);
    }
  });
});

// ─── isStrongPassword ─────────────────────────────────────────────────────────

describe('isStrongPassword', () => {
  test('returns false for passwords shorter than 8 characters', () => {
    expect(isStrongPassword('Ab1!')).toBe(false);
    expect(isStrongPassword('')).toBe(false);
  });

  test('returns false when no uppercase letter is present', () => {
    expect(isStrongPassword('hello_world1!')).toBe(false);
  });

  test('returns false when no lowercase letter is present', () => {
    expect(isStrongPassword('HELLO_WORLD1!')).toBe(false);
  });

  test('returns false when no digit is present', () => {
    expect(isStrongPassword('HelloWorld!')).toBe(false);
  });

  test('returns false when no special character is present', () => {
    expect(isStrongPassword('HelloWorld1')).toBe(false);
  });

  test('returns false for "Hello World" (contains space, no digit/special)', () => {
    expect(isStrongPassword('Hello World')).toBe(false);
  });

  test('returns true for a valid strong password', () => {
    expect(isStrongPassword('pC%mD8TpCKn2')).toBe(true);
  });

  test('returns true for another valid strong password', () => {
    expect(isStrongPassword('A1b!cDef')).toBe(true);
  });
});
