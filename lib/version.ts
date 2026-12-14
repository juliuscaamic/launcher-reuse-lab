export type Version = { sha: string; env: string; deploymentId: string; appEnv: string };

export function version(e: Record<string, string | undefined>): Version {
  return {
    sha: e.VERCEL_GIT_COMMIT_SHA ?? '',
    env: e.VERCEL_ENV ?? '',
    deploymentId: e.VERCEL_DEPLOYMENT_ID ?? '',
    appEnv: e.APP_ENV ?? '',
  };
}
