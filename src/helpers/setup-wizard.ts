import type { LocationQuery, RouteLocationRaw } from 'vue-router';

/**
 * The setup wizard for one profile. A wizard sets up the profile it opened
 * with, so the main layout shows a new one for another profile (see
 * PageView.vue) instead of reusing the one already open.
 */
export const setupWizardLocation = (congId: string): RouteLocationRaw => ({
  path: '/setup-wizard',
  query: { profile: congId },
});

/** The profile a page's address is for, if any (only the setup wizard's). */
export const pageProfile = ({ query }: { query: LocationQuery }) =>
  typeof query.profile === 'string' ? query.profile : undefined;
