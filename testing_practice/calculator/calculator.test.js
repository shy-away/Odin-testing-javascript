import calculator from "./calculator";

describe("Calculator object", () => {
  it("is an object (truthy)", () => {
    expect(calculator()).toBeTruthy();
  });

  it("has functions add, subtract, divide, and multiply", () => {
    expect(calculator().add).toBeDefined();
    expect(calculator().subtract).toBeDefined();
    expect(calculator().divide).toBeDefined();
    expect(calculator().multiply).toBeDefined();
  });

  it("adds", () => {
    expect(calculator().add(2, 2)).toEqual(4);
    expect(calculator().add(103, 25)).toEqual(128);
    expect(calculator().add(-25, 25)).toEqual(0);

    expect(calculator().add(0.1, 0.2)).toBeCloseTo(0.3);
  });

  it('subtracts', () => {
    expect(calculator().subtract(3, 2)).toEqual(1);
    expect(calculator().subtract(-293, 54)).toEqual(-347);
    expect(calculator().subtract(-4, -6)).toEqual(2);

    expect(calculator().subtract(0.3, 0.2)).toBeCloseTo(0.1);
  });

  it('multiplies', () => {
    expect(calculator().multiply(3, 4)).toEqual(12);
    expect(calculator().multiply(-22, 5)).toEqual(-110);
    expect(calculator().multiply(-6, -3)).toEqual(18);

    expect(calculator().multiply(1.2, 3.3)).toBeCloseTo(3.96);
  });

  it('divides', () => {
    expect(calculator().divide(12, 4)).toEqual(3);
    expect(calculator().divide(-110, 5)).toEqual(-22);
    expect(calculator().divide(-18, -3)).toEqual(6);

    expect(calculator().divide(3.96, 3.3)).toBeCloseTo(1.2);
  });

  it('handles division by 0', () => {
    expect(calculator().divide(3, 0)).toEqual(Infinity);
    expect(calculator().divide(-3, 0)).toEqual(-Infinity);
    expect(calculator().divide(0, 0)).toEqual(NaN);
  });
});
