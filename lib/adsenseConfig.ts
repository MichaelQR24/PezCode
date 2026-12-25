export function isPreviewEnvironment(env: Record<string, string | undefined> = process.env): boolean {
  const { CF_PAGES_ENVIRONMENT, CF_PAGES_BRANCH, GITHUB_REF_NAME } = env;

  return (
    CF_PAGES_ENVIRONMENT === 'preview' ||
    (Boolean(CF_PAGES_BRANCH) && CF_PAGES_BRANCH !== 'main') ||
    (Boolean(GITHUB_REF_NAME) && GITHUB_REF_NAME !== 'main')
  );
}

export function shouldLoadAdSense(env: Record<string, string | undefined> = process.env): boolean {
  return (
    !isPreviewEnvironment(env) &&
    env.NODE_ENV !== 'development' &&
    env.NEXT_PUBLIC_DISABLE_ADSENSE !== 'true'
  );
}
