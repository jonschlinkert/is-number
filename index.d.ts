/**
 * Check if a value is a number.
 *
 * @param num - The value to check
 * @returns `true` if the value is a number, `false` otherwise
 *
 * @example
 * ```
 * import isNumber = require('is-number');
 *
 * isNumber(42);        // => true
 * isNumber('42');      // => true
 * isNumber('hello');   // => false
 * isNumber(NaN);       // => false
 * isNumber(Infinity); // => false
 * ```
 */
declare function isNumber(num: unknown): num is number;

export = isNumber;
