/*!
 * is-number <https://github.com/jonschlinkert/is-number>
 *
 * Copyright (c) 2014-present, Jon Schlinkert.
 * Released under the MIT License.
 */

'use strict';

module.exports = function(num) {
  if (typeof num === 'number') {
    return Number.isFinite(num);
  }
    if (typeof num === 'string' && num.trim()) {
      const parsed = Number(num)
    return Number.isFinite(parsed);
  }
  return false;
};
