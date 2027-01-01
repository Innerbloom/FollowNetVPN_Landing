import { AppLang } from './i18n.service';
import { CoreLandingSlug, LANDING_SLUGS, type LandingSlug } from './seo-landing.slugs';
import { RU } from './seo-landing.content.ru';
import { DE } from './seo-landing.content.de';
import { ES } from './seo-landing.content.es';
import { FR } from './seo-landing.content.fr';
import { PT } from './seo-landing.content.pt';
import { UK } from './seo-landing.content.uk';
import { extraLandingContent, isExtraLandingSlug, type ExtraLandingSlug } from './seo-landing.extra-guides';

/** Real app screens (src/assets/screenshots/guide/<shot>-320|640.webp). */
export type LandingShot =
  | 'connect'
  | 'protocol'
  | 'dns'
  | 'autoconnect'
  | 'speedtest'
  | 'servers'
  | 'settings'
  | 'stats'
  | 'premium';

export interface LandingSection {
  title: string;
  body: string;
  /** Optional app screenshot shown under the section text. */
  image?: LandingShot;
  imageCaption?: string;
}

export interface LandingSteps {
  title: string;
  items: string[];
}

export interface LandingTable {
  title: string;
  head: string[];
  rows: string[][];
}

export interface LandingFaqItem {
  q: string;
  a: string;
}

export interface LandingContent {
  h1: string;
  lead: string;
  sections: LandingSection[];
  bullets: string[];
  cta: string;
  faq: LandingFaqItem[];
  /** Numbered how-to, rendered after the sections. */
  steps?: LandingSteps;
  /** Comparison table, rendered after the steps. */
  table?: LandingTable;
}

const CTA = 'Download on the App Store';

