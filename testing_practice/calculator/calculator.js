export default function calculator() {
  return {
    /**
     * Adds two numbers.
     * @param {number} a
     * @param {number} b
     * @returns {number}
     */
    add(a, b) {
      return a + b;
    },

    /**
     * Subtracts two numbers.
     * @param {number} a
     * @param {number} b
     * @returns {number}
     */
    subtract(a, b) {
      return a - b;
    },

    /**
     * Multiplies two numbers.
     * @param {number} a
     * @param {number} b
     * @returns {number}
     */
    multiply(a, b) {
      return a * b;
    },

    /**
     * Divides two numbers.
     * @param {number} a 
     * @param {number} b 
     * @returns {number}
     */
    divide(a, b) {
      return a / b;
    },
  };
}
