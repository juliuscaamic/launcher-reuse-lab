import { expect, test } from 'vitest';
import { version } from '@/lib/version';

test('version contract: sha, env, deploymentId, appEnv', () => {
  expect(version({ VERCEL_GIT_COMMIT_SHA: 'abc', VERCEL_ENV: 'preview', VERCEL_DEPLOYMENT_ID: 'dpl_1', APP_ENV: 'preview' }))
    .toEqual({ sha: 'abc', env: 'preview', deploymentId: 'dpl_1', appEnv: 'preview' });
});

test('missing values are empty strings, never undefined', () => {
  expect(Object.values(version({}))).toEqual(['', '', '', '']);
});
