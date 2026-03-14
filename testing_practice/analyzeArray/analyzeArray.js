/**
 * Analyze an array of numbers. Ignores strings.
 * @param {Array<number>} arr
 * @returns {Results}
 *
 * @typedef {Object} Results
 * @property {number} average
 * @property {number} min
 * @property {number} max
 * @property {number} length
 */
export default function analyzeArray(arr) {
  let average = null;
  let min = null;
  let max = null;

  let length = arr.length;

  if (length > 0) {
    min = arr[0];
    max = arr[0];

    let sum = 0;

    for (const num of arr) {
      if (typeof num === "string") {
        throw new TypeError();
      }

      sum = sum + num;

      if (num > max) {
        max = num;
      }
      if (num < min) {
        min = num;
      }
    }

    average = sum / length;
  }

  return {
    average,
    min,
    max,
    length,
  };
}
