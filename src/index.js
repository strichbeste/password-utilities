/**
 * @module @strichbeste/password-utilities
 * A utility library for generating and validating strong passwords.
 */

/**
 * Generates a random password of a given length.
 * Note: This version does not guarantee a strong password on every call.
 * Use generateStrongPassword (fixed) in v1.1.0 for guaranteed strength.
 *
 * @param {number} [length=12] - The desired length of the password.
 * @returns {string} A randomly generated password.
 */
function generateStrongPassword(length = 12) {
  const allowedPasswordCharacters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

  const strongPassword = Array
    .from(
      { length },
      () => {
        const randomAllowedPasswordCharacterIndex =
          Math.floor(Math.random() * allowedPasswordCharacters.length);
        const randomAllowedPasswordCharacter =
          allowedPasswordCharacters.charAt(randomAllowedPasswordCharacterIndex);
        return randomAllowedPasswordCharacter;
      }
    )
    .join('');

  return strongPassword;
}

/**
 * Checks whether a given password is considered strong.
 * A strong password must:
 * - Be at least 8 characters long
 * - Contain at least one uppercase letter [A-Z]
 * - Contain at least one lowercase letter [a-z]
 * - Contain at least one digit [0-9]
 * - Contain at least one special character [!@#$%^&*()_+]
 *
 * @param {string} password - The password to validate.
 * @returns {boolean} True if the password is strong, false otherwise.
 */
function isStrongPassword(password) {
  if (password.length < 8) {
    return false;
  }

  const isPasswordStrong =
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password) &&
    /[!@#$%^&*()_+]/.test(password);

  return isPasswordStrong;
}

module.exports = {
  generateStrongPassword,
  isStrongPassword,
};