const EN: Record<CoreLandingSlug, LandingContent> = {
  'vpn-for-iphone': {
    h1: 'VPN for iPhone: what it does and how to turn it on',
    lead:
      'A VPN for iPhone encrypts traffic from every app on Wi‑Fi and mobile data. Install an app, allow the VPN once, then tap Connect.',
    sections: [
      {
        title: 'What a VPN does on your iPhone',
        body:
          'With the VPN on, your iPhone sends all traffic through an encrypted tunnel to a VPN server. The café, hotel or airport Wi‑Fi and your mobile carrier see only that you are connected to a VPN, not which sites and apps you open. Sites see the server’s IP address instead of yours. It covers every app, not just Safari.',
        image: 'connect',
        imageCaption: 'One tap on Connect turns the VPN on.',
      },
      {
        title: 'What a VPN can’t do',
        body:
          'A VPN doesn’t stop phishing, malware or scam messages, and it doesn’t hide you from services you are signed in to: Google, Instagram or your bank still know it’s you. Use it for privacy on networks you don’t control, and keep iOS updated for the rest.',
      },
      {
        title: 'Does the iPhone have a built-in VPN?',
        body:
          'Not a ready-to-use one. iOS has a VPN client for IKEv2, IPSec and L2TP under Settings → General → VPN & Device Management, but it needs a server address and login from someone, usually your employer. iCloud Private Relay is not a VPN either: it is part of iCloud+, protects mainly Safari, and you can’t pick a server country. For every app and a choice of server, you need a VPN app.',
      },
      {
        title: 'How to tell the VPN is on, and how to turn it off',
        body:
          'When the VPN is connected, a VPN icon appears in the status bar; on iPhones with Face ID, swipe down from the top-right corner to see it in Control Center. Once a VPN app is installed, a VPN switch also appears in Settings. To turn it off, tap Disconnect in the app or flip that switch. Old profiles you no longer use can be deleted in Settings → General → VPN & Device Management.',
      },
      {
        title: 'FollowNet on iPhone',
        body:
          'FollowNet starts on the Smart protocol, which picks a working option for the current network and falls back to another if a connection fails. You can also choose IKEv2, WireGuard, AmneziaWG or Hysteria2 in Settings → VPN Protocol. Settings → Auto-connect turns the VPN on by itself on Wi‑Fi, on mobile data or always, and Settings → Kill switch blocks the internet if the VPN drops unexpectedly. There is also a Home Screen widget, a Control Center control and Apple Shortcuts.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect turns the VPN on when you join Wi‑Fi.',
      },
      {
        title: 'Free plan and Premium',
        body:
          'The Free plan gives you core servers and a weekly traffic limit that resets every Monday, so you can try FollowNet on your own networks first. Premium unlocks all servers and removes the weekly limit for up to 5 devices. One account works on iPhone, iPad, Mac and Android, and you can start in guest mode without an account.',
      },
    ],
    steps: {
      title: 'How to turn on a VPN on iPhone',
      items: [
        'Download FollowNet from the App Store.',
        'Open the app and continue as a guest, or sign in with Apple, Google or a one-time email code.',
        'Tap Connect and choose Allow when iOS asks to add VPN configurations, then confirm with Face ID, Touch ID or your passcode.',
        'Check for the VPN icon in the status bar or Control Center.',
        'Set Settings → Auto-connect to Wi‑Fi only and turn on Settings → Kill switch.',
      ],
    },
    table: {
      title: 'VPN options on iPhone compared',
      head: ['Option', 'What it protects', 'Good to know'],
      rows: [
        ['VPN app such as FollowNet', 'Every app, on Wi‑Fi and mobile data', 'You choose the server; Free has a weekly limit'],
        ['iCloud Private Relay', 'Mainly Safari', 'Needs iCloud+; no choice of server country'],
        ['VPN set up by hand in iOS Settings', 'Every app', 'Needs a server and login, usually from work'],
        ['No VPN', 'Nothing extra', 'HTTPS hides page content, but the network sees which sites you visit'],
      ],
    },
    bullets: [
      'A VPN encrypts every app, on Wi‑Fi and mobile data',
      'iOS has a VPN client, not a VPN service',
      'iCloud Private Relay mainly covers Safari',
      'The VPN icon tells you it’s on',
      'Auto-connect and Kill switch keep you covered without thinking',
    ],
    cta: CTA,
    faq: [
      { q: 'Does the iPhone have a free built-in VPN?', a: 'No. iOS can connect to a VPN server you already have, but it doesn’t come with one. iCloud Private Relay is a paid iCloud+ feature for Safari, not a full VPN.' },
      { q: 'Is there a free VPN for iPhone?', a: 'Yes. FollowNet has a Free plan with core servers and a weekly traffic limit that resets every Monday. Premium removes the limit.' },
      { q: 'Should I keep the VPN on all the time?', a: 'On public and unfamiliar Wi‑Fi, yes. Settings → Auto-connect can handle it for you. If one site misbehaves, send it outside the VPN in Settings → Split tunneling.' },
      { q: 'Does a VPN drain the iPhone battery?', a: 'It uses a little extra power for encryption. WireGuard is light on the battery, and Auto-connect on Wi‑Fi only keeps the VPN off when you don’t need it.' },
      { q: 'How do I check that the VPN works?', a: 'Look for the VPN icon, then open the IP check page on this site: it should show the VPN server’s location, not your own.' },
      { q: 'How do I turn off the VPN on iPhone?', a: 'Tap Disconnect in the app or use the VPN switch in Settings. After a manual Disconnect the internet works normally; the kill switch only acts when the VPN drops by itself.' },
      { q: 'Does FollowNet work on iPad and Mac?', a: 'Yes. One account works on iPhone, iPad, Mac and Android. Premium covers up to 5 devices.' },
    ],
  },
  'wireguard-vpn-ios': {
    h1: 'WireGuard VPN for iOS — fast and modern',
    lead:
      'FollowNet includes native WireGuard on iPhone and iPad, plus AmneziaWG and other protocols when networks block standard VPNs. Smart Connect can switch for you so you stay connected without guessing.',
    sections: [
      {
        title: 'Why WireGuard on iOS?',
        body:
          'WireGuard is lightweight, uses modern cryptography, and typically delivers lower latency than older VPN protocols. On iPhone and iPad it is a strong default for browsing, messaging, video calls, and many streaming or gaming sessions on calm networks.',
      },
      {
        title: 'How to enable WireGuard in FollowNet',
        body:
          'Open Settings → Protocol and choose WireGuard, or leave Smart Connect on and let FollowNet pick when WireGuard fits. After connecting, confirm the active protocol in the app, then run Speed Test on the same Wi‑Fi or LTE so you compare real numbers.',
      },
      {
        title: 'When WireGuard is blocked or throttled',
        body:
          'Some ISPs, hotels, and travel SIMs detect or throttle WireGuard. FollowNet can fall back to AmneziaWG, Hysteria2, VLESS Reality, or IKEv2 depending on what your plan and network support — manually or via Smart Connect (and the Restricted Network profile when you want that ladder by default).',
      },
      {
        title: 'WireGuard vs other FollowNet protocols',
        body:
          'WireGuard is often the fastest on open networks. IKEv2 can reconnect more smoothly on cellular handoffs. AmneziaWG and Hysteria2 help when the network fights classic tunnels. No protocol wins everywhere — measure on your route.',
      },
      {
        title: 'Free weekly vs Premium',
        body:
          'WireGuard is available within the Free weekly traffic allowance so you can evaluate speed and reliability. Premium removes the traffic cap and unlocks the locations included in the current Premium plan shown in the app. We do not invent server counts here.',
      },
    ],
    bullets: [
      'Native WireGuard via iOS Network Extension',
      'Manual WireGuard or Smart Connect auto-selection',
      'Fallback options: IKEv2, AmneziaWG, Hysteria2 when needed',
      'Server locations listed in the app — not inflated on this page',
      'Works within Free weekly traffic; Premium for unlimited use',
    ],
    cta: 'Get FollowNet on the App Store',
    faq: [
      { q: 'Is WireGuard safe on iPhone?', a: 'WireGuard uses a modern cryptographic design. FollowNet runs it through Apple’s Network Extension framework like other App Store VPNs.' },
      { q: 'Can I force WireGuard only?', a: 'Yes. Open Settings → Protocol and choose WireGuard. Use Smart Connect when you want automatic selection instead.' },
      { q: 'What if WireGuard will not connect?', a: 'Try Smart Connect, switch to AmneziaWG, IKEv2, or Hysteria2, pick another location listed in the app, and re-test with Speed Test.' },
      { q: 'Does FollowNet support split tunneling on iOS?', a: 'Yes. Settings → Split tunneling lets you send only chosen sites and services through the VPN, or keep them outside it. Rules work by site and address, not by individual app.' },
    ],
  },
  'free-vpn-iphone': {
    h1: 'Free VPN for iPhone: what you get and how to set it up',
    lead:
      'FollowNet is a free VPN for iPhone with core servers and a weekly data limit that resets every Monday. Install it, start as a guest and tap Connect.',
    sections: [
      {
        title: 'Is there a truly free VPN for iPhone?',
        body:
          'Yes, but not inside iOS: an iPhone can connect to a VPN server, yet it doesn’t come with one. In the App Store, “free” means one of three things. A free plan with limits, paid for by people on the full plan. An app paid for by ads or by data about you. Or a trial that turns into a subscription. The first kind is the one to look for, and FollowNet Free is one of them.',
      },
      {
        title: 'Free plan or free trial? Check before you tap',
        body:
          'A free plan has no end date and never charges you. A trial asks you to confirm a subscription in the App Store, and Apple renews it automatically unless you cancel at least 24 hours before the trial ends. If the first screen of an app shows a price “after 3 days” or “after 7 days”, that’s a trial. You can see and cancel every subscription in Settings → your name → Subscriptions. Deleting the app doesn’t cancel it.',
      },
      {
        title: 'What FollowNet Free gives you on iPhone',
        body:
          'You get the core servers and a weekly amount of traffic that resets every Monday. The VPN covers every app on the iPhone, not just Safari, on Wi‑Fi and mobile data. You can start in guest mode without an account. Premium opens all servers, removes the weekly limit and works on up to 5 devices. If your free traffic runs out midweek, you wait until Monday or upgrade.',
        image: 'servers',
        imageCaption: 'Optimal location picks the server with the lowest ping.',
      },
      {
        title: 'Free VPN settings for iPhone: do you type anything in?',
        body:
          'No. With an app, you allow the VPN configuration once and iOS fills in the rest. The form in Settings → General → VPN & Device Management is for people who already have a server address and login, usually from work. Be careful with websites that hand out free server addresses, passwords or configuration profiles: you don’t know who runs that server, and all your traffic would go through it.',
      },
      {
        title: 'How to make the weekly limit last',
        body:
          'Use the VPN where it matters most: cafés, hotels, airports and other Wi‑Fi you don’t control. Set Settings → Auto-connect to Wi‑Fi only, so mobile data doesn’t use up the limit. Keep iOS updates, cloud backups and long videos for a time when the VPN is off. Sites that don’t need protection can go outside the VPN in Settings → Split tunneling.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect decides when the VPN turns on.',
      },
      {
        title: 'How to check a free VPN in the App Store',
        body:
          'Open the app’s page and scroll down. The developer’s name should lead to a real website, and App Privacy shows which data the app says it collects. In-App Purchases shows what is paid and whether a trial is involved. Then read the privacy policy: it should say plainly what is stored. If an app promises everything for free, with no limits, ads or paid plan, ask who pays for the servers.',
      },
    ],
    steps: {
      title: 'How to set up a free VPN on iPhone',
      items: [
        'Download FollowNet from the App Store.',
        'Open the app and continue as a guest, or sign in with Apple, Google or a one-time email code.',
        'Tap Connect and choose Allow when iOS asks to add VPN configurations. Confirm with Face ID, Touch ID or your passcode.',
        'Look for the VPN icon in the status bar or Control Center.',
        'Set Settings → Auto-connect to Wi‑Fi only to save your weekly traffic.',
      ],
    },
    table: {
      title: 'What “free” means for an iPhone VPN',
      head: ['Type', 'What you pay with', 'Good to know'],
      rows: [
        ['Free plan with limits, like FollowNet Free', 'A cap on data, servers or devices', 'No end date; paid users cover the costs'],
        ['Free app with ads', 'Your attention, sometimes your data', 'Read App Privacy and the privacy policy first'],
        ['Free trial', 'A subscription after a few days', 'Renews by itself unless you cancel in time'],
        ['Browser with a VPN inside', 'Usually a data cap', 'Covers that browser, not your other apps'],
        ['Free server from a website', 'Trust in an unknown owner', 'Your traffic goes through their server; better to skip'],
      ],
    },
    bullets: [
      'Free plan with no end date, not a trial',
      'Weekly data limit that resets every Monday',
      'Covers every app, on Wi‑Fi and mobile data',
      'Nothing to type in: allow the VPN once',
      'Guest mode: start without an account',
    ],
    cta: CTA,
    faq: [
      { q: 'Does the iPhone have a free VPN built in?', a: 'No. iOS has settings for connecting to a VPN server you already have, but no server of its own. iCloud Private Relay is a paid iCloud+ feature that mainly covers Safari.' },
      { q: 'Is FollowNet free forever or just a trial?', a: 'Free is a plan, not a trial. It has a weekly data limit that resets every Monday, and it doesn’t turn into a subscription by itself.' },
      { q: 'Which free iPhone VPN has no data limit?', a: 'Some providers offer free plans without a data cap and limit something else, such as the choice of server or the number of devices. FollowNet Free lets you use core servers with a weekly cap. Pick the limit that bothers you least.' },
      { q: 'Is a free VPN safe on iPhone?', a: 'It depends on who runs it. Check the developer, App Privacy and the privacy policy. A VPN encrypts your traffic up to its server, but it doesn’t stop phishing or malware.' },
      { q: 'What happens when the free traffic runs out?', a: 'Free traffic comes back on Monday. If you need the VPN sooner, Premium removes the weekly limit.' },
      { q: 'Can I use the free VPN on an iPad too?', a: 'Yes. The app runs on iPhone and iPad, and one account works on Mac and Android as well.' },
      { q: 'How do I remove a free VPN from my iPhone?', a: 'Delete the app, then check Settings → General → VPN & Device Management for a leftover profile. If you started a trial, cancel it separately under Subscriptions.' },
    ],
  },
  'vpn-for-ipad': {
    h1: 'iPad VPN: how to set it up and what it protects',
    lead:
      'A VPN for iPad encrypts traffic from every app, on Wi‑Fi and mobile data. Install FollowNet, allow the VPN once and tap Connect. There’s a Free plan.',
    sections: [
      {
        title: 'What a VPN does on your iPad',
        body:
          'It sends everything your iPad downloads and uploads through an encrypted tunnel to a VPN server. The owner of the café or hotel Wi‑Fi sees that you use a VPN, not which sites and apps you open. Websites see the server’s IP address instead of yours. The VPN works at system level, so it covers Safari, Mail, games and messengers at once, also when two apps share the screen in Split View or Stage Manager.',
        image: 'connect',
        imageCaption: 'One tap on Connect turns the VPN on.',
      },
      {
        title: 'Wi‑Fi, SIM or iPhone hotspot: what is covered',
        body:
          'An iPad with Wi‑Fi only is protected on any network you join. A cellular iPad is protected on mobile data too. The surprise is the hotspot: when your iPad goes online through your iPhone, a VPN running on the iPhone normally doesn’t cover the iPad. The phone protects its own apps and passes the iPad’s traffic on outside the tunnel. So turn the VPN on on the iPad itself. The same FollowNet account works on both.',
      },
      {
        title: 'Does the iPad have a VPN built in?',
        body:
          'It has the settings, not the service. In Settings → General → VPN & Device Management you can enter a server address and login, usually ones you got from work or school. iPadOS doesn’t come with a server of its own. iCloud Private Relay isn’t a full VPN either: it’s part of paid iCloud+, mainly covers Safari and doesn’t let you choose a server country. For all apps you need a VPN app.',
      },
      {
        title: 'Free VPN on iPad: make the weekly limit last',
        body:
          'FollowNet Free gives you the core servers and a weekly amount of traffic that resets every Monday. An iPad can use that up faster than a phone, because it’s where people watch videos and download big files. If your iPad has no SIM, the “Wi‑Fi only” mode in Settings → Auto-connect also turns the VPN on at home. To save traffic, leave Auto-connect disabled and tap Connect when you’re on someone else’s Wi‑Fi. Premium removes the limit.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect decides when the VPN turns on.',
      },
      {
        title: 'How to choose a VPN app for your iPad',
        body:
          'Look at the App Store page first. It should list iPad under compatibility, name a developer with a real website and show under App Privacy what data the app says it collects. Check whether “free” means a plan or a trial that turns into a subscription. Then try it on your own networks: how quickly it connects, whether video calls stay smooth and whether it reconnects after the iPad wakes up. A free plan is enough for that test.',
      },
      {
        title: 'VPN not connecting on your iPad?',
        body:
          'Check the internet without the VPN first. Hotel and airport Wi‑Fi often wants you to accept its terms on a login page before anything else works. Then make sure only one VPN app is active: iPadOS runs one at a time. In FollowNet, set Settings → VPN Protocol to Smart, so the app can try another protocol, and pick a different server. If nothing helps, restart the iPad and update the app.',
        image: 'servers',
        imageCaption: 'Optimal location picks the server with the lowest ping.',
      },
    ],
    steps: {
      title: 'How to set up a VPN on iPad',
      items: [
        'Download FollowNet from the App Store. It’s the same app as on iPhone.',
        'Open it and continue as a guest, or sign in with Apple, Google or a one-time email code.',
        'Tap Connect and choose Allow when iPadOS asks to add VPN configurations.',
        'Confirm with Face ID, Touch ID or your passcode.',
        'Look for the VPN icon in the status bar or Control Center.',
        'Turn on Settings → Kill switch if traffic should stop whenever the VPN drops.',
      ],
    },
    table: {
      title: 'Ways to use a VPN on iPad',
      head: ['Option', 'What it covers', 'Good to know'],
      rows: [
        ['VPN app, like FollowNet', 'Every app on the iPad', 'Allow it once, then one tap'],
        ['Manual setup in Settings', 'Every app on the iPad', 'You need a server address and login'],
        ['iCloud Private Relay', 'Mainly Safari', 'Needs iCloud+; no choice of server country'],
        ['Browser with a VPN inside', 'Only that browser', 'Mail, games and other apps stay outside'],
        ['VPN on the iPhone that shares its hotspot', 'The iPhone, normally not the iPad', 'Turn the VPN on on the iPad as well'],
      ],
    },
    bullets: [
      'One app for iPhone and iPad',
      'Covers every app, not just Safari',
      'Works on Wi‑Fi‑only and cellular iPads',
      'Using an iPhone hotspot? Turn the VPN on on the iPad',
      'Free plan with a weekly limit that resets on Monday',
    ],
    cta: CTA,
    faq: [
      { q: 'Do I need a VPN on my iPad?', a: 'It helps most on Wi‑Fi you don’t control: cafés, hotels, airports, campuses. At home it hides the sites you open from your internet provider. It doesn’t stop phishing, malware or tracking by accounts you’re signed in to.' },
      { q: 'Is there a free VPN for iPad?', a: 'Yes. FollowNet Free works on iPad with core servers and a weekly limit that resets every Monday. It’s a plan, not a trial.' },
      { q: 'Do I need a separate app or account for my iPad?', a: 'No. The same App Store app runs on iPhone and iPad, and one account works on Mac and Android too. Premium covers up to 5 devices.' },
      { q: 'Does the VPN on my iPhone protect my iPad?', a: 'No. Each device needs its own connection, normally even when the iPad uses the iPhone’s hotspot.' },
      { q: 'Can I use a VPN on a school or work iPad?', a: 'Ask the administrator first. Managed iPads can restrict new apps and VPN settings, or already have a VPN set up by the organization.' },
      { q: 'Can some sites skip the VPN?', a: 'Yes. In Settings → Split tunneling you choose which sites go outside the VPN on iPad. That also saves weekly traffic.' },
      { q: 'How do I turn off or remove a VPN on iPad?', a: 'Tap Disconnect in the app. To remove it, delete the app and check Settings → General → VPN & Device Management for a leftover profile.' },
    ],
  },
  'ikev2-vpn-ios': {
    h1: 'IKEv2 VPN for iOS — stable on mobile networks',
    lead:
      'IKEv2 is a proven VPN protocol for iPhone and iPad: fast reconnects when you switch Wi‑Fi and cellular. FollowNet supports IKEv2 alongside WireGuard, AmneziaWG, and Smart Connect.',
    sections: [
      { title: 'When to choose IKEv2 on iOS', body: 'IKEv2 handles network changes well — commuting, elevators, and switching between LTE and Wi‑Fi. It is a solid choice when WireGuard is throttled or blocked on your carrier.' },
      { title: 'IKEv2 in FollowNet', body: 'Select IKEv2 manually in Settings → Protocol, or use Smart Connect. The app shows which protocol and server combinations are currently available.' },
    ],
    bullets: ['Stable reconnects on cellular handoffs', 'Available on Free and Premium', 'Works with Auto-connect and custom DNS', 'Smart Connect can auto-select IKEv2'],
    cta: CTA,
    faq: [
      { q: 'Is IKEv2 secure on iPhone?', a: 'IKEv2 uses strong encryption when configured correctly. FollowNet implements it inside Apple’s VPN framework.' },
      { q: 'IKEv2 vs WireGuard on iOS?', a: 'WireGuard is often faster; IKEv2 can be more stable on some mobile networks. Smart Connect tries both.' },
      { q: 'How do I enable IKEv2?', a: 'Settings → Protocol → IKEv2, or enable Smart Connect for automatic selection.' },
    ],
  },
  'vpn-for-wifi': {
    h1: 'VPN for public Wi‑Fi on iPhone — stay encrypted',
    lead:
      'Coffee shops, airports, hotels, and guest networks are convenient but risky. FollowNet encrypts iPhone and iPad traffic to the VPN server on Wi‑Fi you do not fully trust — within Free weekly traffic or Premium unlimited use.',
    sections: [
      {
        title: 'Risks on open and guest Wi‑Fi',
        body:
          'Shared hotspots can expose unencrypted traffic to others on the same network. Even password-protected guest Wi‑Fi may be operated by untrusted parties. A VPN adds encryption between your device and the VPN server; it does not make a malicious hotspot “safe” by itself or stop phishing.',
      },
      {
        title: 'Recommended setup for public Wi‑Fi',
        body:
          'Join the network, complete any captive portal login first, then connect FollowNet. Prefer Smart Connect on unfamiliar networks. Enable Auto-connect for Wi‑Fi Only if you want the tunnel to start when you leave home networks you already trust.',
      },
      {
        title: 'Auto-connect and everyday habits',
        body:
          'Auto-connect modes (Wi‑Fi Only, LTE Only, Always, or Disabled) decide when VPN starts. Pair with a Home Screen widget to confirm the tunnel is up after you sit down with coffee — status first, not a marketing dashboard.',
      },
      {
        title: 'Speed and captive portals',
        body:
          'Some overhead is normal on hotel uplinks. Use Speed Test and a closer location listed in the app. If WireGuard fails after portal login, try Smart Connect or AmneziaWG/Hysteria2. VPN cannot invent bandwidth the hotspot does not have.',
      },
      {
        title: 'Free weekly vs Premium on Wi‑Fi',
        body:
          'Free encrypts public Wi‑Fi sessions within the weekly traffic allowance — enough for travel days and café work. All-day streaming or large uploads on hotel Wi‑Fi usually need Premium. Locations available on each plan are listed in the app.',
      },
    ],
    bullets: [
      'Encrypt traffic on café, airport, hotel, and guest Wi‑Fi',
      'Complete captive portal login, then connect VPN',
      'Auto-connect on Wi‑Fi so you do not forget',
      'Smart Connect for filtered or awkward hotspots',
      'Free weekly allowance or Premium for unlimited sessions',
    ],
    cta: CTA,
    faq: [
      { q: 'Do I need VPN on home Wi‑Fi?', a: 'Home networks are usually safer. Use VPN if you want extra privacy from ISP-visible browsing or you share the network with guests.' },
      { q: 'Will VPN slow down hotel Wi‑Fi?', a: 'Some overhead is normal. Use Speed Test and try a closer server listed in the app for better results.' },
      { q: 'Does FollowNet work on captive portal login pages?', a: 'Usually connect VPN after you complete the portal login. Then keep the tunnel up for the rest of the session.' },
      { q: 'Is Free enough for public Wi‑Fi?', a: 'Yes for short and medium sessions within the weekly Free traffic. Heavy all-day use typically needs Premium.' },
    ],
  },
  'smart-connect-vpn': {
    h1: 'Smart Connect VPN — automatic protocol for iOS',
    lead:
      'Smart Connect is FollowNet’s adaptive mode: it uses network context when available and chooses among WireGuard, IKEv2, AmneziaWG, Hysteria2, and VLESS Reality — with fallbacks and egress checks so you spend less time on manual trial and error.',
    sections: [
      {
        title: 'How Smart Connect works',
        body:
          'When Protocol is on Smart, FollowNet weighs geo / ISP hints from the backend when available, picks a starting tunnel, and can climb a recovery ladder (often Hysteria2 → VLESS Reality → AmneziaWG → WireGuard → IKEv2, skipping what your servers cannot offer). After you are online, the app shows what is active. Override anytime in Settings → Protocol.',
      },
      {
        title: 'Why VLESS Reality is in the chain',
        body:
          'Some carriers fingerprint or stall classic WireGuard — and even AmneziaWG. VLESS with REALITY-style camouflage is another path when a tunnel looks Connected but does not pass real traffic. FollowNet still verifies egress before treating the session as healthy.',
      },
      {
        title: 'When to leave Smart Connect on',
        body:
          'Travelers, restrictive ISPs, hotel uplinks, and travel SIMs are the main use cases. Prefer the Restricted Network profile when you want Smart Connect plus Always Auto-connect and Fastest server without babysitting each protocol.',
      },
      {
        title: 'When to pick a protocol manually',
        body:
          'If WireGuard is already fast at home, lock it. Use manual mode for Speed Test comparisons. Switch back to Smart Connect (or Restricted) on unfamiliar café, airport, or foreign SIM networks.',
      },
      {
        title: 'Smart Connect vs Auto-connect vs profiles',
        body:
          'Auto-connect decides when VPN starts (Wi‑Fi, LTE, Always). Smart Connect decides which protocol path to try after VPN starts. Network Profiles bundle both plus DNS and server mode — Public Wi‑Fi locks WireGuard; Travel locks IKEv2; Restricted keeps Smart aggressive.',
      },
      {
        title: 'Limits and Free weekly vs Premium',
        body:
          'Smart Connect improves convenience; it does not guarantee a connection on every network or invent a path through a captive portal you skipped. Free includes Smart Connect within the weekly traffic cap. Premium removes the traffic limit and unlocks Premium locations shown for that plan in the app.',
      },
    ],
    bullets: [
      'Auto protocol among WireGuard, IKEv2, AmneziaWG, Hysteria2, and VLESS Reality',
      'Fallback ladder with egress checks — not a green status alone',
      'Pairs with Auto-connect and Network Profiles (incl. Restricted)',
      'Active protocol and server visible after connect',
      'Available on Free weekly traffic and on Premium',
    ],
    cta: CTA,
    faq: [
      { q: 'How do I turn on Smart Connect?', a: 'Settings → Protocol → Smart (wording may vary by app version). Or apply the Restricted Network profile.' },
      { q: 'Can I see which protocol Smart Connect chose?', a: 'Yes. The app shows the active protocol and server after connection.' },
      { q: 'Does Smart Connect use VLESS Reality?', a: 'Yes when that protocol is available for your session and the network context / fallbacks call for it. You can also lock VLESS manually.' },
      { q: 'Does Smart Connect guarantee access everywhere?', a: 'No. It improves odds on difficult networks but cannot override local laws, total blocks, or broken hotspots.' },
    ],
  },
  'network-profiles-ios': {
    h1: 'Network Profiles on iOS — Smart, Public Wi‑Fi, Travel, Restricted',
    lead:
      'One FollowNet profile packs protocol, DNS, Auto-connect, and server mode so a café and home Wi‑Fi do not share the same defaults. Built-in presets match what ships in the app.',
    sections: [
      {
        title: 'What a profile stores',
        body:
          'Settings → Network Profiles writes four knobs at once: preferred protocol (or Smart), DNS preset, Auto-connect mode, and server mode (Fastest / Last used / Specific). Apply a profile instead of retuning four menus every time the SSID changes.',
      },
      {
        title: 'Smart (default)',
        body:
          'Protocol: Smart · DNS: System/Default · Auto-connect: Off · Server: Last used. Everyday starting point when FollowNet should choose the tunnel and reconnect to the last city.',
      },
      {
        title: 'Public Wi‑Fi',
        body:
          'Protocol: WireGuard · DNS: Quad9 · Auto-connect: Wi‑Fi Only · Server: Fastest. After you finish a captive portal, encrypt on shared hotspots with a low-latency exit and a privacy-leaning resolver.',
      },
      {
        title: 'Travel',
        body:
          'Protocol: IKEv2 · DNS: Cloudflare · Auto-connect: Always · Server: Fastest. Tuned for roaming and LTE ↔ hotel Wi‑Fi handoffs — boring reliability over novelty protocols.',
      },
      {
        title: 'Restricted + custom profiles',
        body:
          'Restricted keeps Protocol on Smart, DNS Quad9, Auto-connect Always, Server Fastest — for DPI-shaped networks where you want Smart Connect’s full ladder (Hysteria2 / VLESS Reality / AmneziaWG / WireGuard / IKEv2). Clone a custom profile when a hotel only works on a pinned protocol + DNS + Specific city.',
      },
    ],
    bullets: [
      'Four built-in presets with exact protocol / DNS / Auto-connect / server mode',
      'Restricted = Smart + Always + Fastest for hostile networks',
      'Custom profiles for hotel or office recipes you already tested',
      'Same toolkit on Free weekly and Premium',
      'Pairs with Apple Shortcuts Apply Profile',
    ],
    cta: CTA,
    faq: [
      { q: 'Where do I find Network Profiles?', a: 'In the FollowNet iOS app: Settings → Network Profiles (and the profile menu on the main screen).' },
      { q: 'Does Restricted use VLESS?', a: 'Restricted leaves Protocol on Smart, so Smart Connect can climb to VLESS Reality when that path is available — it does not lock a single protocol.' },
      { q: 'Are profiles Premium-only?', a: 'Built-in presets are available on Free within the weekly traffic cap. Premium mainly adds capacity and the wider server map.' },
      { q: 'How is this different from Smart Connect alone?', a: 'Smart Connect is the protocol picker. A profile also sets DNS, Auto-connect, and server mode in one tap.' },
    ],
  },
  'amneziawg-vpn-ios': {
    h1: 'AmneziaWG VPN for iOS — WireGuard that gets through blocks',
    lead:
      'AmneziaWG is an enhanced, obfuscated version of WireGuard for networks that detect and block standard VPN traffic. FollowNet includes AmneziaWG natively on iPhone and iPad, and can switch to it automatically with Smart Connect.',
    sections: [
      {
        title: 'What AmneziaWG is',
        body: 'AmneziaWG keeps the fast, modern WireGuard core and adds obfuscation that disguises the VPN handshake, so deep packet inspection (DPI) cannot easily recognize and block it. You get WireGuard speed with far better resistance to filtering.',
      },
      {
        title: 'When plain WireGuard gets blocked or throttled',
        body: 'Some carriers, campus, hotel and public Wi‑Fi networks, and national filters detect standard WireGuard and drop or slow it. Because AmneziaWG looks less like a VPN on the wire, it often keeps connecting where plain WireGuard stalls or disconnects.',
        image: 'servers',
        imageCaption: 'Smart Connect falls back automatically',
      },
      {
        title: 'How FollowNet uses AmneziaWG',
        body: 'Turn on Smart Connect and FollowNet detects a blocked network and switches to AmneziaWG for you, with no manual steps. You can also select it by hand in Settings → Protocol. Speed Test helps you compare it against plain WireGuard on your own network.',
        image: 'speedtest',
        imageCaption: 'Compare protocols with Speed Test',
      },
      {
        title: 'AmneziaWG, WireGuard, and the other protocols',
        body: 'WireGuard is the fastest baseline. AmneziaWG adds obfuscation for filtered networks. When even that is blocked, FollowNet also offers Hysteria2 and VLESS Reality, with IKEv2 for stable mobile reconnects — Smart Connect chooses between them automatically.',
      },
    ],
    bullets: [
      'Obfuscated WireGuard — resists DPI and VPN blocking',
      'Same WireGuard speed, better reach on filtered networks',
      'Automatic via Smart Connect, or pick it manually',
      'Native iOS and iPadOS (Network Extension)',
      'Also included: Hysteria2, VLESS Reality, IKEv2',
      'Free tier to try — availability shown in the app',
    ],
    cta: CTA,
    faq: [
      { q: 'Is AmneziaWG the same as WireGuard?', a: 'It uses the WireGuard core but adds obfuscation that hides the VPN handshake, so networks that block standard WireGuard often still allow it.' },
      { q: 'When should I use AmneziaWG?', a: 'When plain WireGuard is blocked, throttled, or keeps dropping — for example on some travel SIMs, campus, or restrictive public Wi‑Fi.' },
      { q: 'Does AmneziaWG hide that I am using a VPN?', a: 'It disguises the WireGuard handshake from deep packet inspection, which makes VPN use much harder to detect and block, though no protocol can guarantee it on every network.' },
      { q: 'Do I have to choose it manually?', a: 'No. Smart Connect can switch to AmneziaWG automatically when it detects a blocked network. Manual selection is available in Settings.' },
      { q: 'Is AmneziaWG on the free plan?', a: 'Protocol and server availability follow your plan; the app shows current Free versus Premium limits.' },
    ],
  },
  'no-logs-vpn': {
    h1: 'VPN privacy on iPhone — beyond no-logs slogans',
    lead:
      'FollowNet aims to minimize data collection. Read our Privacy Policy for exactly what is processed for account access, VPN operation, support, and analytics — not an absolute “zero logs” marketing line.',
    sections: [
      {
        title: 'What privacy claims mean in practice',
        body:
          'An account-based VPN cannot operate with literally zero data: email login and subscription status require service metadata. Absolute “no-logs” slogans hide that reality. The published Privacy Policy defines FollowNet’s current handling and retention.',
      },
      {
        title: 'What to read before you connect',
        body:
          'Our Privacy Policy covers categories of data, purposes, retention, GDPR and CCPA rights, Firebase Analytics usage, DNS handling, and support tickets. Prefer that document over any landing-page shorthand — including this one.',
      },
      {
        title: 'Account, billing, and Apple',
        body:
          'FollowNet uses email-code login. Premium billing is processed through Apple’s App Store. Apple handles subscription payments; the VPN tunnel runs in the iOS Network Extension sandbox. We do not claim third-party “no-logs audits” we have not published here.',
      },
      {
        title: 'Practical privacy habits on iPhone',
        body:
          'Keep iOS updated, use a strong passcode or Face ID, enable Auto-connect on public Wi‑Fi, and review DNS profiles if you want a specific resolver. VPN encrypts traffic to the VPN server; it does not replace phishing awareness or device hygiene.',
      },
      {
        title: 'Free weekly, Premium, and transparency',
        body:
          'The same Privacy Policy applies on Free and Premium. Free includes weekly traffic for evaluation; Premium removes the traffic cap. Plan limits and locations are shown in the app — not invented as marketing counts on this page.',
      },
    ],
    bullets: [
      'Privacy Policy at follow-net.com/privacy — the source of truth',
      'Email-code login; no absolute “zero data” claims',
      'Data categories and retention described in the policy',
      'Premium billing handled through Apple',
      'Same honesty on Free weekly traffic and Premium',
    ],
    cta: CTA,
    faq: [
      { q: 'What does FollowNet process?', a: 'See the current Privacy Policy for the precise data categories, purposes, and retention terms.' },
      { q: 'Where is the privacy policy?', a: 'https://follow-net.com/privacy — linked in the app and App Store listing.' },
      { q: 'Do you claim a formal no-logs audit?', a: 'Do not rely on audit slogans on this page. Use the published Privacy Policy for what we process today.' },
      { q: 'Does Apple see my VPN usage?', a: 'Apple processes App Store subscriptions; the VPN tunnel runs in the iOS Network Extension sandbox. Details that matter for privacy are in our Privacy Policy.' },
    ],
  },
  'best-vpn-iphone': {
    h1: 'Best VPN for iPhone — what to look for in 2026',
    lead:
      'The best iPhone VPN for you is native to iOS, transparent about privacy, fast on your networks, and honest about Free vs paid. Here is a practical checklist and how FollowNet fits — without claiming to be #1 for everyone.',
    sections: [
      {
        title: 'Checklist for iPhone VPN apps',
        body:
          'Prefer App Store distribution, real Network Extension VPN (not browser-only “VPN”), a clear Privacy Policy, modern protocols (WireGuard/IKEv2 and options for filtered networks), Auto-connect, and support you can reach. Avoid apps with no verifiable company or policy.',
      },
      {
        title: 'How FollowNet scores on that checklist',
        body:
          'FollowNet is a native iOS app with WireGuard, IKEv2, AmneziaWG, Hysteria2, Smart Connect, Auto-connect, custom DNS, Speed Test, widgets, and Shortcuts. Free includes weekly traffic; Premium is optional via Apple. Server locations are listed in the app.',
      },
      {
        title: 'Test before you subscribe',
        body:
          'Install Free, approve the VPN configuration, run Speed Test with and without VPN on your home Wi‑Fi and cellular, then try a café network with Smart Connect. If speeds and reliability work for you, Premium removes the weekly Free cap.',
      },
      {
        title: 'What “best” should not mean',
        body:
          'Beware guaranteed streaming unlocks, “servers in every country,” absolute no-logs slogans without a policy, and fake server counts. FollowNet does not promise those. Availability depends on your network and local rules.',
      },
      {
        title: 'Free weekly vs Premium decision',
        body:
          'Choose Free when you need occasional public Wi‑Fi protection and evaluation. Choose Premium for unlimited traffic and the Premium locations in your plan. Encryption quality is not a paywall — capacity and locations are.',
      },
    ],
    bullets: [
      'App Store native Network Extension — not a sideloaded profile',
      'WireGuard + IKEv2 + Smart Connect + AmneziaWG + Hysteria2',
      'Auto-connect, DNS, Speed Test, and widgets for real daily use',
      'Free weekly traffic to evaluate — Premium optional',
      'Privacy Policy over marketing slogans',
    ],
    cta: CTA,
    faq: [
      { q: 'Is FollowNet the best VPN for everyone?', a: 'No single VPN fits all users. FollowNet focuses on iOS, modern protocols, and Smart Connect — try Free weekly traffic to see if speeds and servers work for you.' },
      { q: 'Why prioritize iOS?', a: 'FollowNet prioritizes a polished iPhone and iPad experience, with a Chrome extension for desktop browsing rather than spreading thin across every platform.' },
      { q: 'How do I compare speeds?', a: 'Use the built-in Speed Test with and without VPN on your usual Wi‑Fi and cellular networks.' },
      { q: 'Will it unlock every streaming library?', a: 'No. FollowNet encrypts your path and offers regional exits listed in the app; catalogs may still restrict VPN users.' },
    ],
  },
  'auto-connect-vpn-ios': {
    h1: 'Auto-connect VPN for iOS — connect when your network changes',
    lead:
      'FollowNet Auto-connect starts VPN automatically on Wi‑Fi, mobile data, or any network — so you do not need to tap Connect every time you join a hotspot or switch from Wi‑Fi to LTE.',
    sections: [
      { title: 'Why auto-connect on iPhone?', body: 'Public Wi‑Fi and travel networks are when people need VPN most — and when they forget to turn it on. Auto-connect watches your network and launches FollowNet when your chosen rule matches.' },
      { title: 'Auto-connect modes in FollowNet', body: 'Pick Disabled, Wi‑Fi Only, LTE Only, or Always in Settings → Auto-connect. Pair with Smart Connect so the best protocol and server are selected after VPN starts.' },
    ],
    bullets: ['Wi‑Fi Only, LTE Only, or Always', 'Works with WireGuard, IKEv2, and Smart Connect', 'Available on Free and Premium', 'Set up in Settings → Auto-connect'],
    cta: CTA,
    faq: [
      { q: 'How do I enable Auto-connect?', a: 'Open FollowNet → Settings → Auto-connect and choose Wi‑Fi Only, LTE Only, Always, or Disabled.' },
      { q: 'Will Auto-connect run on home Wi‑Fi?', a: 'Only if you select Wi‑Fi Only or Always. Many users pick Wi‑Fi Only for cafes and hotels while leaving home networks off.' },
      { q: 'Is Auto-connect the same as Smart Connect?', a: 'No. Auto-connect decides when to start VPN; Smart Connect picks protocol and server after connecting.' },
    ],
  },
  'dns-vpn-ios': {
    h1: 'Custom DNS VPN for iPhone — Quad9, Cloudflare, and more',
    lead:
      'FollowNet lets you choose DNS profiles on iOS: stick with system DNS, or switch to Quad9, Cloudflare, AdGuard, and other presets while the VPN tunnel is active.',
    sections: [
      { title: 'Why DNS matters with VPN', body: 'DNS translates domain names to IP addresses. Some users want malware-blocking resolvers (Quad9), faster public DNS (Cloudflare), or ad-blocking DNS (AdGuard) in addition to VPN encryption.' },
      { title: 'DNS profiles in FollowNet', body: 'Pick a DNS preset in Settings without leaving the app. DNS queries can route through the VPN tunnel depending on configuration — see Privacy Policy for handling details.' },
    ],
    bullets: ['Multiple DNS presets built in', 'Works alongside WireGuard and IKEv2', 'Useful for privacy and filtering goals', 'No separate DNS app required'],
    cta: CTA,
    faq: [
      { q: 'Which DNS should I use?', a: 'Quad9 for security focus, Cloudflare for speed, AdGuard DNS for ad blocking — or system default.' },
      { q: 'Does custom DNS replace VPN encryption?', a: 'No. DNS changes resolver choice; VPN still encrypts traffic to the VPN server.' },
      { q: 'Can I use DNS profiles on Free?', a: 'DNS settings are available per your current plan in the app.' },
    ],
  },
  'vpn-for-travel': {
    h1: 'VPN for travel on iPhone — roaming, hotels, and airports',
    lead:
      'Travel means unfamiliar Wi‑Fi, foreign SIMs, and sometimes filtered networks. FollowNet keeps the same iOS workflow while Smart Connect helps choose a protocol for the current network.',
    sections: [
      { title: 'Travel scenarios', body: 'Airport lounge Wi‑Fi, hotel captive portals, and local prepaid SIMs can all behave differently. VPN helps privacy; Smart Connect helps connectivity when protocols are restricted abroad.' },
      { title: 'Tips for travelers', body: 'Download FollowNet before you leave, sign in with email, run Speed Test on Wi‑Fi and cellular, and enable Auto-connect on untrusted networks. Check the app for the locations included in your plan.' },
    ],
    bullets: ['Multiple server locations listed in the app', 'Smart Connect for unfamiliar networks', 'Auto-connect on hotel and airport Wi‑Fi', 'Install and test before your trip'],
    cta: CTA,
    faq: [
      { q: 'Will VPN work in every country?', a: 'Availability depends on local laws and network policies. Users are responsible for complying with local regulations.' },
      { q: 'Should I connect before or after hotel Wi‑Fi login?', a: 'Usually after the captive portal; then enable VPN for the rest of the session.' },
      { q: 'Does travel roaming cost extra with VPN?', a: 'VPN adds data overhead; roaming charges depend on your carrier plan, not FollowNet.' },
    ],
  },
  'vpn-speed-test-ios': {
    h1: 'VPN Speed Test for iPhone — measure before you commit',
    lead:
      'FollowNet includes a Speed Test so you can compare download speed and latency on iOS with VPN on or off, and between server locations — before upgrading to Premium.',
    sections: [
      { title: 'Why test VPN speed on iOS', body: 'Speed depends on your baseline network, server distance, and protocol. Testing on your actual Wi‑Fi and LTE helps set realistic expectations — especially for streaming and video calls on iPad.' },
      { title: 'How to use Speed Test in FollowNet', body: 'Open Speed Test from the app, run a baseline without VPN, then connect and test again. Try Smart Connect vs manual WireGuard or IKEv2 if results differ on your carrier.' },
    ],
    bullets: ['Built into FollowNet — no third-party app', 'Compare servers and protocols', 'Useful on Free and Premium', 'Run on iPhone and iPad'],
    cta: CTA,
    faq: [
      { q: 'Will VPN always be slower?', a: 'Some overhead is normal due to encryption and server distance. A nearby server often minimizes the gap.' },
      { q: 'Which protocol is fastest?', a: 'Often WireGuard on good networks; your mileage varies — use Speed Test locally.' },
      { q: 'Does Speed Test use my data allowance?', a: 'Yes. Tests consume data like any download — keep that in mind on the free weekly limit.' },
    ],
  },
  'secure-vpn-iphone': {
    h1: 'Secure VPN for iPhone — encryption, Auto-connect, and DNS',
    lead:
      'Security on iOS means more than a padlock icon. FollowNet combines WireGuard or IKEv2 encryption, optional Auto-connect, custom DNS, and a published Privacy Policy.',
    sections: [
      { title: 'Layers of protection', body: 'VPN encrypts traffic to the VPN server. Auto-connect starts VPN on public Wi‑Fi or cellular without manual taps. DNS profiles can add blocking or privacy-focused resolvers. Together they harden everyday iPhone use on untrusted networks.' },
      { title: 'Security best practices', body: 'Keep iOS updated, use Strong Passcode or Face ID, enable Auto-connect on public Wi‑Fi, and review FollowNet’s Privacy Policy. Premium does not mean “more encryption” — it unlocks capacity and servers.' },
    ],
    bullets: ['Modern protocols: WireGuard, IKEv2, AmneziaWG', 'Auto-connect on Wi‑Fi or LTE', 'Custom DNS presets', 'App Store review and sandboxed VPN extension'],
    cta: CTA,
    faq: [
      { q: 'Is FollowNet safe for banking on iPhone?', a: 'VPN adds transport encryption, but use official banking apps and HTTPS sites. FollowNet is not a substitute for device security hygiene.' },
      { q: 'Does secure VPN mean military-grade?', a: 'Marketing terms vary. FollowNet uses standard modern VPN protocols — see our docs and Privacy Policy for specifics.' },
      { q: 'Can VPN protect against phishing?', a: 'No. VPN encrypts traffic; it does not block malicious links or fake login pages.' },
    ],
  },
  'hysteria2-vpn-ios': {
    h1: 'Hysteria2 VPN for iOS — another path when networks fight tunnels',
    lead:
      'FollowNet includes Hysteria2 on iPhone and iPad alongside WireGuard, IKEv2, and AmneziaWG. Use it manually or let Smart Connect pick a protocol when your network is lossy or hostile to classic VPN traffic.',
    sections: [
      { title: 'When Hysteria2 helps on iOS', body: 'Some hotel uplinks, travel SIMs, and filtered carriers degrade WireGuard or stall handshakes. Hysteria2 is a practical alternative path in FollowNet’s conventional VPN stack — not a mixnet and not a guarantee of access everywhere.' },
      { title: 'How to enable Hysteria2', body: 'Open Settings → Protocol and choose Hysteria2, or leave Smart Connect on for automatic selection. After switching, run Speed Test on the same Wi‑Fi or LTE so you compare real numbers instead of guessing.' },
    ],
    bullets: ['Hysteria2 next to WireGuard, IKEv2, and AmneziaWG', 'Smart Connect can select it on hard networks', 'Manual override always available', 'Works with Free weekly limit and Premium'],
    cta: CTA,
    faq: [
      { q: 'Is Hysteria2 better than WireGuard?', a: 'Not always. WireGuard is often fastest on calm networks; Hysteria2 can help when those paths fail. Use Speed Test locally.' },
      { q: 'Does Smart Connect include Hysteria2?', a: 'Smart Connect weighs network conditions and can choose among FollowNet’s supported protocols, including Hysteria2 where it fits.' },
      { q: 'Is Hysteria2 on Free?', a: 'Protocol availability follows your plan in the app. Free still uses the same modern protocol set within the weekly traffic cap.' },
    ],
  },
  'vpn-chrome-extension': {
    h1: 'FollowNet VPN Chrome extension — desktop browsing, same account',
    lead:
      'Need FollowNet when you are not on iPhone? The Chrome extension covers browser traffic in Chrome on desktop with the same account and honest Free weekly vs Premium limits — while iOS remains the system-wide VPN for the whole device.',
    sections: [
      {
        title: 'What the extension is for',
        body:
          'The Chrome extension protects browsing inside Chrome (or Chromium-based browsers that support it) on a computer. Sign in with your FollowNet email code, choose a location listed for your plan, and keep the popup light. It is a browser proxy path — not a full macOS or Windows system VPN for every app.',
      },
      {
        title: 'What it does not cover',
        body:
          'Traffic outside the supported browser — desktop apps, other browsers, system updates — is not protected by the extension. For whole-device coverage on phone or tablet, use the iOS FollowNet app with Network Extension.',
      },
      {
        title: 'How it pairs with iPhone',
        body:
          'Use the iOS app for Auto-connect, widgets, cellular, Network Profiles, and all-app VPN. Use Chrome when you work on a computer. One account ties both; Free weekly / Premium and device seats follow the account.',
      },
      {
        title: 'Kill Switch, ad lists, and routing',
        body:
          'Kill Switch aims to stop Chrome from leaking if the proxy drops (browser-scoped, not OS-wide). Optional EasyList / AdGuard-style lists reduce ads and trackers. Site routing can send chosen hosts through the proxy while other tabs stay direct — still Chrome-only.',
      },
      {
        title: 'Setup in a few steps',
        body:
          'Install the FollowNet extension from the Chrome store listing, sign in with the same email code as iOS, pick a server from locations shown for your plan, and connect. If something fails, confirm you are signed in and that weekly Free traffic remains.',
      },
      {
        title: 'Free weekly vs Premium',
        body:
          'Free includes a weekly traffic allowance so you can evaluate desktop browsing before paying. Premium removes the traffic cap per your subscription. Neither tier turns the extension into a system-wide desktop VPN.',
      },
    ],
    bullets: [
      'Same FollowNet account as iOS',
      'Browser proxy + Kill Switch — not full-device desktop VPN',
      'Optional EasyList / AdGuard-style ad blocking',
      'Free weekly traffic allowance for evaluation',
      'Premium optional for unlimited traffic under current terms',
    ],
    cta: 'Install the Chrome extension',
    faq: [
      { q: 'Does the Chrome extension replace the iPhone app?', a: 'No. iOS VPN covers the whole phone; Chrome covers browser traffic on desktop.' },
      { q: 'Can I use Free on Chrome?', a: 'Yes. Free includes a weekly traffic allowance for evaluation; Premium removes the cap per your subscription.' },
      { q: 'Does the extension protect Slack, Zoom, or other desktop apps?', a: 'No. It covers supported browser traffic only. Use a system VPN if you need every app — on phone, that is the FollowNet iOS app.' },
      { q: 'Is there a macOS VPN app?', a: 'Yes. The same FollowNet app from the App Store runs on Mac as a system-wide VPN for every app, with the same account and Premium. The Chrome extension is still available if you only need the browser.' },
    ],
  },
  'vpn-widgets-ios': {
    h1: 'VPN widgets for iOS — FollowNet status on your Home Screen',
    lead:
      'FollowNet widgets show connection status at a glance on iPhone and iPad so you know the tunnel is up without opening the app every time.',
    sections: [
      { title: 'Why VPN widgets help', body: 'Public Wi‑Fi and Auto-connect only work if you notice when VPN failed to start. Widgets surface status next to your other Home Screen tiles — status first, not a miniature dashboard of marketing metrics.' },
      { title: 'Pair widgets with Auto-connect', body: 'Set Auto-connect to Wi‑Fi Only, LTE Only, or Always in Settings, then use widgets to confirm the tunnel after you join a network. Protocol choice still lives in Settings or Smart Connect.' },
    ],
    bullets: ['Home Screen status without opening the app', 'Works with Auto-connect habits', 'Native iOS app from the App Store', 'Free to try — Premium optional'],
    cta: CTA,
    faq: [
      { q: 'Which iOS versions support FollowNet widgets?', a: 'Widget support follows the current App Store build requirements — keep FollowNet and iOS updated.' },
      { q: 'Can I connect from the widget alone?', a: 'Widgets emphasize status and a quick path into the app. Full connect controls remain in FollowNet and system VPN prompts.' },
      { q: 'Do widgets use extra battery?', a: 'Widgets are lightweight status surfaces; VPN battery cost comes from the active tunnel, not the tile itself.' },
    ],
  },
  'how-to-setup-vpn-iphone': {
    h1: 'How to set up a VPN on iPhone: app or manual',
    lead:
      'To set up a VPN on iPhone, install a VPN app, tap Connect and allow the VPN configuration. Manual setup in Settings needs a server address and a login.',
    sections: [
      {
        title: 'App or manual setup: which one do you need?',
        body:
          'For privacy on public Wi‑Fi and on the road, use an app. It creates the VPN configuration for you, and you switch servers with a tap. Manual setup is for a VPN you already have access to: a work or university network, or your own server. If nobody gave you a server address and a login, there is nothing to type into those fields, and the app is the way to go.',
        image: 'connect',
        imageCaption: 'One tap on Connect turns the VPN on.',
      },
      {
        title: 'What to enter when you add a VPN manually',
        body:
          'Open Settings → General → VPN & Device Management → VPN and add a VPN configuration. Choose the type your administrator named: IKEv2, IPSec or L2TP. The description can be anything. The server is an address such as vpn.example.com. IKEv2 also asks for a remote ID, often the same as the server address, and a username and password or a certificate. L2TP needs a shared secret too. WireGuard and OpenVPN aren’t on the list: they need an app.',
      },
      {
        title: 'Careful with “free VPN settings” from the web',
        body:
          'Some sites publish server addresses and passwords to copy into your iPhone. Skip them. Whoever runs that server can see which sites you connect to, and you don’t know who it is. The same goes for configuration profiles from unknown pages: a profile can change more than the VPN. If you want a free VPN, take an app from the App Store with a named developer.',
      },
      {
        title: 'Why iOS asks to add VPN configurations',
        body:
          'iOS shows this request the first time you connect with any VPN app. It warns that network activity may be filtered or monitored, because a VPN carries all your traffic. That’s the reason to allow it only for an app you trust. Tapped Don’t Allow by mistake? Tap Connect again and the request comes back.',
      },
      {
        title: 'Make the VPN turn on by itself',
        body:
          'In FollowNet, open Settings → Auto-connect and pick Wi‑Fi only, mobile data only or Always. Wi‑Fi only suits most people, and it helps the Free plan last: Free has a weekly traffic limit that resets every Monday. Turn on Settings → Kill switch if the internet should stay blocked whenever the VPN drops unexpectedly.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect decides when the VPN turns on.',
      },
      {
        title: 'The VPN is set up but won’t connect',
        body:
          'In the app: check that the internet works without the VPN and finish the Wi‑Fi login page if there is one. Then set Settings → VPN Protocol to Smart and try another server. With a manual VPN, the cause is usually a typo in the server, remote ID or password, or the wrong type. Compare each field with what you were given. Your iPhone uses one VPN of this kind at a time, so disconnect the other one first.',
        image: 'protocol',
        imageCaption: 'Smart picks a protocol that works on the current network.',
      },
    ],
    steps: {
      title: 'Set up a VPN on iPhone with an app',
      items: [
        'Download FollowNet from the App Store.',
        'Open it and continue as a guest, or sign in with Apple, Google or a one-time email code.',
        'Tap Connect. The server is already chosen: Optimal location takes the one with the lowest ping.',
        'Tap Allow when iOS asks to add VPN configurations, then confirm with your passcode, Face ID or Touch ID.',
        'Look for the VPN icon in the status bar or Control Center.',
        'Set Settings → Auto-connect to Wi‑Fi only if you often use public Wi‑Fi.',
      ],
    },
    table: {
      title: 'App or manual VPN setup on iPhone',
      head: ['What to compare', 'VPN app', 'Manual in Settings'],
      rows: [
        ['What you need', 'The app from the App Store', 'Server address, login, sometimes a secret or certificate'],
        ['Best for', 'Public Wi‑Fi, travel, everyday privacy', 'Work, university, your own server'],
        ['Changing servers', 'Pick one from the list', 'Edit the configuration or add another'],
        ['Protocols', 'Depends on the app; FollowNet has IKEv2, WireGuard and more', 'IKEv2, IPSec, L2TP'],
        ['If it fails', 'Switch protocol or server in the app', 'Check every field or ask the administrator'],
      ],
    },
    bullets: [
      'An app sets up the VPN for you',
      'Manual setup needs a server and a login',
      'Don’t copy VPN settings from random sites',
      'Allow the VPN configuration once, then just tap Connect',
      'Free plan with a weekly limit that resets on Monday',
    ],
    cta: CTA,
    faq: [
      { q: 'Where are the VPN settings on iPhone?', a: 'In Settings → General → VPN & Device Management. VPN apps and manual configurations are both listed there.' },
      { q: 'Can I set up a VPN on iPhone for free?', a: 'Yes. FollowNet Free gives you core servers and a weekly traffic limit that resets every Monday. You can start as a guest, without an account.' },
      { q: 'Can I set up a VPN without an app?', a: 'Yes, if you have a server address and a login, for example from work. iOS has the VPN client but no server of its own.' },
      { q: 'What do I put in Server and Remote ID?', a: 'What your administrator or VPN provider gave you. The remote ID often matches the server address, but not always, so don’t guess.' },
      { q: 'How do I turn the VPN on and off?', a: 'Tap Connect or Disconnect in the app, or use the VPN switch in the iPhone’s Settings. After a manual Disconnect the internet works as usual.' },
      { q: 'How do I remove a VPN from my iPhone?', a: 'Delete the app. For a manual VPN, open Settings → General → VPN & Device Management → VPN, tap the info button next to it and delete the configuration.' },
      { q: 'Should a VPN be on or off on iPhone?', a: 'On for Wi‑Fi you don’t control. At home it’s your choice. It doesn’t stop phishing, malware or tracking by accounts you’re signed in to.' },
    ],
  },
  'vpn-for-gaming-iphone': {
    h1: 'VPN for gaming on iPhone — latency, protocols, and when to skip it',
    lead:
      'Use FollowNet on iPhone when you need encrypted mobile gaming on untrusted networks — and measure latency with Speed Test so you know whether WireGuard or another protocol is worth it.',
    sections: [
      { title: 'When a gaming VPN helps', body: 'Public Wi‑Fi, travel SIMs, and privacy-sensitive sessions are good reasons to tunnel game traffic. WireGuard is usually the first try for lower overhead; IKEv2 can help when you bounce between LTE and Wi‑Fi mid-match.' },
      { title: 'When to turn VPN off', body: 'If Speed Test shows a large latency jump to a distant server, gaming may feel worse with VPN. Prefer a closer exit, try Smart Connect, or disconnect on trusted home networks. FollowNet will not invent a better route than your underlying connection.' },
    ],
    bullets: ['WireGuard-first for lower overhead', 'Smart Connect when networks filter VPN', 'Speed Test for latency reality checks', 'Same Free vs Premium model as everyday VPN'],
    cta: CTA,
    faq: [
      { q: 'Does FollowNet reduce ping?', a: 'Sometimes a better exit helps; often VPN adds overhead. Measure with Speed Test instead of assuming.' },
      { q: 'Is AmneziaWG good for games?', a: 'Use it when plain WireGuard is blocked. Obfuscation can trade some performance for reachability.' },
      { q: 'Can I game on Free?', a: 'Yes within the weekly limit. Competitive all-day play usually needs Premium.' },
    ],
  },
};

