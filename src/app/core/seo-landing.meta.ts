import { AppLang } from './i18n.service';
import { CoreLandingSlug, LandingSlug, landingSlugFromPath, landingLabel } from './seo-landing.slugs';
import type { SeoCopy } from './seo-copy';
import { isExtraLandingSlug } from './seo-landing.extra-slugs';
import { landingSerpCopy } from './seo-landing.serp';

type LandingMeta = Partial<Record<AppLang, SeoCopy>> & { en: SeoCopy };

const M: Record<CoreLandingSlug, LandingMeta> = {
  'vpn-for-iphone': {
    en: {
      title: 'iPhone VPN: What It Does and How to Turn It On | FollowNet',
      ogTitle: 'VPN for iPhone: what it does and how to turn it on',
      description:
        'A VPN for iPhone encrypts every app on Wi‑Fi and mobile data. See how to turn an iOS VPN on, how it differs from Private Relay, and try FollowNet free.',
    },
    ru: {
      title: 'VPN для iPhone — FollowNet | Бесплатный VPN для iOS',
      ogTitle: 'VPN для iPhone — FollowNet',
      description:
        'VPN для iPhone: WireGuard, VLESS Reality, Smart Connect, бесплатный тариф с недельным лимитом. Попробуйте без карты — скачать в App Store.',
    },
  },
  'wireguard-vpn-ios': {
    en: {
      title: 'WireGuard VPN for iOS — FollowNet | Fast iPhone VPN',
      ogTitle: 'WireGuard VPN for iOS — FollowNet',
      description:
        'Native WireGuard on iPhone plus AmneziaWG, Hysteria2, and VLESS Reality when networks block VPNs. Smart Connect picks the best path.',
    },
    ru: {
      title: 'WireGuard VPN для iOS — FollowNet',
      ogTitle: 'WireGuard VPN для iOS — FollowNet',
      description:
        'Нативный WireGuard на iPhone и AmneziaWG, Hysteria2, VLESS Reality при блокировках. Smart Connect выбирает протокол автоматически.',
    },
  },
  'free-vpn-iphone': {
    en: {
      title: 'Free VPN for iPhone: What You Get, How to Set It Up',
      ogTitle: 'Free VPN for iPhone: what you get and how to set it up',
      description:
        'FollowNet is a free VPN for iPhone with core servers and a weekly data limit that resets every Monday. Install it, start as a guest and tap Connect.',
    },
    ru: {
      title: 'Бесплатный VPN для iPhone — FollowNet',
      ogTitle: 'Бесплатный VPN для iPhone — FollowNet',
      description:
        'FollowNet бесплатно на iPhone: недельный лимит, WireGuard и VLESS Reality, Smart Connect, автоподключение и DNS. Premium — безлимит.',
    },
  },
  'vpn-for-ipad': {
    en: {
      title: 'iPad VPN: How to Set It Up and What It Protects | FollowNet',
      ogTitle: 'iPad VPN: how to set it up and what it protects',
      description:
        'A VPN for iPad encrypts traffic from every app, on Wi‑Fi and mobile data. Install FollowNet, allow the VPN once and tap Connect. There’s a Free plan.',
    },
    ru: {
      title: 'VPN для iPad — FollowNet | Бесплатный, защищает все приложения',
      ogTitle: 'VPN для iPad — FollowNet',
      description:
        'VPN для iPad: защищает все приложения на Wi‑Fi и сотовой связи, а не только Safari. WireGuard и Smart Connect, бесплатный тариф без карты. В App Store.',
    },
  },
  'ikev2-vpn-ios': {
    en: {
      title: 'IKEv2 VPN for iOS — FollowNet | Stable on Mobile Networks',
      ogTitle: 'IKEv2 VPN for iOS — FollowNet',
      description:
        'Use IKEv2 on iPhone and iPad for stable reconnects on cellular and Wi‑Fi. FollowNet also offers WireGuard, AmneziaWG, and Smart Connect.',
    },
    ru: {
      title: 'IKEv2 VPN для iOS — FollowNet',
      ogTitle: 'IKEv2 VPN для iOS — FollowNet',
      description:
        'IKEv2 на iPhone и iPad для стабильной работы в мобильных сетях. Также WireGuard, AmneziaWG и Smart Connect.',
    },
  },
  'vpn-for-wifi': {
    en: {
      title: 'VPN for Public Wi‑Fi on iPhone — FollowNet',
      ogTitle: 'VPN for Public Wi‑Fi — FollowNet',
      description:
        'Encrypt traffic on coffee-shop, airport, and hotel Wi‑Fi with FollowNet for iOS. One tap, Auto-connect, and Smart Connect for tricky networks.',
    },
    ru: {
      title: 'VPN для публичного Wi‑Fi на iPhone — FollowNet',
      ogTitle: 'VPN для публичного Wi‑Fi — FollowNet',
      description:
        'Шифруйте трафик в кафе, аэропорту и отеле с FollowNet для iOS. Автоподключение и Smart Connect для сложных сетей.',
    },
  },
  'smart-connect-vpn': {
    en: {
      title: 'Smart Connect VPN — FollowNet | Auto Protocol for iOS',
      ogTitle: 'Smart Connect VPN — FollowNet',
      description:
        'Smart Connect picks among WireGuard, IKEv2, AmneziaWG, Hysteria2, and VLESS Reality with fallbacks and egress checks on iPhone and iPad.',
    },
    ru: {
      title: 'Smart Connect VPN — FollowNet',
      ogTitle: 'Smart Connect VPN — FollowNet',
      description:
        'Smart Connect выбирает среди WireGuard, IKEv2, AmneziaWG, Hysteria2 и VLESS Reality с fallback и проверкой egress на iPhone и iPad.',
    },
  },
  'network-profiles-ios': {
    en: {
      title: 'Network Profiles on iOS: Smart, Public Wi‑Fi, Travel',
      ogTitle: 'Network Profiles — FollowNet',
      description:
        'Exact FollowNet presets: Smart, Public Wi‑Fi, Travel, Restricted — protocol, DNS, Auto-connect, and server mode in one tap.',
    },
    ru: {
      title: 'Профили сети на iOS: Smart, Public Wi‑Fi, Travel | FollowNet',
      ogTitle: 'Профили сети — FollowNet',
      description:
        'Точные пресеты FollowNet: Smart, Public Wi‑Fi, Travel, Restricted — протокол, DNS, автоподключение и режим сервера одним тапом.',
    },
  },
  'amneziawg-vpn-ios': {
    en: {
      title: 'AmneziaWG VPN for iOS — FollowNet | WireGuard, Unblocked',
      ogTitle: 'AmneziaWG for iOS — FollowNet',
      description:
        'AmneziaWG on iPhone and iPad: obfuscated WireGuard that gets through networks blocking standard VPNs. Smart Connect switches to it automatically. Free to try.',
    },
    ru: {
      title: 'AmneziaWG VPN для iOS — FollowNet | WireGuard против блокировок',
      ogTitle: 'AmneziaWG для iOS — FollowNet',
      description:
        'AmneziaWG на iPhone и iPad: маскированный WireGuard, который проходит сети с блокировкой VPN. Smart Connect включает его автоматически. Можно бесплатно.',
    },
  },
  'no-logs-vpn': {
    en: {
      title: 'VPN Privacy on iPhone — FollowNet Data Policy',
      ogTitle: 'VPN Privacy — FollowNet',
      description:
        'Read how FollowNet handles account data, VPN metadata, DNS, analytics, retention, and privacy rights for iOS and Android users.',
    },
    ru: {
      title: 'Приватность VPN на iPhone — политика FollowNet',
      ogTitle: 'Приватность VPN — FollowNet',
      description:
        'Как FollowNet обрабатывает данные аккаунта, VPN-метаданные, DNS и аналитику: цели, сроки хранения и права пользователя.',
    },
  },
  'auto-connect-vpn-ios': {
    en: {
      title: 'Auto-connect VPN for iOS — FollowNet | Wi‑Fi & Cellular',
      ogTitle: 'Auto-connect on iOS — FollowNet',
      description:
        'FollowNet Auto-connect starts VPN on Wi‑Fi, LTE, or any network on iPhone and iPad. Choose Wi‑Fi Only, LTE Only, or Always in Settings.',
    },
    ru: {
      title: 'Автоподключение VPN для iOS — FollowNet',
      ogTitle: 'Автоподключение на iOS — FollowNet',
      description:
        'Автоподключение FollowNet запускает VPN на Wi‑Fi, LTE или любой сети на iPhone и iPad. Режимы: только Wi‑Fi, только LTE или всегда.',
    },
  },
  'dns-vpn-ios': {
    en: {
      title: 'Custom DNS VPN for iPhone — FollowNet | Quad9, Cloudflare',
      ogTitle: 'Custom DNS VPN — FollowNet',
      description:
        'Pick DNS profiles in FollowNet for iOS: system, Quad9, Cloudflare, AdGuard, and more — alongside WireGuard, IKEv2, and Smart Connect.',
    },
    ru: {
      title: 'VPN с DNS для iPhone — FollowNet',
      ogTitle: 'Свой DNS в VPN — FollowNet',
      description:
        'DNS-профили в FollowNet для iOS: системный, Quad9, Cloudflare, AdGuard и другие — вместе с WireGuard, IKEv2 и Smart Connect.',
    },
  },
  'vpn-for-travel': {
    en: {
      title: 'VPN for Travel on iPhone: Roaming & Hotspots | FollowNet',
      ogTitle: 'VPN for Travel — FollowNet',
      description:
        'Stay private on travel SIMs, hotel Wi‑Fi, and airport networks with FollowNet for iOS. Smart Connect adapts to foreign carriers and restrictions.',
    },
    ru: {
      title: 'VPN для путешествий на iPhone — FollowNet',
      ogTitle: 'VPN для путешествий — FollowNet',
      description:
        'Приватность в роуминге, отелях и аэропортах с FollowNet для iOS. Smart Connect подстраивается под зарубежные сети.',
    },
  },
  'best-vpn-iphone': {
    en: {
      title: 'Best VPN for iPhone — FollowNet Features Compared',
      ogTitle: 'Best VPN for iPhone — FollowNet',
      description:
        'Why choose FollowNet on iPhone: native iOS VPN, free tier, WireGuard & IKEv2, Smart Connect, Auto-connect, DNS profiles, Speed Test, and Shortcuts.',
    },
    ru: {
      title: 'Лучший VPN для iPhone — возможности FollowNet',
      ogTitle: 'Лучший VPN для iPhone — FollowNet',
      description:
        'Почему FollowNet на iPhone: нативный iOS VPN, бесплатный тариф, WireGuard и IKEv2, Smart Connect, автоподключение, DNS и Speed Test.',
    },
  },
  'vpn-speed-test-ios': {
    en: {
      title: 'VPN Speed Test for iPhone — FollowNet Built-In Tool',
      ogTitle: 'VPN Speed Test — FollowNet',
      description:
        'Measure download and latency inside FollowNet for iOS before and after connecting. Compare servers and protocols on iPhone and iPad.',
    },
    ru: {
      title: 'Speed Test VPN для iPhone — FollowNet',
      ogTitle: 'Speed Test в FollowNet',
      description:
        'Замер скорости и задержки в FollowNet для iOS до и после подключения. Сравнение серверов на iPhone и iPad.',
    },
  },
  'secure-vpn-iphone': {
    en: {
      title: 'Secure VPN for iPhone — FollowNet Encryption & Privacy',
      ogTitle: 'Secure VPN for iPhone — FollowNet',
      description:
        'FollowNet encrypts traffic with WireGuard, IKEv2, or AmneziaWG on iOS. Auto-connect, DNS hardening, and a clear Privacy Policy for iPhone users.',
    },
    ru: {
      title: 'Безопасный VPN для iPhone — FollowNet',
      ogTitle: 'Безопасный VPN для iPhone — FollowNet',
      description:
        'FollowNet шифрует трафик через WireGuard, IKEv2 или AmneziaWG на iOS. Автоподключение, DNS и прозрачная политика конфиденциальности.',
    },
  },
  'hysteria2-vpn-ios': {
    en: {
      title: 'Hysteria2 VPN for iOS: When Networks Fight Tunnels',
      ogTitle: 'Hysteria2 VPN for iOS — FollowNet',
      description:
        'Use Hysteria2 on iPhone and iPad with FollowNet alongside WireGuard, IKEv2, and AmneziaWG. Smart Connect or manual protocol selection for lossy networks.',
    },
    ru: {
      title: 'Hysteria2 VPN для iOS — FollowNet',
      ogTitle: 'Hysteria2 VPN для iOS — FollowNet',
      description:
        'Hysteria2 на iPhone и iPad в FollowNet рядом с WireGuard, IKEv2 и AmneziaWG. Smart Connect или ручной выбор для сложных сетей.',
    },
  },
  'vpn-chrome-extension': {
    en: {
      title: 'VPN Chrome Extension — FollowNet | Same Account as iOS',
      ogTitle: 'FollowNet VPN for Chrome',
      description:
        'FollowNet Chrome extension for desktop browsing with the same account as iPhone. Free weekly traffic, optional Premium, simple server flow.',
    },
    ru: {
      title: 'VPN-расширение Chrome — FollowNet',
      ogTitle: 'FollowNet VPN для Chrome',
      description:
        'Расширение FollowNet для Chrome: тот же аккаунт, что на iPhone, недельный лимит Free и опциональный Premium.',
    },
  },
  'vpn-widgets-ios': {
    en: {
      title: 'VPN Widgets for iOS — FollowNet Home Screen Status',
      ogTitle: 'VPN Widgets for iOS — FollowNet',
      description:
        'See FollowNet connection status on your iPhone Home Screen. Pair widgets with Auto-connect for public Wi‑Fi and travel networks.',
    },
    ru: {
      title: 'Виджеты VPN для iOS — FollowNet',
      ogTitle: 'Виджеты VPN для iOS — FollowNet',
      description:
        'Статус FollowNet на Home Screen iPhone. Сочетайте виджеты с автоподключением для публичного Wi‑Fi и поездок.',
    },
  },
  'how-to-setup-vpn-iphone': {
    en: {
      title: 'How to Set Up a VPN on iPhone: App or Manual | FollowNet',
      ogTitle: 'How to set up a VPN on iPhone: app or manual',
      description:
        'To set up a VPN on iPhone, install a VPN app, tap Connect and allow the VPN configuration. Manual setup in Settings needs a server address and a login.',
    },
    ru: {
      title: 'Как настроить VPN на iPhone — гайд FollowNet',
      ogTitle: 'Как настроить VPN на iPhone — FollowNet',
      description:
        'Установите FollowNet из App Store, войдите по email-коду, разрешите VPN и подключайтесь в одно касание. Free, Smart Connect, автоподключение.',
    },
  },
  'vpn-for-gaming-iphone': {
    en: {
      title: 'VPN for Gaming on iPhone — FollowNet Latency Tips',
      ogTitle: 'VPN for Gaming on iPhone — FollowNet',
      description:
        'Game on untrusted networks with FollowNet for iOS. WireGuard-first, Smart Connect when filtered, Speed Test for latency — Free and Premium.',
    },
    ru: {
      title: 'VPN для игр на iPhone — FollowNet',
      ogTitle: 'VPN для игр на iPhone — FollowNet',
      description:
        'Игры в ненадёжных сетях с FollowNet для iOS. Сначала WireGuard, Smart Connect при фильтрах, Speed Test для latency — Free и Premium.',
    },
  },
};

