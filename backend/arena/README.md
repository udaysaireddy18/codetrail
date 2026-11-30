# CodeTrail arena kit

The open code runner and original problem set for CodeTrail.

- `runner/` grades a player's JavaScript, Python, TypeScript or Java function
  against tests. Code runs on a [Judge0](https://github.com/judge0/judge0)
  server (`JUDGE0_URL`).
  The local executor (`CODEARENA_RUNNER=local`) is not a sandbox and is only
  for development and validating reference solutions.
- `problems/` holds the original problem set; `solutions/` holds JavaScript, Python
  and Java references for each.
- A runner outage is reported as `unavailable` and must never count against a
  player.

From `backend/`:

```bash
npm test                   # includes the runner tests (tests/arenaRunner.test.js, tests/arenaValidate.test.js)
npm run validate:problems  # all references must pass every problem
```

Local validation needs `node`, `python3`, `java` and `javac` on `PATH`. On machines
where those live behind different names, set `NODE_BINARY`, `PYTHON_BINARY`,
`JAVA_BINARY` and `JAVAC_BINARY` to the executables to use.

See [docs/problems.md](docs/problems.md) to add a problem.
