import type { AppLang } from './i18n.service';

type BlogSeoMeta = { title: string; excerpt: string };

/** Title/excerpt for EXTRA blog posts — keeps full bodies out of the initial SEO bundle. */
export const EXTRA_BLOG_SEO: Record<string, Record<AppLang, BlogSeoMeta>> = {
  'vpn-control-widget': {
    en: { title: 'FollowNet VPN Control widget: status and connect without opening the app', excerpt: 'What the Home Screen / Control-style widget shows, how it talks to the tunnel, and the states that need the full app.' },
    ru: { title: 'Виджет VPN Control FollowNet: статус и подключение без открытия приложения', excerpt: 'Что показывает виджет, как он связан с туннелем и какие состояния требуют полного приложения.' },
    uk: { title: 'Віджет VPN Control FollowNet: статус і підключення без відкриття застосунку', excerpt: 'Що показує віджет, як він пов’язаний із тунелем і які стани потребують повного застосунку.' },
    de: { title: 'FollowNet VPN Control Widget: Status und Connect ohne die App zu öffnen', excerpt: 'Was das Home-Screen- / Control-Widget zeigt, wie es mit dem Tunnel spricht und welche Zustände die volle App brauchen.' },
    es: { title: 'Widget VPN Control de FollowNet: estado y conexión sin abrir la app', excerpt: 'Qué muestra el widget de Home Screen / Control, cómo habla con el túnel y qué estados requieren la app completa.' },
    fr: { title: 'Widget VPN Control FollowNet : statut et connexion sans ouvrir l’app', excerpt: 'Ce que montre le widget Home Screen / Control, comment il parle au tunnel, et les états qui exigent l’app complète.' },
    pt: { title: 'Widget VPN Control do FollowNet: status e conexão sem abrir o app', excerpt: 'O que o widget de Home Screen / Control mostra, como fala com o túnel e quais estados precisam do app completo.' },
  },
  'chrome-extension-architecture': {
    en: { title: 'Inside FollowNet for Chrome: proxy, Kill Switch, ad lists, shared plan', excerpt: 'A clear map of what the desktop extension is — and the hard line where protection ends.' },
    ru: { title: 'Как устроен FollowNet для Chrome: прокси, Kill Switch, списки рекламы, общий тариф', excerpt: 'Понятная карта того, что умеет десктопное расширение — и жёсткая граница, где защита кончается.' },
    uk: { title: 'Як влаштований FollowNet для Chrome: проксі, Kill Switch, списки реклами, спільний тариф', excerpt: 'Зрозуміла карта того, що вміє десктопне розширення — і жорстка межа, де захист закінчується.' },
    de: { title: 'Inside FollowNet für Chrome: Proxy, Kill Switch, Ad-Listen, gemeinsamer Plan', excerpt: 'Eine klare Karte dessen, was die Desktop-Erweiterung ist — und die harte Linie, wo der Schutz endet.' },
    es: { title: 'Dentro de FollowNet para Chrome: proxy, Kill Switch, listas de ads, plan compartido', excerpt: 'Un mapa claro de qué es la extensión de escritorio — y la línea dura donde termina la protección.' },
    fr: { title: 'Inside FollowNet pour Chrome : proxy, Kill Switch, listes pubs, forfait partagé', excerpt: 'Une carte claire de ce qu’est l’extension desktop — et la ligne dure où la protection s’arrête.' },
    pt: { title: 'Por dentro do FollowNet para Chrome: proxy, Kill Switch, listas de ads, plano compartilhado', excerpt: 'Um mapa claro do que a extensão desktop é — e a linha dura onde a proteção termina.' },
  },
};
