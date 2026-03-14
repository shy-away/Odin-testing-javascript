import capitalize from "./capitalize";

describe("Capitalization function", () => {
  it("capitalizes 'a' to 'A'", () => {
    expect(capitalize("a")).toBe("A");
  });

  it("capitalizes 'b' to 'B'", () => {
    expect(capitalize("b")).toBe("B");
  });

  it("capitalizes 'aa' to 'Aa'", () => {
    expect(capitalize("aa")).toBe("Aa");
  });

  it("capitalizes 'hello' to 'Hello'", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  it("doesn't modify punctuation", () => {
    expect(capitalize("!")).toBe("!");
  });
});