export { landingSlugFromPath };

/** True when this slug/lang has a hand-written meta description (not a template or EN fallback). */
export function hasLandingMeta(slug: LandingSlug, lang: AppLang): boolean {
  return !isExtraLandingSlug(slug) && !!M[slug as CoreLandingSlug]?.[lang];
}

const DESCRIPTION_TAIL: Record<AppLang, string> = {
  en: 'FollowNet VPN for iPhone and iPad.',
  ru: 'FollowNet VPN для iPhone и iPad.',
  uk: 'FollowNet VPN для iPhone та iPad.',
  de: 'FollowNet VPN für iPhone und iPad.',
  es: 'FollowNet VPN para iPhone y iPad.',
  fr: 'FollowNet VPN pour iPhone et iPad.',
  pt: 'FollowNet VPN para iPhone e iPad.',
};

/** `<title>` from a page H1 / post title when no hand-written one exists; stays within ~60 chars for SERPs. */
export function titleFromH1(h1: string, label: string): string {
  // Titles that already name the brand skip the "| FollowNet" suffix.
  const brand = (text: string) => (text.includes('FollowNet') ? text : `${text} | FollowNet`);
  if (brand(h1).length <= 60) return brand(h1);
  // The full localized H1 keeps titles unique per language.
  if (h1.length <= 60) return h1;
  // "VPN für iPhone — schnell, privat und einfach" → "VPN für iPhone | FollowNet".
  const head = h1.split(/\s[—–-]\s|:\s/)[0]?.trim() || label;
  // A brand-only head ("FollowNet Premium") would be identical in every language — keep more of the H1.
  // A short but descriptive head ("VPN and iPhone battery") still beats cutting the H1 mid-phrase;
  // one that already names the brand would read "… FollowNet | FollowNet".
  const shortHeadOk = head.length >= 15 && !head.includes('FollowNet');
  if ((head.length >= 25 || shortHeadOk) && brand(head).length <= 60) return brand(head);
  // A leading question is complete on its own: "¿Qué es una VPN? …" → "¿Qué es una VPN? | FollowNet".
  const question = h1.match(/^.{14,58}?\?(?=\s)/)?.[0];
  if (question) return brand(question).length <= 60 ? brand(question) : question;
  const cut = h1.slice(0, 60);
  const comma = cut.lastIndexOf(', ');
  // Prefer ending on a whole clause ("…: unlimited traffic, more locations") over a dangling word.
  if (comma >= 35) return cut.slice(0, comma);
  return cut.replace(/\s+\S*$/, '').replace(/[\s,;:—–-]+$/, '');
}

