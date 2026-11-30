#!/usr/bin/env node
'use strict';

// Generates only the player-facing problem summaries used by the static frontend.
// Hidden tests stay in the backend loader and are never written to the site.

const fs = require('fs');
const path = require('path');
const problemsLoader = require('../backend/problemsLoader');

const PUBLIC_FIELDS = [
  'id',
  'title',
  'difficulty',
  'category',
  'tags',
  'description',
  'examples',
  'constraints'
];

function toPublicProblem(problem) {
  const publicProblem = {};
  for (const field of PUBLIC_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(problem, field)) {
      publicProblem[field] = problem[field];
    }
  }
  return publicProblem;
}

function generate() {
  const outputDir = path.join(__dirname, '..', 'frontend', 'data', 'generated');
  const outputFile = path.join(outputDir, 'problems.json');
  const problems = problemsLoader.getAll()
    .map(problem => problemsLoader.getVisibleProblem(problem))
    .filter(Boolean)
    .map(toPublicProblem);

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputFile, `${JSON.stringify(problems, null, 2)}\n`);
  console.log(`Wrote ${problems.length} visible problem summaries to ${path.relative(process.cwd(), outputFile)}`);
}

if (require.main === module) generate();

module.exports = { toPublicProblem };
