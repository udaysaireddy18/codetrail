import { useEffect, useMemo, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Clock, Code2, Lock, Play, RotateCcw, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import { config } from '../config/env';
import { ACADEMY_LANGUAGES, checkpointFor, lessonsFor } from '../data/academyContent';
import { getLanguageDisplayName } from '../utils/languages';

const STORAGE_KEY = 'codearena-academy-progress-v1';

function loadProgress() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Private browsing can block storage. The lesson still works for this visit.
  }
}

function scrollToTop() {
  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function Academy() {
  const [language, setLanguage] = useState('java');
  const [progress, setProgress] = useState({});
  const [activeId, setActiveId] = useState('java-what-is-java');
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState(null);

  const lessons = useMemo(() => lessonsFor(language), [language]);
  const activeIndex = Math.max(0, lessons.findIndex(lesson => lesson.id === activeId));
  const lesson = lessons[activeIndex];
  const questions = checkpointFor(lesson.id);
  const passed = Boolean(progress[lesson.id]?.passed);
  const passedCount = lessons.filter(item => progress[item.id]?.passed).length;
  const previousLesson = lessons[activeIndex - 1];
  const nextLesson = lessons[activeIndex + 1];
  const languageName = getLanguageDisplayName(language);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  useEffect(() => {
    if (!lessons.some(item => item.id === activeId)) {
      const firstOpen = lessons.find(item => !progress[item.id]?.passed) || lessons[0];
      setActiveId(firstOpen.id);
    }
  }, [lessons, activeId, progress]);

  useEffect(() => {
    setAnswers({});
    setFeedback(null);
  }, [activeId]);

  function isUnlocked(index) {
    return index === 0 || Boolean(progress[lessons[index - 1].id]?.passed);
  }

  function chooseLanguage(id) {
    setLanguage(id);
    setActiveId(null);
    setAnswers({});
    setFeedback(null);
  }

  function chooseLesson(index) {
    if (!isUnlocked(index)) return;
    setActiveId(lessons[index].id);
    scrollToTop();
  }

  function checkAnswers() {
    if (passed) {
      setFeedback({ correct: true, message: 'You already passed this level. Pick another level when you are ready.' });
      return;
    }

    const allCorrect = questions.length > 0 && questions.every((question, index) => answers[index] === question.answer);
    const previous = progress[lesson.id] || {};
    const nextProgress = {
      ...progress,
      [lesson.id]: {
        ...previous,
        passed: allCorrect,
        attempts: (previous.attempts || 0) + 1,
        lastResult: allCorrect ? 'passed' : 'retry',
      },
    };
    setProgress(nextProgress);
    saveProgress(nextProgress);
    setFeedback({
      correct: allCorrect,
      message: allCorrect
        ? 'You passed this level. The next level is unlocked.'
        : 'Not quite. Read the lesson again, then try the check once more.',
    });
  }

  function restartPath() {
    const lessonIds = new Set(lessons.map(item => item.id));
    const nextProgress = Object.fromEntries(Object.entries(progress).filter(([id]) => !lessonIds.has(id)));
    setProgress(nextProgress);
    saveProgress(nextProgress);
    setActiveId(lessons[0].id);
    setAnswers({});
    setFeedback(null);
    scrollToTop();
  }

  return (
    <div className="min-h-screen bg-surface-950 text-white">
      <Head>
        <title>Code Academy - Learn to Code - CodeTrail</title>
        <meta name="description" content="Learn Java, JavaScript, Python, and TypeScript from the basics with real examples and level checks." />
        <link rel="canonical" href={`${config.frontend_url}/academy`} />
      </Head>
      <Header />

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
        <div className="rounded-2xl border border-surface-800 bg-gradient-to-br from-surface-900 via-surface-950 to-surface-900 p-6 sm:p-10">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--ca-product-mint)]">
            <Sparkles className="h-4 w-4" aria-hidden="true" /> Code academy
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Learn {languageName} from zero, one level at a time
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-surface-400">
            You do not need to know how to code yet. Every level starts with the idea, shows a real example, then asks a short check.
            Pass the check to unlock the next level. Miss it and you stay here to learn again.
          </p>

          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Choose a language">
            {ACADEMY_LANGUAGES.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseLanguage(item.id)}
                aria-pressed={language === item.id}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  language === item.id
                    ? 'border-primary-400 bg-primary-500/15 text-primary-200'
                    : 'border-surface-700 text-surface-300 hover:border-surface-500 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-surface-400">
            {ACADEMY_LANGUAGES.find(item => item.id === language)?.blurb}
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside aria-label={`${languageName} levels`} className="h-fit rounded-2xl border border-surface-800 bg-surface-900/70 p-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-surface-500">Your path</p>
                <p className="mt-1 text-sm text-surface-300">{passedCount} of {lessons.length} passed</p>
              </div>
              <button
                type="button"
                onClick={restartPath}
                aria-label={`Restart ${languageName} path`}
                className="rounded-lg border border-surface-700 p-2 text-surface-400 hover:border-surface-500 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <ol className="mt-4 space-y-2">
              {lessons.map((item, index) => {
                const unlocked = isUnlocked(index);
                const done = Boolean(progress[item.id]?.passed);
                const active = item.id === lesson.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => chooseLesson(index)}
                      disabled={!unlocked}
                      aria-current={active ? 'step' : undefined}
                      className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-primary-400 bg-primary-500/10'
                          : unlocked
                            ? 'border-surface-800 hover:border-surface-600 hover:bg-surface-800/60'
                            : 'cursor-not-allowed border-surface-900 bg-surface-950/60 opacity-60'
                      }`}
                    >
                      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${done ? 'bg-[var(--ca-product-mint)] text-surface-950' : active ? 'bg-primary-500 text-surface-950' : 'bg-surface-800 text-surface-300'}`}>
                        {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-white">{item.title}</span>
                        <span className="mt-0.5 block text-[11px] text-surface-500">
                          {item.level}{!unlocked ? ' · locked' : ''}
                        </span>
                      </span>
                      {!unlocked && <Lock className="ml-auto mt-1 h-3.5 w-3.5 shrink-0 text-surface-500" aria-hidden="true" />}
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 border-t border-surface-800 pt-4 text-xs leading-5 text-surface-500">
              Finish one level check to unlock the next. Your progress is saved in this browser.
            </p>
          </aside>

          <article className="h-fit rounded-2xl border border-surface-800 bg-surface-900/70">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-surface-800 px-6 py-5 sm:px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-300">
                  Level {activeIndex + 1} of {lessons.length} · {lesson.level} · {languageName}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">{lesson.title}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-surface-400">{lesson.concept}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-lg border border-surface-700 px-3 py-1.5 text-xs text-surface-300">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {lesson.minutes} min
              </span>
            </div>

            <div className="grid gap-6 px-6 py-6 sm:px-8 xl:grid-cols-2">
              <section aria-labelledby="academy-scenario">
                <h3 id="academy-scenario" className="flex items-center gap-2 text-sm font-bold text-white">
                  <Code2 className="h-4 w-4 text-primary-300" aria-hidden="true" /> Where this shows up
                </h3>
                <p className="mt-3 text-sm leading-7 text-surface-300">{lesson.scenario}</p>
                <h4 className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-surface-500">Before you code</h4>
                <ul className="mt-3 space-y-2">
                  {lesson.checklist.map(item => (
                    <li key={item} className="flex gap-2 text-sm text-surface-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ca-product-mint)]" aria-hidden="true" /> {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="academy-example">
                <h3 id="academy-example" className="text-sm font-bold text-white">{lesson.exampleTitle}</h3>
                <pre
                  aria-label={`${lesson.exampleTitle} code example`}
                  className="mt-3 max-h-[28rem] overflow-auto rounded-xl border border-surface-800 bg-surface-950 p-4 text-xs leading-6 text-surface-200"
                >
                  <code>{lesson.example}</code>
                </pre>
                <p className="mt-3 text-sm leading-6 text-surface-400">{lesson.takeaway}</p>
              </section>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-surface-800 px-6 py-5 sm:px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-surface-500">Practice next</p>
                <p className="mt-1 text-sm text-surface-300">
                  {lesson.practice.focus} <span className="text-surface-500">({lesson.practice.difficulty})</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/problems/${encodeURIComponent(lesson.practice.problemId)}`}
                  className="text-sm font-semibold text-surface-300 hover:text-white"
                >
                  Read {lesson.practice.title}
                </Link>
                <Link
                  href={`/practice?problem=${encodeURIComponent(lesson.practice.problemId)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary-500 px-4 py-2.5 text-sm font-bold text-surface-950 hover:bg-primary-400"
                >
                  <Play className="h-4 w-4" aria-hidden="true" /> Warm up on {lesson.practice.title}
                </Link>
              </div>
            </div>

            <section aria-labelledby="academy-check" className="border-t border-surface-800 px-6 py-6 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 id="academy-check" className="text-sm font-bold text-white">Check your understanding</h3>
                  <p className="mt-1 text-xs text-surface-500">Answer both questions to unlock the next level.</p>
                </div>
                {passed && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ca-product-mint)]/15 px-3 py-1 text-xs font-semibold text-[var(--ca-product-mint)]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" /> Passed
                  </span>
                )}
              </div>

              <div className="mt-5 space-y-5">
                {questions.map((question, questionIndex) => (
                  <fieldset key={question.prompt}>
                    <legend className="text-sm font-medium text-surface-200">{questionIndex + 1}. {question.prompt}</legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {question.options.map((option, optionIndex) => (
                        <label
                          key={option}
                          className={`cursor-pointer rounded-lg border px-3 py-2 text-sm transition-colors ${
                            answers[questionIndex] === optionIndex
                              ? 'border-primary-400 bg-primary-500/10 text-white'
                              : 'border-surface-700 text-surface-300 hover:border-surface-500'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`check-${lesson.id}-${questionIndex}`}
                            value={optionIndex}
                            checked={answers[questionIndex] === optionIndex}
                            onChange={() => setAnswers(current => ({ ...current, [questionIndex]: optionIndex }))}
                            className="sr-only"
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={checkAnswers}
                  disabled={passed || questions.some((_, index) => answers[index] === undefined)}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary-500 px-4 py-2.5 text-sm font-bold text-surface-950 hover:bg-primary-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Check answers <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {feedback && (
                  <button
                    type="button"
                    onClick={scrollToTop}
                    className="inline-flex items-center gap-2 rounded-lg border border-surface-600 px-4 py-2.5 text-sm font-semibold text-white hover:border-primary-400 hover:bg-surface-800"
                  >
                    Review this level
                  </button>
                )}
              </div>

              {feedback && (
                <p
                  role="status"
                  className={`mt-4 rounded-lg border px-4 py-3 text-sm ${feedback.correct ? 'border-[var(--ca-product-mint)]/40 text-[var(--ca-product-mint)]' : 'border-amber-500/40 text-amber-200'}`}
                >
                  {feedback.message}
                </p>
              )}

              {passed && nextLesson && (
                <button
                  type="button"
                  onClick={() => chooseLesson(activeIndex + 1)}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-primary-400 px-4 py-2.5 text-sm font-bold text-primary-200 hover:bg-primary-500/10"
                >
                  Go to level {activeIndex + 2}: {nextLesson.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              {passed && !nextLesson && (
                <p className="mt-4 rounded-lg border border-[var(--ca-product-mint)]/40 px-4 py-3 text-sm text-[var(--ca-product-mint)]">
                  You finished the {languageName} path. Well done.
                </p>
              )}
            </section>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-surface-800 px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={() => previousLesson && chooseLesson(activeIndex - 1)}
                disabled={!previousLesson}
                className="inline-flex items-center gap-2 text-sm font-semibold text-surface-300 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous level
              </button>
              <p className="text-xs text-surface-500">Progress saves automatically in this browser.</p>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
