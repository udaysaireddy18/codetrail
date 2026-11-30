const { LAUNCH_LANGUAGE_IDS, LAUNCH_LANGUAGES, getRunnableLanguages } = require('../languages');

describe('runnable language configuration', () => {
  test('Java is part of the launch set', () => {
    expect(LAUNCH_LANGUAGE_IDS).toEqual(expect.arrayContaining(['java']));
    expect(LAUNCH_LANGUAGES.map(language => language.id)).toContain('java');
  });

  test('problems without an explicit list expose Java as a runnable language', () => {
    expect(getRunnableLanguages({}).map(language => language.id)).toContain('java');
  });

  test('an explicit problem list is still respected', () => {
    const languages = getRunnableLanguages({ runnableLanguages: ['python'] });
    expect(languages.map(language => language.id)).toEqual(['python']);
  });
});
