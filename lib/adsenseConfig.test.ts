import { describe, it, expect } from 'vitest';
import { isPreviewEnvironment, shouldLoadAdSense } from './adsenseConfig';

describe('adsenseConfig', () => {
  it('desactiva AdSense en entornos Cloudflare Pages preview o ramas distintas de main', () => {
    expect(isPreviewEnvironment({ CF_PAGES_ENVIRONMENT: 'preview' })).toBe(true);
    expect(shouldLoadAdSense({ CF_PAGES_ENVIRONMENT: 'preview' })).toBe(false);

    expect(isPreviewEnvironment({ CF_PAGES_BRANCH: 'feat/pezcode-inicio' })).toBe(true);
    expect(shouldLoadAdSense({ CF_PAGES_BRANCH: 'feat/pezcode-inicio' })).toBe(false);

    expect(isPreviewEnvironment({ GITHUB_REF_NAME: 'feat/pezcode-inicio' })).toBe(true);
    expect(shouldLoadAdSense({ GITHUB_REF_NAME: 'feat/pezcode-inicio' })).toBe(false);
    expect(shouldLoadAdSense({ NODE_ENV: 'development' })).toBe(false);
  });

  it('permite AdSense en producción (main) salvo desactivación explícita', () => {
    expect(isPreviewEnvironment({ CF_PAGES_ENVIRONMENT: 'production', CF_PAGES_BRANCH: 'main' })).toBe(false);
    expect(shouldLoadAdSense({ CF_PAGES_ENVIRONMENT: 'production', CF_PAGES_BRANCH: 'main' })).toBe(true);
    expect(
      shouldLoadAdSense({
        CF_PAGES_ENVIRONMENT: 'production',
        CF_PAGES_BRANCH: 'main',
        NEXT_PUBLIC_DISABLE_ADSENSE: 'true',
      })
    ).toBe(false);
  });
});
