import type { AppLang } from './i18n.service';
import type { LandingSlug } from './seo-landing.slugs';

/**
 * Hand-written <title> / meta description for single guide + language pairs, based on Search Console queries.
 * They win over seo-landing.meta.ts and over the text generated from the H1 and lead:
 * when you rewrite a guide, update or delete its entry here too.
 */
const SERP_COPY: Partial<Record<LandingSlug, Partial<Record<AppLang, { title: string; description?: string }>>>> = {
  'tor-over-vpn': {
    en: {
      title: 'Onion over VPN (Tor over VPN): What It Is, When to Use It',
      description:
        'Onion over VPN sends your traffic through a VPN first, then through Tor. See what your provider and websites can see, how slow it is and when to use it.',
    },
  },
  'multi-hop-vpn': {
    en: {
      title: 'What Is a Double VPN? Multi-Hop Explained | FollowNet',
      description:
        'A double VPN (multi-hop) sends your traffic through two servers in two countries. See what it protects, what it costs in speed and when to use it.',
    },
    pt: {
      title: 'VPN multi-hop (VPN dupla): o que é e quando usar',
      description:
        'VPN multi-hop envia seu tráfego por dois servidores em dois países. Veja o que isso protege, quanto custa em velocidade e quando vale usar.',
    },
  },
  'webrtc-leak-test': {
    en: {
      title: 'WebRTC Leak Test: Can Websites See Your Real IP?',
      description:
        'Check for a WebRTC leak in your browser for free: connect your VPN, run the IP check and see whether your real address is visible to websites.',
    },
  },
  'wireguard-vs-ikev2': {
    en: {
      title: 'WireGuard vs IKEv2: Speed, Battery, Stability Compared',
      description:
        'WireGuard is usually faster, IKEv2 reconnects better when you switch between Wi‑Fi and mobile data. Compare both in a table and pick one in two minutes.',
    },
  },
  'vpn-not-connecting-iphone': {
    en: {
      title: 'iPhone VPN Not Connecting? 5 Causes and Quick Fixes',
      description:
        'VPN not connecting or not working on iPhone? Check the iOS permission, Wi‑Fi login page, data limit and protocol. The first three steps solve most cases.',
    },
    de: {
      title: 'VPN nicht verbunden auf dem iPhone? 5 Ursachen & Lösungen',
      description:
        'iPhone-VPN verbindet nicht oder lässt sich nicht einschalten? Prüfen Sie iOS-Berechtigung, WLAN-Anmeldung, Datenlimit und Protokoll – mit Checkliste.',
    },
  },
  'amneziawg-vpn-ios': {
    en: {
      title: 'AmneziaWG for iPhone and iPad: iOS App | FollowNet',
      description:
        'Use AmneziaWG on iPhone and iPad with FollowNet: choose it in Settings or let Smart Connect switch to it when plain WireGuard does not connect. Free plan.',
    },
  },
  'dns-vpn-ios': {
    en: {
      title: 'Quad9, Cloudflare or AdGuard DNS on iPhone | FollowNet',
      description:
        'Use Quad9, Cloudflare or AdGuard DNS on your iPhone: pick a preset in FollowNet settings and it applies while the VPN is on. See which one suits you.',
    },
  },
  'free-vpn-mac': {
    en: {
      title: 'Free VPN for Mac: No Credit Card, All Apps | FollowNet',
      description:
        'Free VPN for Mac from the App Store. Protects every app, not just the browser: WireGuard, kill switch, weekly data allowance, no credit card needed.',
    },
  },
  'what-is-a-vpn': {
    de: {
      title: 'Was ist VPN beim iPhone? Einfach erklärt | FollowNet',
      description:
        'VPN auf dem iPhone verschlüsselt die Verbindung aller Apps, etwa im öffentlichen WLAN. Was es schützt, was nicht und ob Sie eines brauchen.',
    },
    pt: {
      title: 'O que é VPN e como funciona no iPhone? | FollowNet',
      description:
        'VPN criptografa a conexão do seu iPhone, inclusive no Wi‑Fi público. Veja como funciona, o que protege, o que não protege e como usar em 5 passos.',
    },
    es: {
      title: '¿Qué es una VPN y cómo funciona en el iPhone?',
    },
    fr: {
      title: 'Qu’est-ce qu’un VPN ? Explication simple pour iPhone',
    },
  },
  'best-vpn-iphone': {
    es: {
      title: 'Mejor VPN para iPhone (iOS): cómo elegir | FollowNet',
      description:
        '¿Cuál es la mejor VPN para iPhone? Lista práctica: app nativa de iOS, privacidad clara, velocidad y límites del plan gratis. Pruébala antes de pagar.',
    },
    pt: {
      title: 'Melhor VPN para iPhone e iPad: como escolher | FollowNet',
      description:
        'Como escolher uma VPN para iPhone e iPad: app nativo do iOS, privacidade clara, velocidade e limites do plano grátis. Teste antes de assinar.',
    },
  },
  'vpn-vs-proxy': {
    es: {
      title: 'VPN vs. proxy: diferencias y cuál elegir | FollowNet',
      description:
        'La diferencia entre VPN y proxy es el alcance: la VPN cubre todo el dispositivo; el proxy, normalmente solo el navegador. Compáralos en una tabla.',
    },
    en: {
      title: 'VPN vs. Proxy: Differences and Which One You Need',
    },
    de: {
      title: 'VPN oder Proxy? Unterschied einfach erklärt | FollowNet',
    },
  },
  'free-vpn-vs-paid': {
    es: {
      title: 'VPN gratis vs. VPN de pago: diferencias y cuál elegir',
      description:
        'VPN gratis o de pago: qué límites tiene cada una, cómo se financian las gratuitas, señales de alarma y cómo decidir en una semana. Con tabla.',
    },
    pt: {
      title: 'VPN grátis vs. VPN paga: diferenças e qual escolher',
      description:
        'VPN grátis ou paga: limites de cada uma, como as grátis se financiam, sinais de alerta e como decidir em uma semana. Com tabela comparativa.',
    },
  },
  'what-is-kill-switch-vpn': {
    en: {
      title: 'VPN Kill Switch: What It Is and How It Works | FollowNet',
    },
    ru: {
      title: 'Kill switch в VPN: что это и как он работает | FollowNet',
    },
    de: {
      title: 'VPN-Kill-Switch: Was ist das und wie funktioniert er?',
    },
    es: {
      title: 'Kill switch de VPN: qué es y cómo funciona | FollowNet',
    },
    fr: {
      title: 'Kill switch VPN : définition et fonctionnement | FollowNet',
    },
    pt: {
      title: 'Kill switch de VPN: o que é e como funciona | FollowNet',
    },
    uk: {
      title: 'Kill switch у VPN: що це і як він працює | FollowNet',
    },
  },
  'vpn-local-network-access': {
    en: {
      title: 'Printer or AirPlay Not Working With a VPN? What to Do',
    },
    ru: {
      title: 'Принтер или AirPlay не работают с VPN? Что делать',
    },
    de: {
      title: 'Drucker oder AirPlay gehen mit VPN nicht? Was tun?',
    },
    es: {
      title: '¿La impresora o AirPlay no funcionan con VPN? Qué hacer',
    },
    fr: {
      title: 'Imprimante ou AirPlay en panne avec un VPN ? Que faire',
    },
    pt: {
      title: 'Impressora ou AirPlay não funcionam com VPN? O que fazer',
    },
    uk: {
      title: 'Принтер або AirPlay не працюють із VPN? Що робити',
    },
  },
  'vpn-free-weekly-limit': {
    de: {
      title: 'FollowNet Free: So funktioniert das Wochenlimit',
    },
  },
  'do-i-need-a-vpn': {
    es: {
      title: '¿Necesito una VPN en el iPhone? Cuándo sí y cuándo no',
    },
    fr: {
      title: 'Ai-je besoin d’un VPN sur iPhone ? Quand oui, quand non',
    },
  },
  'vpn-slow-iphone': {
    es: {
      title: '¿VPN lenta en el iPhone? Causas y cómo acelerarla',
    },
  },
  'vpn-for-mac': {
    es: {
      title: 'VPN para Mac: protege todas las apps | FollowNet',
    },
    fr: {
      title: 'VPN pour Mac : protège toutes les apps | FollowNet',
    },
    pt: {
      title: 'VPN para Mac: protege todos os apps | FollowNet',
    },
  },
};

export function landingSerpCopy(slug: LandingSlug, lang: AppLang): { title?: string; description?: string } {
  return SERP_COPY[slug]?.[lang] ?? {};
}
