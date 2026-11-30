import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Academy from '../pages/academy';
import { ACADEMY_LANGUAGES, ACADEMY_LESSONS, ACADEMY_LEVELS, checkpointFor } from '../data/academyContent';
import { NAV_COMMANDS } from '../lib/navCommands';

jest.mock('../components/Header', () => () => null);

beforeEach(() => {
  window.localStorage.clear();
  window.scrollTo = jest.fn();
});

test('the academy starts at what Java is, with the next level locked', () => {
  render(<Academy />);

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Learn Java from zero, one level at a time');
  expect(screen.getByRole('heading', { level: 2, name: 'What is Java?' })).toBeInTheDocument();
  expect(screen.getByLabelText('From source to output code example')).toHaveTextContent('HelloJava');
  expect(screen.getByRole('link', { name: /Warm up on Win Streak/ })).toHaveAttribute('href', '/practice?problem=win-streak');
  expect(screen.getByRole('button', { name: /Your first Java program/ })).toBeDisabled();
});

test('a wrong check keeps the learner on the level and a correct check unlocks the next one', () => {
  render(<Academy />);

  fireEvent.click(screen.getByRole('radio', { name: 'The browser' }));
  fireEvent.click(screen.getByRole('radio', { name: 'The compiler' }));
  fireEvent.click(screen.getByRole('button', { name: /Check answers/ }));

  expect(screen.getByRole('status')).toHaveTextContent('Read the lesson again');
  expect(screen.getByRole('heading', { level: 2, name: 'What is Java?' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Your first Java program/ })).toBeDisabled();

  fireEvent.click(screen.getByRole('radio', { name: 'javac' }));
  fireEvent.click(screen.getByRole('radio', { name: 'The Java Virtual Machine' }));
  fireEvent.click(screen.getByRole('button', { name: /Check answers/ }));

  expect(screen.getByRole('status')).toHaveTextContent('You passed this level');
  const nextLevel = screen.getByRole('button', { name: /Go to level 2: Your first Java program/ });
  fireEvent.click(nextLevel);

  expect(screen.getByRole('heading', { level: 2, name: 'Your first Java program' })).toBeInTheDocument();
  expect(screen.getByLabelText('A lobby welcome message code example')).toHaveTextContent('LobbyWelcome');
});

test('switching language starts that path at its first basics lesson', () => {
  render(<Academy />);

  fireEvent.click(screen.getByRole('button', { name: 'Python' }));

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Learn Python from zero, one level at a time');
  expect(screen.getByRole('heading', { level: 2, name: 'Count what people type' })).toBeInTheDocument();
  expect(screen.getByLabelText('Most used emote code example')).toHaveTextContent('Counter');
});

test('Java starts with absolute basics and every lesson has a checkpoint and practice problem', () => {
  const firstFour = ACADEMY_LESSONS.filter(lesson => lesson.language === 'java').slice(0, 4).map(lesson => lesson.id);
  expect(firstFour).toEqual([
    'java-what-is-java',
    'java-first-program',
    'java-variables',
    'java-flow',
  ]);

  for (const language of ACADEMY_LANGUAGES) {
    for (const level of ACADEMY_LEVELS) {
      const matches = ACADEMY_LESSONS.filter(lesson => lesson.language === language.id && lesson.level === level);
      expect(matches.length).toBeGreaterThan(0);
    }
  }

  for (const lesson of ACADEMY_LESSONS) {
    expect(lesson.example.length).toBeGreaterThan(40);
    expect(lesson.practice.problemId).toMatch(/^[a-z0-9-]+$/);
    expect(lesson.checklist.length).toBeGreaterThan(0);
    expect(checkpointFor(lesson.id).length).toBeGreaterThan(0);
  }
});

test('the academy is reachable from global navigation search', () => {
  expect(NAV_COMMANDS).toEqual(expect.arrayContaining([
    expect.objectContaining({ label: 'Learn to Code', path: '/academy' }),
  ]));
});
