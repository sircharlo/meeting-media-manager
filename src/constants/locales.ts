import type { JwLangCode } from 'src/types/jw/lang.d.ts';

// ! This file will be updated by the update-langs script.

export type LanguageValue =
  | 'bzs'
  | 'cmnHans'
  | 'cmnHant'
  | 'de'
  | 'en'
  | 'es'
  | 'et'
  | 'fr'
  | 'hu'
  | 'ilo'
  | 'it'
  | 'ja'
  | 'ko'
  | 'nl'
  | 'pt'
  | 'ptPt'
  | 'ro'
  | 'ru'
  | 'sl'
  | 'sw'
  | 'tl'
  | 'ty'
  | 'uk'
  | 'zh';

// As a sort of rule, let's only enable a language once it's reached a threshold of 50% translated in Crowdin.
// Modify this file along with src/i18n/index.ts to enable a language both on the docs website and in the app.

export const enabled: LanguageValue[] = [
  'cmnHans',
  'de',
  'en',
  'es',
  'et',
  'fr',
  'hu',
  'ilo',
  'it',
  'ja',
  'ko',
  'nl',
  'pt',
  'ptPt',
  'ro',
  'ru',
  'sl',
  'sw',
  'tl',
  'ty',
  'uk',
];

// This is the list of all languages that are configured in Crowdin.

export const locales: {
  englishName: string;
  label: string;
  langcode: JwLangCode;
  signLangCodes?: JwLangCode[];
  value: LanguageValue;
}[] = [
  {
    englishName: 'Chinese Mandarin (Simplified)',
    label: '中文简体（普通话）',
    langcode: 'CHS',
    value: 'cmnHans',
  },
  {
    englishName: 'German',
    label: 'Deutsch',
    langcode: 'X',
    signLangCodes: ['DGS', 'SGS', 'OGS'],
    value: 'de',
  },
  {
    englishName: 'English',
    label: 'English',
    langcode: 'E',
    signLangCodes: [
      'ASL',
      'INS',
      'BSL',
      'AUS',
      'JML',
      'KSI',
      'ISG',
      'ZSL',
      'SGL',
      'NZS',
      'FSL',
      'SAS',
      'ZAS',
      'GHS',
      'SLN',
      'USL',
      'NNS',
      'SWS',
      'WSL',
    ],
    value: 'en',
  },
  {
    englishName: 'Spanish',
    label: 'español',
    langcode: 'S',
    signLangCodes: [
      'LSE',
      'LSA',
      'SCH',
      'LSC',
      'SEC',
      'LSU',
      'LSS',
      'CBS',
      'LSG',
      'BVL',
      'LSM',
      'LSP',
      'SPE',
      'LSV',
      'SHO',
      'LSN',
      'PSL',
      'SCR',
    ],
    value: 'es',
  },
  {
    englishName: 'Estonian',
    label: 'eesti',
    langcode: 'ST',
    signLangCodes: ['STD'],
    value: 'et',
  },
  {
    englishName: 'French',
    label: 'Français',
    langcode: 'F',
    signLangCodes: ['LSF', 'LSQ', 'SBF', 'CGS', 'LSI', 'BRS'],
    value: 'fr',
  },
  {
    englishName: 'Hungarian',
    label: 'magyar',
    langcode: 'H',
    value: 'hu',
  },
  {
    englishName: 'Iloko',
    label: 'Iloko',
    langcode: 'IL',
    value: 'ilo',
  },
  {
    englishName: 'Italian',
    label: 'Italiano',
    langcode: 'I',
    value: 'it',
  },
  {
    englishName: 'Japanese',
    label: '日本語',
    langcode: 'J',
    value: 'ja',
  },
  {
    englishName: 'Korean',
    label: '한국어',
    langcode: 'KO',
    value: 'ko',
  },
  {
    englishName: 'Dutch',
    label: 'Nederlands',
    langcode: 'O',
    signLangCodes: ['NGT', 'SSU', 'VGT'],
    value: 'nl',
  },
  {
    englishName: 'Portuguese (Brazil)',
    label: 'Português (Brasil)',
    langcode: 'T',
    signLangCodes: ['LSB', 'LAS', 'SLM'],
    value: 'pt',
  },
  {
    englishName: 'Portuguese (Portugal)',
    label: 'Português (Portugal)',
    langcode: 'TPO',
    signLangCodes: ['LGP'],
    value: 'ptPt',
  },
  {
    englishName: 'Romanian',
    label: 'Română',
    langcode: 'M',
    value: 'ro',
  },
  {
    englishName: 'Russian',
    label: 'русский',
    langcode: 'U',
    signLangCodes: ['RSL'],
    value: 'ru',
  },
  {
    englishName: 'Slovenian',
    label: 'slovenščina',
    langcode: 'SV',
    signLangCodes: ['SZJ'],
    value: 'sl',
  },
  {
    englishName: 'Swahili',
    label: 'Kiswahili',
    langcode: 'SW',
    value: 'sw',
  },
  {
    englishName: 'Tagalog',
    label: 'Tagalog',
    langcode: 'TG',
    value: 'tl',
  },
  {
    englishName: 'Tahitian',
    label: 'Tahiti',
    langcode: 'TH',
    value: 'ty',
  },
  {
    englishName: 'Ukrainian',
    label: 'українська',
    langcode: 'K',
    value: 'uk',
  },
];
