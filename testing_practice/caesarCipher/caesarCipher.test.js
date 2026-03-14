import caesarCipher from "./caesarCipher";

describe("Caesar ciper", () => {
  it('shifts ("a", 1) to "b"', () => {
    expect(caesarCipher("a", 1)).toEqual("b");
  });

  it('shifts ("a", 2) to "c"', () => {
    expect(caesarCipher("a", 2)).toEqual("c");
  });

  it('shifts ("ab", 1) to "bc"', () => {
    expect(caesarCipher("ab", 1)).toEqual("bc");
  });

  it('shifts ("xyz", 1) to "yza"', () => {
    expect(caesarCipher("xyz", 1)).toEqual("yza");
  });

  it("preserves punctuation", () => {
    expect(caesarCipher("a!", 2)).toEqual("c!");
  });

  it("preserves spacing", () => {
    expect(caesarCipher("a b z", 1)).toEqual("b c a");
  });

  it("preserves capitalization", () => {
    expect(caesarCipher("FuzZy", 3)).toEqual("IxcCb");
  });

  it("shifts all letters correctly", () => {
    expect(
      caesarCipher("the quick brown fox jumps over the lazy dog!", 7),
    ).toEqual("aol xbpjr iyvdu mve qbtwz vcly aol shgf kvn!");

    expect(caesarCipher("SPHINX OF BLACK QUARTS, JUDGE MY VOW.", 13)).toEqual(
      "FCUVAK BS OYNPX DHNEGF, WHQTR ZL IBJ.",
    );
  });

  it('handles negative shift amounts', () => {
    expect(caesarCipher("abc", -1)).toEqual("zab");
  });

  it('handles arbitrarily large shift amounts', () => {
    expect(caesarCipher("abcdefghijklmnopqrstuvwxyz", 500)).toEqual("ghijklmnopqrstuvwxyzabcdef");
    expect(caesarCipher("abcdefghijklmnopqrstuvwxyz", -500)).toEqual("uvwxyzabcdefghijklmnopqrst");
  });
});
