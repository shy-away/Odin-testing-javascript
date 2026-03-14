import reverseString from "./reverseString";

describe("String reversing function", () => {
  it("reverses 'ab' to 'ba'", () => {
    expect(reverseString("ab")).toBe("ba");
  });

  it("reverses 'abc' to 'cba'", () => {
    expect(reverseString("abc")).toBe("cba");
  });

  it("reverses 'a*b?c' to 'c?b*a'", () => {
    expect(reverseString("a*b?c")).toBe("c?b*a");
  });
});
