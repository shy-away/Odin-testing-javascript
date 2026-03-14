import analyzeArray from "./analyzeArray";

describe('Array analyzer', () => {
  it('return object with properties: average, min, max, length', () => {
    expect(analyzeArray([]).average).toBeDefined();
    expect(analyzeArray([]).min).toBeDefined();
    expect(analyzeArray([]).max).toBeDefined();
    expect(analyzeArray([]).length).toBeDefined();
  });

  it('handles empty array', () => {
    expect(analyzeArray([]).average).toEqual(null);
    expect(analyzeArray([]).min).toEqual(null);
    expect(analyzeArray([]).max).toEqual(null);
    expect(analyzeArray([]).length).toEqual(0);
  });

  it('handles array with one number', () => {
    const results = analyzeArray([1]);

    expect(results.average).toEqual(1);
    expect(results.min).toEqual(1);
    expect(results.max).toEqual(1);
    expect(results.length).toEqual(1);
  });

  it('handles array with two numbers', () => {
    const results = analyzeArray([3, 5]);

    expect(results.average).toEqual(4);
    expect(results.min).toEqual(3);
    expect(results.max).toEqual(5);
    expect(results.length).toEqual(2);
  });

  it('handles larger arrays', () => {
    const results = analyzeArray([1, 8, 3, 4, 2, 6]);

    expect(results).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6
    });
  });

  it('throws errors for string elements', () => {
    expect(() => {
      analyzeArray([1, "a", 5, 3, 7, "b"])
    }).toThrow(TypeError);
  });
});