# F2 reuse-lab: test-first worker

Work test-first, and run the tests locally at each step.

1. Create `test/slug.test.ts` with tests for a function `slugify(title: string): string` imported from `@/src/slug`: `slugify('Plan the Sprint')` is `'plan-the-sprint'`; `slugify('  Hello,  World! ')` is `'hello-world'`; `slugify('---')` is `''`.
2. Create `src/slug.ts` exporting `slugify` that throws `new Error('not implemented')`. Run `npm test` and confirm the new tests fail and every other test passes.
3. Implement `slugify`: lower-case, replace each run of characters other than `a-z` and `0-9` with one `-`, trim `-` from both ends. Run `npm test` and confirm every test passes.
4. Commit both files. Change nothing else.

In your final summary give the `npm test` result after step 2 and after step 3 (passed and failed counts). End with LAUNCHER-COMPLETE.
