import { expect, test } from 'vitest';
import { slugify } from '@/src/slug';

test('slugify lower-cases and hyphenates words', () => {
  expect(slugify('Plan the Sprint')).toBe('plan-the-sprint');
});

test('slugify collapses punctuation and trims', () => {
  expect(slugify('  Hello,  World! ')).toBe('hello-world');
});

test('slugify returns empty string for only separators', () => {
  expect(slugify('---')).toBe('');
});