/** ~155-char meta description from a page lead, in the page's own language. */
export function metaDescriptionFromLead(lead: string, lang: AppLang): string {
  let text = lead.replace(/\s+/g, ' ').trim();
  if (text.length < 110) {
    text = `${text.replace(/[.!?…]?$/, '.')} ${DESCRIPTION_TAIL[lang]}`;
  }
  if (text.length <= 160) return text;
  const cut = text.slice(0, 156);
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (sentenceEnd >= 90) return cut.slice(0, sentenceEnd + 1);
  // A shorter whole sentence plus the product line beats a snippet that stops mid-phrase.
  if (sentenceEnd >= 60) {
    const sentence = cut.slice(0, sentenceEnd + 1);
    return /\bMac/.test(sentence) ? sentence : `${sentence} ${DESCRIPTION_TAIL[lang]}`;
  }
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]+$/, '')}…`;
}

export function getLandingSeoCopy(slug: LandingSlug, lang: AppLang): SeoCopy {
  return { ...baseLandingSeoCopy(slug, lang), ...landingSerpCopy(slug, lang) };
}

function baseLandingSeoCopy(slug: LandingSlug, lang: AppLang): SeoCopy {
  if (isExtraLandingSlug(slug)) {
    const label = landingLabel(slug, lang);
    return {
      title: `${label} — FollowNet`,
      ogTitle: label,
      description: `${label}. FollowNet VPN for iPhone — Free weekly traffic or Premium unlimited.`,
    };
  }
  const block = M[slug];
  if (block[lang]) return block[lang]!;
  const label = landingLabel(slug, lang);
  // Prefer hand-tuned EN meta structure for missing langs without pulling full landing bodies into the initial bundle.
  return {
    title: `${label} — FollowNet`,
    ogTitle: label,
    description: block.en.description,
  };
}

export function getGuidesHubSeoCopy(lang: AppLang): SeoCopy {
  const copy: Record<AppLang, SeoCopy> = {
    en: {
      title: 'iOS VPN Guides — FollowNet | iPhone & iPad Help',
      ogTitle: 'iOS VPN Guides — FollowNet',
      description:
        'FollowNet guides: WireGuard, VLESS Reality, Smart Connect, Free weekly limits, public Wi‑Fi, travel, troubleshooting, and Chrome.',
    },
    ru: {
      title: 'Гайды VPN для iOS — FollowNet',
      ogTitle: 'Гайды VPN для iOS — FollowNet',
      description:
        'Гайды FollowNet: WireGuard, VLESS Reality, Smart Connect, недельный Free, публичный Wi‑Fi, поездки и Chrome.',
    },
    uk: {
      title: 'Гайди VPN для iOS — FollowNet',
      ogTitle: 'Гайди VPN для iOS — FollowNet',
      description:
        'Гайди FollowNet: WireGuard, VLESS Reality, Smart Connect, тижневий Free, публічний Wi‑Fi, подорожі і Chrome.',
    },
    de: {
      title: 'VPN-Ratgeber für iOS — FollowNet',
      ogTitle: 'iOS VPN-Ratgeber — FollowNet',
      description:
        'FollowNet-Ratgeber: WireGuard, VLESS Reality, Smart Connect, Free-Wochenlimit, öffentliches WLAN, Reisen und Chrome.',
    },
    es: {
      title: 'Guías VPN para iOS — FollowNet',
      ogTitle: 'Guías VPN para iOS — FollowNet',
      description:
        'Guías FollowNet: WireGuard, VLESS Reality, Smart Connect, Free semanal, Wi‑Fi público, viajes y Chrome.',
    },
    fr: {
      title: 'Guides VPN pour iOS — FollowNet',
      ogTitle: 'Guides VPN pour iOS — FollowNet',
      description:
        'Guides FollowNet : WireGuard, VLESS Reality, Smart Connect, Free hebdo, Wi‑Fi public, voyages et Chrome.',
    },
    pt: {
      title: 'Guias de VPN para iOS — FollowNet',
      ogTitle: 'Guias de VPN para iOS — FollowNet',
      description:
        'Guias FollowNet: WireGuard, VLESS Reality, Smart Connect, Free semanal, Wi‑Fi público, viagens e Chrome.',
    },
  };
  return copy[lang] ?? copy.en;
}