/** Related guides shown at the bottom of each landing page (internal linking). */
export const LANDING_RELATED: Record<CoreLandingSlug, LandingSlug[]> = {
  'vpn-for-iphone': ['how-to-setup-vpn-iphone', 'free-vpn-iphone', 'best-vpn-iphone', 'vpn-for-ipad'],
  'wireguard-vpn-ios': ['hysteria2-vpn-ios', 'amneziawg-vpn-ios', 'smart-connect-vpn', 'vpn-speed-test-ios'],
  'free-vpn-iphone': ['free-vpn', 'vpn-for-iphone', 'how-to-setup-vpn-iphone', 'vpn-for-ipad'],
  'vpn-for-ipad': ['vpn-for-iphone', 'free-vpn-iphone', 'auto-connect-vpn-ios', 'vpn-not-connecting-iphone'],
  'ikev2-vpn-ios': ['wireguard-vpn-ios', 'hysteria2-vpn-ios', 'smart-connect-vpn', 'how-to-setup-vpn-iphone'],
  'vpn-for-wifi': ['auto-connect-vpn-ios', 'secure-vpn-iphone', 'vpn-for-travel', 'smart-connect-vpn'],
  'smart-connect-vpn': ['network-profiles-ios', 'hysteria2-vpn-ios', 'amneziawg-vpn-ios', 'vless-reality-ios'],
  'network-profiles-ios': ['smart-connect-vpn', 'auto-connect-vpn-ios', 'dns-vpn-ios', 'vpn-for-wifi'],
  'amneziawg-vpn-ios': ['smart-connect-vpn', 'hysteria2-vpn-ios', 'wireguard-vpn-ios', 'vpn-for-travel'],
  'no-logs-vpn': ['secure-vpn-iphone', 'dns-vpn-ios', 'free-vpn-iphone', 'vpn-chrome-extension'],
  'auto-connect-vpn-ios': ['vpn-for-wifi', 'vpn-widgets-ios', 'vpn-for-travel', 'how-to-setup-vpn-iphone'],
  'dns-vpn-ios': ['secure-vpn-iphone', 'no-logs-vpn', 'auto-connect-vpn-ios', 'vpn-for-iphone'],
  'vpn-for-travel': ['smart-connect-vpn', 'hysteria2-vpn-ios', 'auto-connect-vpn-ios', 'vpn-for-wifi'],
  'best-vpn-iphone': ['vpn-for-iphone', 'how-to-setup-vpn-iphone', 'vpn-speed-test-ios', 'vpn-for-ipad'],
  'vpn-speed-test-ios': ['vpn-for-gaming-iphone', 'vpn-for-wifi', 'wireguard-vpn-ios', 'hysteria2-vpn-ios'],
  'secure-vpn-iphone': ['auto-connect-vpn-ios', 'dns-vpn-ios', 'no-logs-vpn', 'vpn-for-wifi'],
  'hysteria2-vpn-ios': ['smart-connect-vpn', 'amneziawg-vpn-ios', 'wireguard-vpn-ios', 'vpn-speed-test-ios'],
  'vpn-chrome-extension': ['vpn-for-mac', 'vpn-vs-proxy', 'what-is-kill-switch-vpn', 'vpn-for-iphone'],
  'vpn-widgets-ios': ['auto-connect-vpn-ios', 'how-to-setup-vpn-iphone', 'vpn-for-iphone', 'secure-vpn-iphone'],
  'how-to-setup-vpn-iphone': ['vpn-for-iphone', 'free-vpn-iphone', 'vpn-not-connecting-iphone', 'auto-connect-vpn-ios'],
  'vpn-for-gaming-iphone': ['vpn-speed-test-ios', 'wireguard-vpn-ios', 'ikev2-vpn-ios', 'smart-connect-vpn'],
};

