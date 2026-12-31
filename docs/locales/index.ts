/* eslint-disable perfectionist/sort-imports */
import {
  enabled as baseEnabled,
  type LanguageValue,
} from '../../src/constants/locales.ts';

export { locales as localeOptions } from '../../src/constants/locales.ts';

export const enabled: LanguageValue[] = baseEnabled.filter((l) => l !== 'en');

// ! This file will be updated by the update-langs script.

// 100.0% translated as of 2026-12-31
import en from './en.json' with { type: 'json' };

// 99.0% translated as of 2026-12-31
import cmnHans from './cmn-hans.json' with { type: 'json' };

// 98.9% translated as of 2026-12-31
import ru from './ru.json' with { type: 'json' };

// 98.9% translated as of 2026-12-31
import uk from './uk.json' with { type: 'json' };

// 98.8% translated as of 2026-12-31
import ja from './ja.json' with { type: 'json' };

// 98.8% translated as of 2026-12-31
import ko from './ko.json' with { type: 'json' };

// 98.7% translated as of 2026-12-31
import hu from './hu.json' with { type: 'json' };

// 98.6% translated as of 2026-12-31
import et from './et.json' with { type: 'json' };

// 98.6% translated as of 2026-12-31
import sl from './sl.json' with { type: 'json' };

// 98.6% translated as of 2026-12-31
import sw from './sw.json' with { type: 'json' };

// 98.4% translated as of 2026-12-31
import fr from './fr.json' with { type: 'json' };

// 98.4% translated as of 2026-12-31
import nl from './nl.json' with { type: 'json' };

// 98.4% translated as of 2026-12-31
import pt from './pt.json' with { type: 'json' };

// 98.4% translated as of 2026-12-31
import ptPt from './pt-pt.json' with { type: 'json' };

// 98.4% translated as of 2026-12-31
import ty from './ty.json' with { type: 'json' };

// 98.3% translated as of 2026-12-31
import it from './it.json' with { type: 'json' };

// 98.2% translated as of 2026-12-31
import ro from './ro.json' with { type: 'json' };

// 98.1% translated as of 2026-12-31
import es from './es.json' with { type: 'json' };

// 97.9% translated as of 2026-12-31
import de from './de.json' with { type: 'json' };

// 97.2% translated as of 2026-12-31
import ilo from './ilo.json' with { type: 'json' };

// 96.9% translated as of 2026-12-31
import tl from './tl.json' with { type: 'json' };

// 1.2% translated as of 2026-12-31
// import bzs from './bzs.json' with { type: 'json' };

// 0.9% translated as of 2026-12-31
// import zh from './zh.json' with { type: 'json' };

// 0.8% translated as of 2026-12-31
// import cmnHant from './cmn-hant.json' with { type: 'json' };

const messages: Partial<Record<LanguageValue, Partial<typeof en>>> = {
  cmnHans,
  de,
  en,
  es,
  et,
  fr,
  hu,
  ilo,
  it,
  ja,
  ko,
  nl,
  pt,
  ptPt,
  ro,
  ru,
  sl,
  sw,
  tl,
  ty,
  uk,
};

export default messages;
