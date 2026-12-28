interface MovedPage {
  /** Where the page itself leads. */
  readonly page: string;
  readonly sections: MovedSections;
}

/** Where a page's former sections are now, by their anchor. */
type MovedSections = Readonly<Record<string, string>>;

/**
 * The pages that no longer exist. People have links to them in messages,
 * in their bookmarks and in older versions of M³: each keeps leading to what
 * answers the same question now. The build writes a page at each of these
 * addresses, in every language, that sends its visitor there.
 */
export const MOVED_PAGES: Readonly<Record<string, MovedPage>> = {
  about: {
    page: 'faq#what-is-this-app',
    sections: {
      'about-advanced-features': 'settings-guide',
      'about-background-music': 'run-a-meeting#before',
      'about-media-import': 'add-media#add',
      'about-obs-integration': 'zoom-obs#obs',
      'about-presentation-features': 'run-a-meeting#show',
      'about-zoom-integration': 'zoom-obs',
      'core-media-management': 'add-media',
      'does-m3-work-in-my-language': 'faq#language-support',
      'interface-languages': 'faq#language-support',
      'system-requirements': 'download#requirements',
    },
  },
  'user-guide': {
    page: 'set-up',
    sections: {
      'advanced-obs': 'zoom-obs#obs',
      'advanced-presentation': 'add-media#trim',
      'after-meetings': 'run-a-meeting#after',
      'audio-bible-import': 'add-media#add',
      'audio-configuration': 'zoom-obs#sound',
      'audio-issues': 'fix-a-problem#zoom-sound',
      'audio-troubleshooting': 'fix-a-problem#zoom-sound',
      'background-music-setup': 'run-a-meeting#before',
      'before-meetings': 'run-a-meeting#before',
      'best-practices': 'run-a-meeting',
      'calendar-view': 'run-a-meeting#before',
      'common-issues': 'fix-a-problem',
      'custom-timing': 'add-media#trim',
      'display-tools': 'run-a-meeting#hide',
      'download-and-install': 'download#install',
      'during-meetings': 'run-a-meeting#show',
      'first-launch': 'set-up#first-questions',
      'folder-monitoring-setup': 'add-media#shared-folder',
      'getting-help': 'fix-a-problem#report',
      'hidden-and-missing-media': 'fix-a-problem#media-missing',
      'importing-custom-media': 'add-media#add',
      'keyboard-shortcuts-guide': 'settings-guide#enable-keyboard-shortcuts',
      'main-interface': 'run-a-meeting',
      'managing-imported-media': 'add-media#order',
      'media-display-window': 'run-a-meeting#hide',
      'media-import': 'add-media',
      'media-player-controls': 'run-a-meeting#show',
      'media-presentation': 'run-a-meeting#show',
      'meeting-recordings': 'run-a-meeting#record',
      'obs-scene-management': 'zoom-obs#obs',
      'opening-media-player': 'run-a-meeting#show',
      'organizing-media': 'add-media#order',
      'prepare-media': 'add-media#trim',
      'presenting-the-website': 'run-a-meeting#website',
      'profile-settings-import-export': 'set-up#more',
      'troubleshooting-guide': 'fix-a-problem',
      'user-guide-background-music': 'run-a-meeting#before',
      'user-guide-folder-monitoring': 'add-media#shared-folder',
      'user-guide-forgotten-settings-pin': 'fix-a-problem#pin',
      'user-guide-keyboard-shortcuts':
        'settings-guide#enable-keyboard-shortcuts',
      'user-guide-language-issues': 'fix-a-problem#media-missing',
      'user-guide-media-export': 'add-media#export',
      'user-guide-media-management': 'add-media',
      'user-guide-media-not-downloading': 'fix-a-problem#media-missing',
      'user-guide-meeting-timer': 'timer',
      'user-guide-multiple-congregations': 'set-up#more',
      'user-guide-obs-integration': 'zoom-obs#obs',
      'user-guide-obs-not-working': 'fix-a-problem#obs',
      'user-guide-obs-setup': 'zoom-obs#obs',
      'user-guide-performance-issues': 'fix-a-problem#slow',
      'user-guide-postpone-images': 'zoom-obs#obs',
      'user-guide-scene-switching': 'zoom-obs#obs',
      'user-guide-timer-hand-alert': 'timer#hand',
      'user-guide-timer-parts': 'timer#time',
      'user-guide-timer-quick-access': 'timer#time',
      'user-guide-timer-remote': 'timer#tablet',
      'user-guide-zoom-integration': 'zoom-obs',
      'website-controls': 'run-a-meeting#website',
      'website-presentation': 'run-a-meeting#website',
      'why-audio-config': 'zoom-obs#sound',
      'zoom-audio-settings': 'zoom-obs#sound',
      'zoom-pan': 'run-a-meeting#show',
      'zoom-part-steps': 'zoom-obs#remote-part',
    },
  },
  'using-at-a-kingdom-hall': { page: 'set-up', sections: {} },
};