/** Related guides for the extra (long-tail) guides — curated, every target is a strong page. */
const EXTRA_RELATED: Record<ExtraLandingSlug, LandingSlug[]> = {
  'free-vpn-android': ['vpn-for-android', 'free-vpn', 'vpn-free-weekly-limit', 'free-vpn-vs-paid'],
  'vpn-for-android': ['free-vpn-android', 'free-vpn', 'vpn-for-iphone', 'what-is-kill-switch-vpn'],
  'free-vpn': ['free-vpn-android', 'free-vpn-iphone', 'free-vpn-mac', 'vpn-for-android'],
  'vpn-for-mac': ['how-to-setup-vpn-mac', 'free-vpn-mac', 'vpn-for-ipad', 'vpn-chrome-extension'],
  'free-vpn-mac': ['vpn-for-mac', 'free-vpn', 'vpn-free-weekly-limit', 'free-vpn-vs-paid'],
  'how-to-setup-vpn-mac': ['vpn-for-mac', 'wireguard-vpn-mac', 'what-is-kill-switch-vpn', 'free-vpn-mac'],
  'wireguard-vpn-mac': ['vpn-for-mac', 'wireguard-vs-ikev2', 'amneziawg-vpn-ios', 'smart-connect-vpn'],
  'what-is-a-vpn': ['how-vpn-works', 'do-i-need-a-vpn', 'vpn-for-beginners', 'free-vpn-vs-paid'],
  'how-vpn-works': ['what-is-a-vpn', 'wireguard-vs-ikev2', 'what-is-dns-leak', 'smart-connect-vpn'],
  'do-i-need-a-vpn': ['what-is-a-vpn', 'vpn-for-wifi', 'free-vpn-vs-paid', 'how-to-setup-vpn-iphone'],
  'vpn-for-beginners': ['how-to-setup-vpn-iphone', 'vpn-for-android', 'what-is-a-vpn', 'vpn-free-weekly-limit'],
  'vpn-vs-proxy': ['vpn-chrome-extension', 'vpn-for-mac', 'how-vpn-works', 'what-is-kill-switch-vpn'],
  'free-vpn-vs-paid': ['free-vpn', 'free-vpn-android', 'vpn-free-weekly-limit', 'free-vpn-iphone'],
  'what-is-dns-leak': ['webrtc-leak-test', 'ipv6-leak-test', 'dns-vpn-ios', 'what-is-kill-switch-vpn'],
  'vpn-hotel-wifi': ['captive-portal-vpn-iphone', 'vpn-airport-wifi', 'network-profiles-ios', 'vpn-slow-iphone'],
  'vpn-airport-wifi': ['vpn-hotel-wifi', 'vpn-for-travel', 'captive-portal-vpn-iphone', 'vpn-free-weekly-limit'],
  'vpn-for-remote-work': ['vpn-for-mac', 'vpn-for-wifi', 'vpn-chrome-extension', 'vpn-premium-unlimited'],
  'vpn-for-students': ['free-vpn-vs-paid', 'vpn-for-ipad', 'vpn-free-weekly-limit', 'vpn-for-beginners'],
  'vpn-for-banking-apps': ['secure-vpn-iphone', 'vpn-for-wifi', 'what-is-dns-leak', 'do-i-need-a-vpn'],
  'wireguard-vs-ikev2': ['wireguard-vpn-ios', 'ikev2-vpn-ios', 'smart-connect-vpn', 'vpn-slow-iphone'],
  'what-is-kill-switch-vpn': ['auto-connect-vpn-ios', 'vpn-chrome-extension', 'network-profiles-ios', 'what-is-dns-leak'],
  'vpn-split-tunneling-ios': ['vpn-local-network-access', 'network-profiles-ios', 'vpn-vs-proxy', 'how-vpn-works'],
  'multi-hop-vpn': ['tor-over-vpn', 'how-vpn-works', 'vless-reality-ios', 'vpn-premium-unlimited'],
  'tor-over-vpn': ['multi-hop-vpn', 'vpn-vs-proxy', 'what-is-dns-leak', 'how-vpn-works'],
  'vpn-local-network-access': ['vpn-split-tunneling-ios', 'what-is-kill-switch-vpn', 'vpn-for-remote-work', 'how-vpn-works'],
  'webrtc-leak-test': ['ipv6-leak-test', 'what-is-dns-leak', 'what-is-kill-switch-vpn', 'how-vpn-works'],
  'ipv6-leak-test': ['webrtc-leak-test', 'what-is-dns-leak', 'what-is-kill-switch-vpn', 'how-vpn-works'],
  'vpn-not-connecting-iphone': ['captive-portal-vpn-iphone', 'vpn-slow-iphone', 'smart-connect-vpn', 'how-to-setup-vpn-iphone'],
  'vpn-slow-iphone': ['vpn-speed-test-ios', 'wireguard-vs-ikev2', 'vpn-not-connecting-iphone', 'smart-connect-vpn'],
  'captive-portal-vpn-iphone': ['vpn-hotel-wifi', 'vpn-airport-wifi', 'vpn-not-connecting-iphone', 'auto-connect-vpn-ios'],
  'vless-reality-ios': ['smart-connect-vpn', 'network-profiles-ios', 'amneziawg-vpn-ios', 'hysteria2-vpn-ios'],
  'vpn-free-weekly-limit': ['free-vpn', 'vpn-premium-unlimited', 'free-vpn-vs-paid', 'free-vpn-iphone'],
  'vpn-premium-unlimited': ['vpn-free-weekly-limit', 'free-vpn-vs-paid', 'vpn-chrome-extension', 'how-to-setup-vpn-iphone'],
  'vpn-iphone-shortcuts': ['network-profiles-ios', 'auto-connect-vpn-ios', 'vpn-widgets-ios', 'smart-connect-vpn'],
  'vpn-battery-iphone': ['auto-connect-vpn-ios', 'wireguard-vs-ikev2', 'vpn-slow-iphone', 'network-profiles-ios'],
};

export function landingRelated(slug: LandingSlug): LandingSlug[] {
  if (isExtraLandingSlug(slug)) return EXTRA_RELATED[slug];
  return LANDING_RELATED[slug];
}

export function landingContent(slug: LandingSlug, lang: AppLang): LandingContent {
  if (isExtraLandingSlug(slug)) return extraLandingContent(slug, lang);
  const byLang: Record<AppLang, Record<CoreLandingSlug, LandingContent>> = { en: EN, ru: RU, de: DE, es: ES, fr: FR, pt: PT, uk: UK };
  return byLang[lang][slug];
}

export { LANDING_SLUGS as landingSlugsList };
