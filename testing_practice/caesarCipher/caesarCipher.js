/**
 * Encode a string in a Caesar cipher. Preserves punctuation, spacing, and capitalization.
 * @param {string} str Input string
 * @param {number} amnt Shift amount
 * @returns {string}
 */
export default function caesarCipher(str, amnt) {
  const capitalZ = 90;
  const lowercaseZ = 122;

  // normalize amnt to 0 < amnt < 26
  amnt = amnt % 26;
  if (amnt < 0) {
    amnt += 26;
  }

  return str
    .split("")
    .map((e) => {
      if (e.match(/[a-zA-Z]/)) {
        const charCode = e.charCodeAt(0);

        let shifted = charCode + amnt;

        if (
          (charCode <= capitalZ && shifted > capitalZ) ||
          (charCode <= lowercaseZ && shifted > lowercaseZ)
        ) {
          shifted = shifted - 26;
        }

        return String.fromCharCode(shifted);
      } else {
        return e;
      }
    })
    .join("");
}