/** The sections that left a page that still exists. */
export const MOVED_SECTIONS: Readonly<Record<string, MovedSections>> = {
  download: {
    'latest-release': 'download',
    linux: 'download#install',
    macos: 'download#install',
    windows: 'download#install',
  },
  faq: {
    'audio-bible': 'add-media#add',
    'audio-to-zoom': 'zoom-obs#sound',
    'faq-background-music': 'run-a-meeting#before',
    'faq-folder-monitoring': 'add-media#shared-folder',
    'faq-keyboard-shortcuts': 'settings-guide#enable-keyboard-shortcuts',
    'faq-language-issues': 'fix-a-problem#media-missing',
    'faq-media-export': 'add-media#export',
    'faq-media-management': 'add-media',
    'faq-media-not-downloading': 'fix-a-problem#media-missing',
    'faq-meeting-timer': 'timer',
    'faq-multiple-congregations': 'set-up#more',
    'faq-obs-integration': 'zoom-obs#obs',
    'faq-obs-not-working': 'fix-a-problem#obs',
    'faq-obs-setup': 'zoom-obs#obs',
    'faq-postpone-images': 'zoom-obs#obs',
    'faq-presentation-features': 'run-a-meeting',
    'faq-recordings': 'run-a-meeting#record',
    'faq-scene-switching': 'zoom-obs#obs',
    'faq-troubleshooting': 'fix-a-problem',
    'faq-update-interrupted': 'fix-a-problem#update',
    'first-time-setup': 'set-up#first-questions',
    'general-questions': 'faq',
    'hardware-and-software-requirements': 'download#requirements',
    'how-can-i-contribute-some-code': 'faq#support-community',
    'how-do-i-report-an-issue': 'fix-a-problem#report',
    'import-media': 'add-media#add',
    installation: 'download#install',
    'installation-setup': 'set-up',
    'media-download': 'add-media',
    'operating-systems': 'download#requirements',
    'performance-issues': 'fix-a-problem#slow',
    'present-media': 'run-a-meeting#show',
    'specific-dates': 'add-media#add',
    'technical-questions': 'download#requirements',
    translations: 'faq#support-community',
    'zoom-setup': 'zoom-obs',
  },
  'settings-guide': {
    'advanced-users': 'settings-guide',
    'configuration-tips': 'settings-guide',
    'custom-event-shortcuts': 'settings-guide',
    'new-users': 'settings-guide',
    'performance-optimization': 'fix-a-problem#slow',
    'settings-guide-troubleshooting': 'fix-a-problem',
    'timer-remote': 'timer#tablet',
  },
};

const entryOf = <T>(entries: Readonly<Record<string, T>>, key: string) =>
  Object.hasOwn(entries, key) ? entries[key] : undefined;

/**
 * Where a page, or one of its sections, is now.
 * @param page The page's name, such as "user-guide".
 * @param anchor The section's anchor, without "#", if any.
 * @returns The new place, such as "zoom-obs#sound"; undefined when it didn't
 * move.
 */
export const getNewPlace = (page: string, anchor = '') => {
  const moved = entryOf(MOVED_PAGES, page);
  if (moved) return entryOf(moved.sections, anchor) ?? moved.page;
  return entryOf(entryOf(MOVED_SECTIONS, page) ?? {}, anchor);
};
