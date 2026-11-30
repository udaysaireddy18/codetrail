const { toPublicProblem } = require('../../scripts/generate-static-problems');

describe('static problem export', () => {
  it('copies only public problem summary fields', () => {
    const visible = {
      id: 'example-problem',
      title: 'Example Problem',
      difficulty: 'Easy',
      category: 'arrays',
      tags: ['array'],
      description: 'A public description.',
      examples: [{ input: '[1]', output: '1' }],
      constraints: ['1 <= n <= 10'],
      testCases: [{ input: '[1]', expected: 1 }],
      hiddenTestCases: 2,
      totalTests: 3,
      runnableLanguages: ['javascript'],
      starterCode: { javascript: 'function solve() {}' },
      function: 'solve',
      secretMarker: 'hidden-fixture-value'
    };

    const exported = toPublicProblem(visible);
    const serialized = JSON.stringify(exported);

    expect(Object.keys(exported)).toEqual([
      'id', 'title', 'difficulty', 'category', 'tags',
      'description', 'examples', 'constraints'
    ]);
    expect(serialized).toContain('A public description.');
    expect(serialized).not.toContain('testCases');
    expect(serialized).not.toContain('hiddenTestCases');
    expect(serialized).not.toContain('totalTests');
    expect(serialized).not.toContain('runnableLanguages');
    expect(serialized).not.toContain('starterCode');
    expect(serialized).not.toContain('hidden-fixture-value');
  });
});
