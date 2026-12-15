---
title: Descărcări
---

<!-- markdownlint-disable MD025 MD033 -->

# Descărcări

Folosește linkurile de mai jos pentru a descărca cea mai recentă versiune a Meeting Media Manager pentru sistemul tău de operare. Aceste linkuri indică întotdeauna cea mai nouă versiune stabilă.

<script setup lang="ts">
import { data as downloads } from '../../data/version.data.mts'
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import messages from '../../locales/index.ts'
import { kebabToCamelCase } from '../../utils/general.ts'

const { lang } = useData()
const msg = computed(() => {
  const key = kebabToCamelCase(lang.value)
  // @ts-expect-error dynamic index from locales
  return messages[key] || messages.en
})

const daysAgoText = computed(() => {
  if (!downloads.publishedAt) return ''
  const released = new Date(downloads.publishedAt).getTime()
  const now = Date.now()
  const days = Math.floor((now - released) / (1000 * 60 * 60 * 24))
  if (Number.isNaN(days) || days < 0) return ''
  return days === 0
    ? msg.value.releasedToday
    : days === 1
      ? msg.value.released1DayAgo
      : msg.value.releasedXDaysAgo.replace('{days}', days.toString())
})

type Rec = { href: string; label: string }
const recommended = ref<Rec | null>(null)

// Firefox names the processor in its user agent ("Linux aarch64"), but
// Chromium browsers say "Linux x86_64" on every Linux computer, and tell
// only through their client hints.
async function isArm64Linux(ua: string, platform: string) {
  if (/aarch64|arm64/i.test(ua) || /aarch64|arm64/i.test(platform)) return true
  const uaData = (navigator as Navigator & {
    userAgentData?: {
      getHighEntropyValues: (hints: string[]) => Promise<{ architecture?: string; bitness?: string }>
    }
  }).userAgentData
  if (!uaData) return false
  try {
    const { architecture, bitness } = await uaData.getHighEntropyValues(['architecture', 'bitness'])
    return architecture === 'arm' && bitness === '64'
  } catch {
    return false
  }
}

onMounted(async () => {
  const ua = navigator.userAgent || ''
  const platform = navigator.platform || ''
  const isMobile = /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(ua)
  if (isMobile) {
    recommended.value = null
    return
  }

  const isWindows = /Windows/i.test(ua) || /Win/i.test(platform)
  const isMac = /Mac OS X|Macintosh|MacIntel/i.test(ua) || /Mac/i.test(platform)
  const isLinux = /Linux/i.test(ua) && !isAndroid(ua)

  const isIa32 = /\b(ia32|x86)\b/i.test(ua)

  function isAndroid(s: string) { return /Android/i.test(s) }

  if (isWindows) {
    // 32-bit Windows can only run the last version that supports it
    const href = isIa32 ? downloads.win32 : downloads.win64
    const label = isIa32
      ? `${msg.value.windows32Bit} (${downloads.legacyVersion})`
      : msg.value.windows64Bit
    recommended.value = { href, label }
    return
  }

  if (isMac) {
    recommended.value = { href: downloads.macUniversal, label: msg.value.macUniversal }
    return
  }

  if (isLinux) {
    recommended.value = { href: downloads.linux, label: msg.value.linux }
    if (downloads.linuxArm64 && (await isArm64Linux(ua, platform))) {
      recommended.value = {
        href: downloads.linuxArm64,
        label: msg.value.linuxArm64 || messages.en?.linuxArm64,
      }
    }
    return
  }

  recommended.value = null
})
</script>

## Cea mai recentă versiune

- **Versiune**: {{ downloads.version }} <span v-if="daysAgoText">({{ daysAgoText }})</span>

<div v-if="recommended" style="margin: 1rem 0; padding: 1rem; border: 1px solid var(--vp-c-brand-1); border-radius: 8px; background: var(--vp-c-brand-soft);"><strong>{{ msg.recommendedFor }} {{ recommended.label }}</strong>
  <div style="margin-top: .5rem;"><a :href="recommended.href" style="display:inline-block; padding:.5rem 1rem; border-radius:6px; background: var(--vp-c-brand-1); color: white; text-decoration:none;">{{ msg.download }}</a>
  </div>
  <div style="margin-top:.5rem; font-size: .9em; opacity:.8;">Dacă această versiune nu corespunde sistemului tău, alege din opțiunile de mai jos.</div>
</div>

## Windows

- **Windows 64-bit (.exe)**: <a :href="downloads.win64">Descarcă</a>
- **Windows 32-bit (.exe)**, ultima versiune pentru Windows pe 32 de biți ({{ downloads.legacyVersion }}): <a :href="downloads.win32">Descarcă</a>
- **Windows Portable (.exe)**: <a :href="downloads.winPortable">Descarcă</a>

## macOS

- **macOS (Universal) (.dmg)**: <a :href="downloads.macUniversal">Descarcă</a>
- **macOS 12 (Monterey) (.dmg)**, ultima versiune pentru macOS 12 ({{ downloads.legacyVersion }}): <a :href="downloads.macLegacy">Descarcă</a>

## Linux

- **x86_64 (AppImage)**: <a :href="downloads.linux">Descarcă</a>

<ul v-if="downloads.linuxArm64" style="margin-top: -8px;"><li><strong>arm64 (AppImage)</strong>: <a :href="downloads.linuxArm64">Descarcă</a></li></ul>
