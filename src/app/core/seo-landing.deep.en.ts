import type { DeepGuides } from './seo-landing.deep';

const CTA = 'Download on the App Store';

export const DEEP: DeepGuides = {
  'what-is-a-vpn': {
    h1: 'What is a VPN? What it does and when to use it',
    lead:
      'A VPN encrypts the traffic between your device and a VPN server. The Wi‑Fi owner and your provider can’t see which sites you open, and sites see another IP.',
    sections: [
      {
        title: 'What a VPN does, in plain words',
        body:
          'Without a VPN, your phone talks to websites directly through whatever network you joined: home Wi‑Fi, a café hotspot, your mobile carrier. HTTPS hides the contents of most pages, but the network can still see which sites you connect to. With a VPN, everything first travels encrypted to a VPN server and goes on to the site from there. The network sees one encrypted connection. The site sees the server’s IP address instead of yours.',
        image: 'connect',
        imageCaption: 'One tap on Connect turns the VPN on.',
      },
      {
        title: 'What VPN means in your phone’s settings',
        body:
          'iPhone and Android both have a VPN page in their settings, but no ready-made VPN behind it. Something has to fill it: an app you installed, or a profile from your employer or school. A VPN icon on iPhone, or a small key on Android, means a VPN is connected right now. If you see a VPN you don’t recognise, check which app or profile added it: on iPhone in Settings → General → VPN & Device Management, on Android usually in Settings → Network & internet → VPN. Remove it if nobody you trust put it there.',
      },
      {
        title: 'Should the VPN be on or off?',
        body:
          'Turn it on when you use a network you don’t control: cafés, hotels, airports, guest Wi‑Fi. At home it’s a matter of taste: it keeps your browsing from your internet provider, but it isn’t essential. Turn it off if an app or a site refuses to work with it, or if you need every bit of speed. Leaving it on all the time does no harm beyond a little battery and speed.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect decides when the VPN turns on.',
      },
      {
        title: 'What a VPN doesn’t do',
        body:
          'It doesn’t make you anonymous. Google, Instagram or your bank still know it’s you once you sign in, and cookies keep working. It doesn’t stop phishing, scams or malware. It also moves trust rather than removing it: the VPN provider now sits where your internet provider was and can see which sites you connect to. So choose one that says who it is and has a privacy policy you can read.',
      },
      {
        title: 'VPN app, work VPN, browser extension: not the same thing',
        body:
          'A VPN app covers the whole device and is meant for privacy on other people’s networks. A work or university VPN connects you to that organisation’s internal network, and its administrators set the rules. A browser extension covers only the browser: the FollowNet extension for Chrome, for example, protects Chrome and nothing else on the computer. For every app on a Mac, use the Mac app.',
      },
      {
        title: 'What a VPN costs, and what free means',
        body:
          'Servers cost money, so every free VPN has a catch. Good ones limit traffic or servers, bad ones earn on your data. FollowNet Free gives you core servers and a weekly traffic limit that resets every Monday. That suits messages, mail and browsing on public Wi‑Fi, but not hours of video. Premium opens all servers, removes the weekly limit and works on up to 5 devices.',
      },
    ],
    steps: {
      title: 'How to try a VPN on your phone',
      items: [
        'Download FollowNet from the App Store or Google Play.',
        'Open it and continue as a guest, or sign in with Apple, Google or a one-time email code.',
        'Tap Connect. Optimal location has already picked the server with the lowest ping.',
        'Allow the VPN when the phone asks. It asks only the first time.',
        'Check for the VPN icon on iPhone or the key on Android, then open a few sites.',
        'To switch it off, tap Disconnect. The internet goes back to working as before.',
      ],
    },
    table: {
      title: 'Who sees what, without a VPN and with one',
      head: ['Who', 'Without a VPN', 'With a VPN'],
      rows: [
        ['Owner of the Wi‑Fi', 'Which sites you connect to', 'One encrypted connection to a server'],
        ['Internet provider or carrier', 'Which sites you connect to', 'That you use a VPN and how much data'],
        ['The website', 'Your IP address', 'The VPN server’s IP address'],
        ['Services you’re signed in to', 'Who you are', 'Still who you are'],
        ['VPN provider', 'Nothing', 'Which sites you connect to'],
      ],
    },
    bullets: [
      'Encrypts the path from your device to the VPN server',
      'Websites see the server’s IP address, not yours',
      'Most useful on Wi‑Fi you don’t control',
      'Not an antivirus and not anonymity',
      'Free plan with a weekly limit that resets on Monday',
    ],
    cta: CTA,
    faq: [
      { q: 'What does VPN stand for?', a: 'Virtual private network. “Virtual” because the private connection is made by software over the ordinary internet, not by a separate cable.' },
      { q: 'Does my iPhone have a built-in VPN?', a: 'It has VPN settings, but no VPN service. You need an app or access details from work or school. iCloud Private Relay, part of iCloud+, mainly covers Safari and is not a VPN.' },
      { q: 'Is a VPN the same as incognito mode?', a: 'No. Incognito only keeps history and cookies off your device. The network still sees which sites you connect to. A VPN hides that from the network, but doesn’t clear your history.' },
      { q: 'Does a VPN slow down the internet?', a: 'A little, because traffic takes a detour through the server. A nearby server keeps the difference small. Speed Test in FollowNet shows your real numbers.' },
      { q: 'Does a VPN use mobile data?', a: 'It doesn’t give you extra data. Everything you do still counts towards your plan, plus a small overhead for encryption.' },
      { q: 'Is it legal to use a VPN?', a: 'In most countries, yes, but some restrict it. Check the local rules before you travel. What is illegal without a VPN stays illegal with one.' },
      { q: 'How do I remove a VPN from my phone?', a: 'Delete the VPN app. For a VPN added by hand on iPhone, open Settings → General → VPN & Device Management → VPN, tap the info button next to it and delete the configuration.' },
    ],
  },

  'how-vpn-works': {
    h1: 'How a VPN works on iPhone: tunnel, protocols, servers and DNS',
    lead:
      'A VPN looks like a single switch, but four things work together behind it: an encrypted tunnel, the protocol that builds it, the server where your traffic exits, and the DNS resolver that turns names into addresses. This guide walks through each one using FollowNet on iPhone as the example.',
    sections: [
      {
        title: '1. The tunnel',
        body:
          'When you tap Connect, FollowNet asks iOS to start a Network Extension. The extension opens an encrypted connection to a VPN server and iOS sends device traffic into it. Every packet is encrypted on your iPhone, travels to the server, is decrypted there and continues to its destination. Replies take the same route back. To the café or hotel network, all of this looks like one encrypted stream to one address.',
      },
      {
        title: '2. The protocol',
        body:
          'The protocol decides how the tunnel is negotiated and how packets are wrapped. WireGuard is lightweight and fast on calm networks. IKEv2 is good at resuming the tunnel when you move between Wi‑Fi and LTE. AmneziaWG keeps WireGuard’s core but changes how the traffic looks; Hysteria2 runs over QUIC and copes with lossy links; VLESS Reality disguises the connection as ordinary HTTPS. Smart Connect chooses among them for you.',
        image: 'protocol',
        imageCaption: 'Protocols available in FollowNet. Smart picks one and falls back automatically.',
      },
      {
        title: '3. The server (exit point)',
        body:
          'The server is where your traffic leaves the tunnel and enters the public internet. Websites see that server’s IP address and approximate location. A closer server usually means lower latency; a different country changes which regional version of some services you see. In FollowNet the server list shows ping for each location, and “Optimal location” picks a fast one automatically.',
        image: 'servers',
        imageCaption: 'The server list with ping, Free and Premium locations, and favorites.',
      },
      {
        title: '4. DNS',
        body:
          'Before your iPhone can open a site it must translate the name (example.com) into an IP address. That lookup is DNS. While connected, FollowNet lets you choose who answers it: the default resolver, or presets such as Cloudflare, Google, Quad9 or AdGuard (which also blocks ad and tracker domains). DNS is separate from encryption — it decides who resolves names, not whether the tunnel is encrypted.',
        image: 'dns',
        imageCaption: 'Settings → DNS: choose a resolver for privacy, speed or filtering.',
      },
      {
        title: 'Putting it together: Smart Connect and profiles',
        body:
          'Smart Connect handles the protocol layer: it starts with the option most likely to work on your network and climbs a fallback ladder if a handshake fails or traffic does not pass. Network Profiles bundle protocol, DNS, Auto-connect and server mode into one tap — for example Public Wi‑Fi (WireGuard, Quad9, Wi‑Fi only, fastest server) or Travel (IKEv2, Cloudflare, always on).',
      },
      {
        title: 'Where the protection ends',
        body:
          'Encryption ends at the VPN server. From there your traffic travels like any other internet traffic, so HTTPS on the sites themselves still matters. The VPN also cannot work before you finish a hotel or airport login page — those captive portals need a direct connection first. And on a desktop computer, FollowNet’s Chrome extension is a browser proxy: it covers Chrome tabs, not every app on the computer.',
      },
    ],
    steps: {
      title: 'See each layer for yourself',
      items: [
        'Connect with Protocol set to Smart and note which protocol FollowNet reports.',
        'Open Speed Test and measure latency, download and upload on the current server.',
        'Switch to a server in another country and run Speed Test again — latency changes with distance.',
        'Change DNS to Quad9 or AdGuard in Settings and reload a few sites.',
        'Try the Public Wi‑Fi or Travel network profile to set all layers at once.',
      ],
    },
    table: {
      title: 'The four layers at a glance',
      head: ['Layer', 'What it decides', 'Where to change it in FollowNet'],
      rows: [
        ['Tunnel', 'Traffic is encrypted between iPhone and server', 'Connect button'],
        ['Protocol', 'How the tunnel is built and how it looks on the network', 'Settings → VPN Protocol'],
        ['Server', 'Where traffic exits and which IP sites see', 'Server list / Optimal location'],
        ['DNS', 'Who translates site names into addresses', 'Settings → DNS'],
      ],
    },
    bullets: [
      'Tunnel, protocol, server and DNS are separate layers',
      'Smart Connect picks the protocol and falls back automatically',
      'Server choice affects latency and the IP websites see',
      'DNS presets change the resolver, not the encryption',
      'Network Profiles set all layers in one tap',
    ],
    cta: CTA,
    faq: [
      { q: 'Can my internet provider see I use a VPN?', a: 'It can usually see that you are connected to a VPN server, but not what travels inside the tunnel. Protocols such as VLESS Reality make the connection look more like ordinary HTTPS.' },
      { q: 'Does the VPN encrypt traffic that is already HTTPS?', a: 'Yes, it wraps it in a second layer. HTTPS protects the content; the VPN additionally hides which sites you contact from the local network.' },
      { q: 'Why do some apps behave differently with a VPN?', a: 'Some services adjust content or security checks based on the server’s IP and location. Switching to a nearer server usually helps.' },
      { q: 'Is all traffic on my iPhone tunnelled?', a: 'While connected, iOS sends device traffic through the VPN. Some system services and local network traffic follow Apple’s own rules.' },
    ],
  },

  'do-i-need-a-vpn': {
    h1: 'Do I need a VPN on my iPhone? An honest checklist',
    lead:
      'You do not need a VPN for everything — but in a few common situations it is the simplest protection you can add. This checklist helps you decide based on how you actually use your phone, without fear marketing.',
    sections: [
      {
        title: 'When a VPN clearly helps',
        body:
          'Public and guest Wi‑Fi is the classic case: cafés, airports, hotels, coworking spaces and conference networks are shared with strangers and run by people you do not know. A VPN encrypts everything between your iPhone and the VPN server, so the hotspot cannot see which services you use. It also helps on travel SIMs and on networks that slow down or filter certain services.',
      },
      {
        title: 'When it helps a little',
        body:
          'At home on your own router, a VPN mainly adds privacy from your internet provider, which otherwise sees the domains you visit. If you share your home network with guests or flatmates, that is another reason. Remote workers who join different networks during the day benefit from keeping one consistent, encrypted path.',
      },
      {
        title: 'When a VPN will not solve the problem',
        body:
          'A VPN does not stop phishing emails, scam sites, weak passwords or malware. It does not make you anonymous to services you are logged in to. It will not guarantee access to every streaming catalogue, and it is not a replacement for a corporate VPN if your employer requires one. If those are your concerns, start with updates, a password manager and two-factor authentication.',
      },
      {
        title: 'A simple way to decide',
        body:
          'Think about the last week. If you joined at least one network you do not control, a VPN is worth having ready. Set it up so you do not have to remember: FollowNet’s Auto-connect can start the VPN automatically whenever you join Wi‑Fi, while leaving your mobile data alone — or always, on every network.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect: Disabled, Wi‑Fi Only, LTE Only or Always.',
      },
      {
        title: 'Free or paid?',
        body:
          'Try before you pay. FollowNet Free is a real VPN with a weekly traffic allowance, the same protocols and Smart Connect, no credit card required. Premium removes the weekly limit, opens Premium locations and covers up to five devices. If Free covers your café and travel sessions, you may never need more.',
      },
    ],
    steps: {
      title: 'Set up a “don’t think about it” VPN',
      items: [
        'Install FollowNet and sign in with an email code.',
        'Connect once and allow the iOS VPN configuration.',
        'Open Settings → Auto-connect and choose Wi‑Fi Only (or Always).',
        'Keep Protocol on Smart so difficult networks are handled for you.',
        'Check the Statistics screen after a week to see how much traffic you really use.',
      ],
    },
    table: {
      title: 'Your situation and whether a VPN helps',
      head: ['Situation', 'VPN helps?', 'Why'],
      rows: [
        ['Café, airport or hotel Wi‑Fi', 'Yes, strongly', 'Shared network run by strangers'],
        ['Travel SIM or roaming', 'Yes', 'Unknown network, sometimes filtered'],
        ['Home Wi‑Fi you control', 'Somewhat', 'Privacy from your internet provider'],
        ['Phishing or scam links', 'No', 'Needs caution and security tools, not a tunnel'],
        ['Employer requires its VPN', 'Use theirs', 'Company policy comes first'],
      ],
    },
    bullets: [
      'Most valuable on Wi‑Fi you do not control and when travelling',
      'Adds privacy from your internet provider at home',
      'Does not replace updates, passwords or caution with links',
      'Auto-connect makes protection automatic on Wi‑Fi',
      'Free weekly traffic lets you decide before paying',
    ],
    cta: CTA,
    faq: [
      { q: 'Do I need a VPN on mobile data?', a: 'Mobile networks are generally safer than open Wi‑Fi. A VPN on LTE mainly adds privacy from the carrier and helps on filtered or roaming networks.' },
      { q: 'Should I keep the VPN on all the time?', a: 'You can. Auto-connect “Always” keeps it on everywhere; “Wi‑Fi Only” is a good balance if you mostly care about hotspots.' },
      { q: 'Does iCloud Private Relay replace a VPN?', a: 'Private Relay covers Safari and some traffic only. A VPN covers all apps on the device and lets you choose the server location.' },
      { q: 'Will a VPN protect my bank app?', a: 'It encrypts the path on untrusted networks, which is useful. Banking security itself still depends on the bank’s app, HTTPS and your device security.' },
    ],
  },

  'vpn-for-beginners': {
    h1: 'VPN for beginners: set up FollowNet on iPhone in five minutes',
    lead:
      'Never used a VPN before? You do not need to understand protocols to be protected. This beginner guide covers installation, the one iOS permission you will see, what the main screen means and the three settings worth knowing.',
    sections: [
      {
        title: 'What you need',
        body:
          'An iPhone or iPad with a recent version of iOS, an email address and about five minutes. FollowNet Free does not ask for a credit card. You sign in with a one-time code sent to your email, so there is no password to invent or forget.',
      },
      {
        title: 'The iOS permission prompt',
        body:
          'The first time you tap Connect, iOS shows a message that FollowNet wants to add a VPN configuration. This is normal for every VPN on the App Store — it is how Apple lets an app create a system-wide tunnel. Tap Allow and confirm with Face ID or your passcode. You only do this once; afterwards Connect works with a single tap.',
      },
      {
        title: 'Reading the main screen',
        body:
          'When the big button turns green and the timer starts, you are connected. Under the timer FollowNet shows the protocol in use, and at the bottom the current location with its ping. The VPN icon in the iPhone status bar confirms the tunnel is up. To disconnect, tap the button again.',
        image: 'connect',
        imageCaption: 'Connected: timer, protocol and current location at a glance.',
      },
      {
        title: 'Three settings worth knowing',
        body:
          'Protocol: leave it on Smart — FollowNet picks what works on each network. Auto-connect: choose Wi‑Fi Only so the VPN starts whenever you join a hotspot. Location: use Optimal location for speed, or pick a country from the list. Everything else — DNS, Network Profiles, Shortcuts — can wait until you are curious.',
        image: 'settings',
        imageCaption: 'Settings: protocol, DNS, Auto-connect, network profiles and other devices.',
      },
      {
        title: 'If something does not work',
        body:
          'Most problems have simple causes. On hotel or airport Wi‑Fi, first complete the login page in Safari, then connect. If the connection hangs, keep Smart on or try another location. If you are on the Free plan, check that weekly traffic is left on the Statistics screen. Restarting Wi‑Fi fixes many one-off glitches.',
      },
      {
        title: 'Using it on other devices',
        body:
          'The same account works on your iPad and in the FollowNet Chrome extension on a computer. On a new device, sign in with the same email or scan a QR code from Settings → Other devices on your phone. The Chrome extension protects browser tabs only; the iPhone and iPad apps protect the whole device.',
      },
    ],
    steps: {
      title: 'Your first connection, step by step',
      items: [
        'Download FollowNet from the App Store and open it.',
        'Enter your email and type the code you receive.',
        'Tap the large Connect button.',
        'Tap Allow on the iOS prompt and confirm with Face ID or passcode.',
        'Wait for the timer to start and the VPN icon to appear in the status bar.',
        'Optional: Settings → Auto-connect → Wi‑Fi Only.',
      ],
    },
    bullets: [
      'No credit card and no password: sign in with an email code',
      'Allow the iOS VPN prompt once, then connect with one tap',
      'Keep Protocol on Smart — no technical choices needed',
      'Auto-connect Wi‑Fi Only protects you on hotspots automatically',
      'The same account works on iPad and in Chrome',
    ],
    cta: CTA,
    faq: [
      { q: 'Is it safe to allow the VPN configuration?', a: 'Yes, for an App Store VPN this is the standard Apple mechanism. You can remove it any time in iOS Settings → VPN or by deleting the app.' },
      { q: 'Do I need to change any technical settings?', a: 'No. The defaults — Smart protocol and Optimal location — work for most people. Auto-connect is the only setting most beginners benefit from changing.' },
      { q: 'How do I know the VPN is on?', a: 'The FollowNet button is green with a running timer and the VPN icon appears in the iPhone status bar.' },
      { q: 'What happens when Free traffic runs out?', a: 'New connections pause until the weekly allowance resets, or you can upgrade to Premium for unlimited traffic.' },
    ],
  },

  'free-vpn-vs-paid': {
    h1: 'Free VPN vs paid VPN: what you really get (and give up)',
    lead:
      '“Free” VPNs range from honest limited plans to apps that sell your data. Paid plans are not automatically better either. Here is what actually differs, what to check before trusting either, and how FollowNet’s Free and Premium compare.',
    sections: [
      {
        title: 'How free VPNs pay their bills',
        body:
          'Running servers costs money, so every free VPN is funded somehow. Honest models are a limited free tier that encourages upgrades, or advertising inside the app. Problematic models sell browsing data, inject ads into traffic or bundle tracking SDKs. The privacy policy and the app’s privacy label on the App Store usually tell you which kind you are looking at.',
      },
      {
        title: 'Typical limits of free plans',
        body:
          'Expect a data cap (daily, weekly or monthly), fewer server locations, slower or busier servers, ads, or a time limit per session. None of these is a problem by itself — they become a problem when they are hidden. A good free plan shows its limit clearly so you can see when you are close to it.',
      },
      {
        title: 'FollowNet Free in practice',
        body:
          'FollowNet Free is the same app with the same protocols, Smart Connect, DNS presets and Auto-connect. The difference is a weekly traffic allowance and the Free set of locations. The Statistics screen shows how much you have used and how much is left this week, and the allowance resets weekly rather than daily.',
        image: 'stats',
        imageCaption: 'Statistics: sessions, time, data used and the weekly cap.',
      },
      {
        title: 'What Premium adds',
        body:
          'Premium removes the weekly limit, unlocks Premium locations, lets you use one subscription on up to five devices and removes ads. It is bought through the App Store as a monthly or annual subscription; the annual plan includes a short free trial shown on Apple’s payment sheet. Encryption is the same on both plans — you pay for capacity and choice, not for “stronger security”.',
        image: 'premium',
        imageCaption: 'Premium: unlimited traffic, all Premium servers, Smart Connect and up to five devices.',
      },
      {
        title: 'Red flags in any VPN, free or paid',
        body:
          'Be careful with apps that have no clear company or privacy policy, promise “100% anonymity”, show fake countdown timers or claim thousands of servers in every country. Also check what happens when you cancel: subscriptions bought through the App Store can be managed and cancelled in your Apple ID settings at any time.',
      },
    ],
    table: {
      title: 'FollowNet Free vs Premium',
      head: ['', 'Free', 'Premium'],
      rows: [
        ['Traffic', 'Weekly allowance shown in the app', 'Unlimited'],
        ['Locations', 'Free locations', 'Free + Premium locations'],
        ['Protocols and Smart Connect', 'Included', 'Included'],
        ['DNS presets, Auto-connect, Speed Test', 'Included', 'Included'],
        ['Devices', 'Your devices with the Free allowance', 'Up to 5 devices'],
        ['Ads', 'May be shown in some regions', 'No ads'],
      ],
    },
    steps: {
      title: 'How to decide in one week',
      items: [
        'Use FollowNet Free on the networks you actually join — café, office, travel.',
        'Check the Statistics screen at the end of the week.',
        'If you stayed within the allowance and the Free locations worked, stay on Free.',
        'If you hit the limit or need a specific Premium location, consider Premium.',
        'Start with the monthly plan if you are unsure; switch to annual later.',
      ],
    },
    bullets: [
      'Every free VPN is funded somehow — check how',
      'A good free plan shows its limits openly',
      'FollowNet Free: same protocols, weekly traffic allowance',
      'Premium: unlimited traffic, more locations, up to five devices',
      'Encryption does not depend on the plan',
    ],
    cta: CTA,
    faq: [
      { q: 'Is FollowNet Free really free?', a: 'Yes. No card is required. You get a weekly traffic allowance; Premium is optional.' },
      { q: 'Is a paid VPN more secure than a free one?', a: 'Not automatically. Security depends on the protocols and the provider’s practices. In FollowNet both plans use the same encryption.' },
      { q: 'Can I cancel Premium any time?', a: 'Yes. Subscriptions are managed through your Apple ID; cancel before renewal and you keep access until the end of the paid period.' },
      { q: 'Does one Premium subscription cover my iPad?', a: 'Yes, Premium covers up to five devices signed in to the same account, including the Chrome extension.' },
    ],
  },

  'vpn-vs-proxy': {
    h1: 'VPN vs proxy: what is the difference and which one do you need?',
    lead:
      'Both a VPN and a proxy send your traffic through another server, so they are often confused. The real difference is scope: a VPN covers the whole device, a proxy usually covers one app — typically the browser. Here is when each makes sense, with FollowNet’s iPhone app and Chrome extension as examples.',
    sections: [
      {
        title: 'What a proxy does',
        body:
          'A proxy is a server that forwards requests for one application. You configure it in that app — most often the browser — and only that app’s traffic goes through it. Many proxies do not encrypt anything themselves; secure ones use encrypted connections, but the coverage is still limited to the configured app.',
      },
      {
        title: 'What a VPN does',
        body:
          'A VPN creates an encrypted tunnel at the system level. On iPhone, FollowNet uses Apple’s Network Extension, so Safari, messengers, mail, games and system services all go through the tunnel while it is on. You do not configure each app separately, and apps that ignore proxy settings are covered too.',
      },
      {
        title: 'FollowNet uses both — on different devices',
        body:
          'On iPhone and iPad, FollowNet is a full VPN for the whole device. On a desktop computer, the FollowNet Chrome extension works as a browser proxy: it protects Chrome tabs with the same account, adds an optional browser Kill Switch, ad and tracker lists, and per-site routing. It does not cover Slack, Zoom or other desktop apps.',
      },
      {
        title: 'When a proxy is enough',
        body:
          'If you only need to protect web browsing on a laptop — for example in a café or a shared office — a browser proxy is light, quick to switch on and does not touch the rest of the system. Per-site routing lets you send only chosen sites through it while others stay direct.',
      },
      {
        title: 'When you want a VPN',
        body:
          'Whenever apps outside the browser matter — messengers, mail, banking apps, games, calls — you want a system VPN. On a phone this is almost always the case, which is why FollowNet on iOS is a VPN, not a proxy.',
      },
    ],
    table: {
      title: 'VPN vs proxy side by side',
      head: ['', 'VPN (FollowNet iOS)', 'Proxy (FollowNet Chrome)'],
      rows: [
        ['Coverage', 'All apps on the device', 'Browser tabs only'],
        ['Setup', 'One iOS permission, then one tap', 'Install extension, sign in'],
        ['Encryption', 'Whole tunnel to the VPN server', 'Browser traffic to the proxy'],
        ['Kill Switch', 'Auto-connect rules on iOS', 'Browser Kill Switch'],
        ['Best for', 'Phones, all-app protection', 'Laptop browsing in public places'],
      ],
    },
    steps: {
      title: 'Choosing in practice',
      items: [
        'On iPhone or iPad: install the FollowNet app — it covers every app.',
        'On a laptop where you only browse: add the FollowNet Chrome extension.',
        'Sign in to both with the same email — the account and plan are shared.',
        'Use per-site routing in Chrome if only some sites should go through the proxy.',
      ],
    },
    bullets: [
      'Proxy: one app (usually the browser); VPN: the whole device',
      'FollowNet on iPhone is a system VPN via Network Extension',
      'FollowNet for Chrome is a browser proxy with Kill Switch and routing',
      'One account and plan across both',
      'Messengers, calls and banking apps need a VPN, not a browser proxy',
    ],
    cta: CTA,
    faq: [
      { q: 'Is a proxy less secure than a VPN?', a: 'Not necessarily for the traffic it covers, but it covers less. Anything outside the configured app is unprotected.' },
      { q: 'Is there a FollowNet VPN app for Mac or Windows?', a: 'Today FollowNet focuses on iPhone/iPad and the Chrome extension for desktop browsing.' },
      { q: 'Can I use the iPhone app and Chrome extension together?', a: 'Yes, with the same account. Premium covers up to five devices.' },
      { q: 'Does the Chrome extension hide my IP from websites?', a: 'For sites opened in Chrome through the proxy, websites see the proxy server’s address.' },
    ],
  },

  'what-is-dns-leak': {
    h1: 'DNS leak test: what a DNS leak is and how to fix it',
    lead:
      'A DNS leak happens when your device looks up websites outside the VPN, so your internet provider still sees every site you open. Here is how to test and fix it.',
    sections: [
      {
        title: 'What a DNS leak is',
        body:
          'Before your phone opens a site, it asks a DNS server for the site’s address. With a VPN on, those lookups should travel inside the tunnel to the resolver the VPN uses. A leak is when they go to your internet provider, mobile carrier or the Wi‑Fi network instead. The pages stay encrypted, but the list of domains you visit does not.',
      },
      {
        title: 'What a leak reveals, and what it doesn’t',
        body:
          'Whoever receives the leaked lookups sees each domain and your real IP address, so they can link your browsing to you. They don’t see the pages, messages or passwords: HTTPS still protects those. A leak is a privacy problem, not a sign that someone broke into your device.',
      },
      {
        title: 'Why DNS leaks happen',
        body:
          'Most leaks come from a setting that overrides the VPN: a DNS server typed into Wi‑Fi or router settings, Private DNS on Android, secure DNS in the browser, or an old VPN configuration profile. Others happen when the VPN drops and lookups fall back to the local network for a few seconds, or when the network uses IPv6 and the VPN covers only IPv4. Sites you send outside the VPN with split tunneling are expected to show up outside it.',
      },
      {
        title: 'How to fix a DNS leak on iPhone, Android and Mac',
        body:
          'iPhone and iPad: set Settings → Wi‑Fi → ⓘ → Configure DNS to Automatic, and remove VPN profiles you don’t recognise in Settings → General → VPN & Device Management. Android: set Private DNS to Off or Automatic while the VPN is on, and turn on Always-on VPN and Block connections without VPN in the VPN settings. Mac: remove manual servers in System Settings → Wi‑Fi → Details → DNS. In Chrome or Firefox, turn off secure DNS or point it at the resolver you chose in the VPN. Then reconnect and test again.',
      },
      {
        title: 'How FollowNet handles DNS',
        body:
          'While FollowNet is connected, you choose who answers lookups in Settings → DNS: Default, Cloudflare, Google, Quad9, AdGuard or AdGuard Family. Settings → Kill switch keeps the internet blocked if the VPN drops unexpectedly, so lookups don’t slip out to the local network while it reconnects. FollowNet works on iPhone, iPad, Mac and Android with one account. The Free plan has a weekly traffic limit that resets every Monday.',
        image: 'dns',
        imageCaption: 'DNS presets in FollowNet: Default, Cloudflare, Google, AdGuard, AdGuard Family and Quad9.',
      },
      {
        title: 'What a test can’t prove',
        body:
          'A clean result holds for this network, at this moment. Test again after you change networks, DNS presets or browser settings. No VPN can promise zero leaks in every operating system edge case, so keep iOS, Android and macOS updated. For WebRTC and IPv6 leaks, use the IP check page on this site: it runs in your browser and stores nothing.',
      },
    ],
    steps: {
      title: 'How to run a DNS leak test in two minutes',
      items: [
        'Turn the VPN off and note your internet provider’s name on an IP check page.',
        'Connect FollowNet, or the VPN you want to test.',
        'Open a DNS leak test site such as dnsleaktest.com and run the extended test.',
        'Read the server list: you should see your VPN’s or chosen DNS provider’s servers, never your internet provider.',
        'Repeat on mobile data and on another Wi‑Fi network.',
      ],
    },
    table: {
      title: 'What your DNS leak test result means',
      head: ['Result', 'What it means', 'What to do'],
      rows: [
        ['Only your VPN’s or chosen DNS servers', 'No DNS leak', 'Nothing'],
        ['Your internet provider or mobile carrier', 'DNS leak', 'Remove manual DNS, reconnect, test again'],
        ['Your browser’s DNS provider', 'Browser secure DNS overrides the VPN', 'Turn it off or match the VPN’s resolver'],
        ['Hotel, office or school servers', 'Lookups leave through the local network', 'Finish the login page, reconnect, test again'],
        ['An unfamiliar company in the VPN server’s country', 'Usually the VPN’s hosting or DNS partner', 'Fine if it isn’t your own provider'],
        ['A leak only after a network change', 'Lookups escaped during the reconnect', 'Turn on the kill switch'],
      ],
    },
    bullets: [
      'A DNS leak shows your provider which sites you visit, even with the VPN on',
      'Run the extended test, not just the standard one',
      'Your provider’s name in the results means a leak',
      'Manual DNS, Private DNS and browser secure DNS cause most leaks',
      'A kill switch stops leaks when the VPN drops',
    ],
    cta: CTA,
    faq: [
      { q: 'Is a DNS leak dangerous?', a: 'It exposes the domains you visit and your real IP to whoever runs the resolver, usually your provider or the Wi‑Fi owner. Page contents and passwords stay protected by HTTPS.' },
      { q: 'Does a DNS leak reveal my IP address?', a: 'To the resolver, yes: it sees the address each lookup came from. The websites you open still see the VPN server’s address.' },
      { q: 'Is a DNS leak test safe?', a: 'Yes. The test site makes your device look up a few random names and shows which servers asked. You install nothing and share no more than with any other site.' },
      { q: 'Can my iPhone leak DNS with a VPN on?', a: 'It can, usually because of an old configuration profile, a DNS server set by hand for one Wi‑Fi network, or a dropped connection. Test again after any change.' },
      { q: 'What is DNS leak protection?', a: 'It means the VPN app handles your DNS lookups itself and blocks traffic when the tunnel drops. In FollowNet you pick the resolver in Settings → DNS and turn on Settings → Kill switch.' },
      { q: 'Does incognito mode stop DNS leaks?', a: 'No. Incognito only keeps history off your device. Lookups go out the same way as in a normal window.' },
    ],
  },

  'vpn-hotel-wifi': {
    h1: 'Using a VPN on hotel Wi‑Fi with your iPhone',
    lead:
      'Hotel Wi‑Fi is shared, often old, and usually sits behind a login page. That makes it one of the best places to use a VPN — and one of the most frustrating if you connect in the wrong order. Here is the routine that works.',
    sections: [
      {
        title: 'Why hotel networks deserve a VPN',
        body:
          'Every guest shares the same network, equipment is rarely updated, and you have no idea who manages it. Some hotels also log traffic or inject pages. A VPN encrypts everything between your iPhone and the VPN server, so neither other guests nor the network operator can see which services you use.',
      },
      {
        title: 'Login page first, VPN second',
        body:
          'Most hotels use a captive portal — the page where you enter your room number or accept terms. It needs a direct connection. If the VPN is already running, the page may not load and the tunnel cannot reach the internet. Join the Wi‑Fi, finish the portal in Safari, check that a normal site opens, then connect FollowNet.',
      },
      {
        title: 'Pick the right settings',
        body:
          'On calm hotel networks the Public Wi‑Fi profile is ideal: WireGuard for speed, Quad9 DNS and Auto-connect on Wi‑Fi. Some hotels throttle or block VPN traffic; then switch to the Restricted profile, which keeps Smart Connect on and lets it fall back to AmneziaWG, Hysteria2 or VLESS Reality.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect on Wi‑Fi Only starts the VPN on every hotspot automatically.',
      },
      {
        title: 'Check the speed honestly',
        body:
          'Hotel uplinks are often slow in the evening when everyone streams. Run Speed Test without and with the VPN on the same network. If the difference is large, pick a closer server or let Optimal location choose. The VPN cannot add bandwidth the hotel does not have.',
        image: 'speedtest',
        imageCaption: 'Speed Test shows download, upload, latency, jitter and packet loss.',
      },
      {
        title: 'Save what works',
        body:
          'Hotel chains often use the same network setup in every property. When you find a combination that works — protocol, DNS and server — save it as a custom Network Profile and name it after the chain. Next time, apply it with one tap.',
      },
      {
        title: 'When the connection keeps dropping',
        body:
          'Some portals log you out every few hours or every day. When the VPN suddenly stops passing traffic, disconnect, open Safari to see whether the login page is back, sign in again and reconnect. That is the hotel’s policy, not a VPN fault.',
      },
    ],
    steps: {
      title: 'Hotel Wi‑Fi routine',
      items: [
        'Join the hotel Wi‑Fi and complete the login page in Safari.',
        'Open any normal site to confirm the internet works.',
        'Connect FollowNet with the Public Wi‑Fi or Smart profile.',
        'If it will not connect or pages hang, switch to the Restricted profile.',
        'Run Speed Test, and pick a closer server if needed.',
        'Save the working setup as a custom profile for this hotel chain.',
      ],
    },
    bullets: [
      'Shared hotel networks are a prime case for a VPN',
      'Always finish the login page before connecting',
      'Public Wi‑Fi profile for calm networks, Restricted for difficult ones',
      'Speed Test reveals whether the hotel or the server is the bottleneck',
      'Save a working profile per hotel chain',
    ],
    cta: CTA,
    faq: [
      { q: 'Why does the hotel login page not open with the VPN on?', a: 'The portal needs a direct connection. Disconnect, finish the login, then reconnect.' },
      { q: 'Is hotel Wi‑Fi with a password safe?', a: 'A shared password protects you from outsiders, not from other guests or the operator. A VPN adds that missing layer.' },
      { q: 'Will a VPN fix slow hotel Wi‑Fi?', a: 'No. It can sometimes help if the hotel throttles specific services, but it cannot add bandwidth.' },
      { q: 'Is Free enough for a hotel stay?', a: 'For browsing, messaging and email, usually yes. Evening streaming can use the weekly allowance quickly; Premium is unlimited.' },
    ],
  },

  'vpn-airport-wifi': {
    h1: 'Airport Wi‑Fi and VPN: staying private while you travel',
    lead:
      'Airport Wi‑Fi is free, crowded and full of look-alike networks. A VPN keeps your traffic encrypted while you wait for your flight. Here is how to connect safely, what to expect from speed and how to make the most of a limited Free allowance.',
    sections: [
      {
        title: 'Risks specific to airports',
        body:
          'Thousands of people share the same hotspots, and it is easy to create a fake network with an official-sounding name. Before connecting, check the official network name on airport signs. Once connected, a VPN encrypts your traffic so neither the network nor other passengers can see what you do.',
      },
      {
        title: 'Connect in the right order',
        body:
          'Airport networks almost always have a login page. Join the network, complete the page (sometimes it asks for an email or shows an advert), check that a normal site loads, and only then tap Connect in FollowNet. With Auto-connect set to Wi‑Fi Only, the VPN will start by itself once the portal is done.',
      },
      {
        title: 'Expect congestion',
        body:
          'At peak times airport Wi‑Fi can be very slow. Choose a nearby server or Optimal location, and run Speed Test before a large download. If the Wi‑Fi is unusable, switch to mobile data — FollowNet works on LTE too, and Auto-connect Always keeps it on across both.',
        image: 'servers',
        imageCaption: 'Pick a nearby location or let Optimal location choose for you.',
      },
      {
        title: 'Making a Free allowance last',
        body:
          'Video streaming uses the weekly allowance fastest. Download films and music at home before you travel, keep the VPN for messaging, email, banking and browsing at the gate, and skip unnecessary speed tests. Check the remaining traffic on the Statistics screen; Premium removes the limit if you travel often.',
        image: 'stats',
        imageCaption: 'Statistics shows how much of the weekly allowance is left.',
      },
      {
        title: 'Roaming and arrival',
        body:
          'After landing, you may be on a foreign SIM or roaming. Keep Smart Connect on: some networks abroad handle VPN traffic differently, and Smart Connect falls back to a protocol that works. The Travel profile uses IKEv2, which copes well with switching between airport Wi‑Fi and cellular.',
      },
    ],
    steps: {
      title: 'Before and at the airport',
      items: [
        'At home: install FollowNet, sign in and download offline content.',
        'Set Auto-connect to Wi‑Fi Only or apply the Travel profile.',
        'At the airport: confirm the official Wi‑Fi name on signs.',
        'Join it and complete the login page.',
        'Let FollowNet connect, then browse, message and work as usual.',
      ],
    },
    bullets: [
      'Verify the official network name — fake hotspots exist',
      'Finish the login page, then connect the VPN',
      'Choose a nearby server; airports are congested',
      'Download videos before you go to save Free traffic',
      'Travel profile and Smart Connect help on foreign networks',
    ],
    cta: CTA,
    faq: [
      { q: 'Is airport Wi‑Fi dangerous?', a: 'It is shared with many strangers and easy to imitate. Using the official network plus a VPN removes most of the risk for everyday use.' },
      { q: 'Should I use airport Wi‑Fi or mobile data?', a: 'Mobile data is usually safer and sometimes faster. If you use Wi‑Fi, keep the VPN on.' },
      { q: 'Why is the VPN slow at the airport?', a: 'The Wi‑Fi itself is usually congested. A nearby server helps; the VPN cannot add bandwidth.' },
      { q: 'Does FollowNet work abroad?', a: 'Yes, subject to local laws. Smart Connect adapts to different network conditions.' },
    ],
  },

  'vpn-for-remote-work': {
    h1: 'VPN for remote work: protecting your iPhone in cafés, coworkings and on the road',
    lead:
      'Working remotely means email, documents and calls over networks you do not control. A personal VPN keeps that traffic encrypted. Here is a practical setup for remote workers — and where your employer’s rules take priority.',
    sections: [
      {
        title: 'Why remote work needs encryption',
        body:
          'Your day may start on home Wi‑Fi, continue in a café and end in a coworking space or on a train. Each network is run by someone else. A VPN encrypts the path for mail, chat, cloud documents and video calls, so the network operator cannot see which services you use or tamper with unencrypted traffic.',
      },
      {
        title: 'Personal VPN vs corporate VPN',
        body:
          'If your company provides its own VPN for accessing internal systems, use it — company policy wins and FollowNet is not a replacement. FollowNet is a personal VPN: it protects your device on public networks and is ideal for freelancers, contractors and anyone without a corporate VPN.',
      },
      {
        title: 'Recommended setup',
        body:
          'Set Auto-connect to Wi‑Fi Only so the VPN starts on every hotspot. Keep Protocol on Smart for reliability across different networks. For important calls, pick a server close to you or to the people you are calling — latency matters more than raw download speed for video.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect on Wi‑Fi Only protects you in every café automatically.',
      },
      {
        title: 'Check call quality before it matters',
        body:
          'Run Speed Test ten minutes before a meeting. Look at latency and jitter, not just download: high jitter causes choppy audio even on a fast connection. If it looks bad, try another nearby server or switch to mobile data for the call.',
        image: 'speedtest',
        imageCaption: 'Jitter and packet loss matter most for video calls.',
      },
      {
        title: 'Phone and laptop with one account',
        body:
          'Use FollowNet on your iPhone for all apps, and the FollowNet Chrome extension on your laptop for browser-based work — webmail, Google Docs, Notion, CRMs. One Premium subscription covers up to five devices. Remember that the Chrome extension protects Chrome tabs only, not desktop apps like Slack or Zoom.',
      },
      {
        title: 'When Free is not enough',
        body:
          'Daily video calls and large file uploads use a lot of traffic. If you work remotely every day, Premium’s unlimited traffic is the practical choice; Free works well for occasional café sessions.',
      },
    ],
    steps: {
      title: 'Remote work checklist',
      items: [
        'Install FollowNet on your iPhone and sign in.',
        'Set Auto-connect → Wi‑Fi Only.',
        'Add the FollowNet Chrome extension on your laptop with the same email.',
        'Before calls, run Speed Test and pick a nearby server if jitter is high.',
        'Follow your employer’s VPN policy for internal systems.',
      ],
    },
    bullets: [
      'Encrypts mail, chat, documents and calls on public networks',
      'Use your company’s VPN when policy requires it',
      'Auto-connect Wi‑Fi Only removes the need to remember',
      'Watch latency and jitter before important calls',
      'One account for iPhone and Chrome; Premium covers five devices',
    ],
    cta: CTA,
    faq: [
      { q: 'Can I use FollowNet together with my company VPN?', a: 'iOS runs one VPN at a time. Use the company VPN when you need internal systems and FollowNet otherwise.' },
      { q: 'Does a VPN make video calls worse?', a: 'It adds a little latency. A nearby server keeps it minimal; Speed Test shows the real effect.' },
      { q: 'Does FollowNet protect Slack or Zoom on my laptop?', a: 'The Chrome extension covers browser tabs only. On iPhone, the app covers every app including Slack and Zoom.' },
      { q: 'Is my work data visible to FollowNet?', a: 'Traffic inside HTTPS remains encrypted end to end. What FollowNet processes is described in the Privacy Policy.' },
    ],
  },

  'wireguard-vs-ikev2': {
    h1: 'WireGuard vs IKEv2 on iPhone: which VPN protocol should you use?',
    lead:
      'WireGuard and IKEv2 are the two most common VPN protocols on iOS, and FollowNet supports both. They are equally secure in practice; the difference is in speed, behaviour when you move between networks and how easily networks recognise them.',
    sections: [
      {
        title: 'WireGuard in short',
        body:
          'WireGuard is a modern protocol with a small, auditable codebase and current cryptography. It connects quickly, has low overhead and is usually the fastest option on stable home and office networks. Because its traffic has a recognisable pattern, some networks throttle or block it.',
      },
      {
        title: 'IKEv2 in short',
        body:
          'IKEv2 is an established standard with native support in iOS. Its strength is mobility: when you walk from Wi‑Fi to LTE or ride through areas with patchy coverage, it resumes the tunnel smoothly. It is slightly heavier than WireGuard and can also be blocked by restrictive networks.',
      },
      {
        title: 'Speed',
        body:
          'On a calm network WireGuard is typically a little faster and has lower latency. The difference is often small next to the effect of server distance. Measure it yourself: connect to the same server with each protocol and run Speed Test twice.',
        image: 'speedtest',
        imageCaption: 'Compare protocols on the same server with Speed Test.',
      },
      {
        title: 'Switching networks',
        body:
          'If you commute, travel or move around a lot, IKEv2’s reconnection behaviour is noticeable — fewer stalls when the phone hands over between networks. That is why FollowNet’s Travel profile uses IKEv2 by default.',
      },
      {
        title: 'When neither works',
        body:
          'Some networks interfere with both. Then use Smart Connect: it falls back to AmneziaWG (a WireGuard variant with altered traffic patterns), Hysteria2 (over QUIC, good on lossy links) or VLESS Reality (looks like ordinary HTTPS). The Restricted profile keeps that ladder on by default.',
        image: 'protocol',
        imageCaption: 'Choose WireGuard or IKEv2 manually, or leave Smart on.',
      },
    ],
    table: {
      title: 'WireGuard vs IKEv2',
      head: ['', 'WireGuard', 'IKEv2'],
      rows: [
        ['Speed on stable networks', 'Usually the fastest', 'Fast, slightly more overhead'],
        ['Switching Wi‑Fi ↔ LTE', 'Good', 'Excellent, resumes smoothly'],
        ['Connection time', 'Very quick', 'Quick'],
        ['Blocked on restrictive networks', 'Sometimes', 'Sometimes'],
        ['FollowNet profile', 'Public Wi‑Fi', 'Travel'],
      ],
    },
    steps: {
      title: 'Pick yours in two minutes',
      items: [
        'Connect to a nearby server with WireGuard and run Speed Test.',
        'Switch to IKEv2 on the same server and run Speed Test again.',
        'If you mostly sit still, keep the faster one.',
        'If you move a lot, prefer IKEv2 or the Travel profile.',
        'If neither connects, return to Smart and let it fall back.',
      ],
    },
    bullets: [
      'Both are secure; the difference is speed and mobility',
      'WireGuard: fastest on stable networks',
      'IKEv2: best when switching between Wi‑Fi and LTE',
      'Smart Connect falls back to AmneziaWG, Hysteria2 or VLESS Reality',
      'Measure on your own network with Speed Test',
    ],
    cta: CTA,
    faq: [
      { q: 'Which is more secure?', a: 'Both use strong modern cryptography when implemented correctly. Choose based on speed and mobility, not security.' },
      { q: 'Which uses less battery?', a: 'WireGuard is generally a little lighter, but the difference is small in daily use.' },
      { q: 'Can I let FollowNet choose?', a: 'Yes. Smart Connect picks the protocol for each network and switches if one fails.' },
      { q: 'Are both available on Free?', a: 'Protocol availability follows your plan in the app; the core protocols are available on Free within the weekly allowance.' },
    ],
  },

  'what-is-kill-switch-vpn': {
    h1: 'What is a VPN kill switch, and how does it work on iPhone and Chrome?',
    lead:
      'A kill switch is a safety net: if the VPN connection drops, it stops traffic from flowing unprotected. How it works depends on the platform. Here is what it means on iPhone, in FollowNet’s Chrome extension, and how to set things up so a drop does not expose you.',
    sections: [
      {
        title: 'The problem a kill switch solves',
        body:
          'VPN connections can drop — a weak signal, a network change, a server restart. For a few seconds apps may then send traffic outside the tunnel over the local network. On a hotspot you do not trust, that is exactly what you wanted to avoid. A kill switch blocks traffic until the tunnel is back.',
      },
      {
        title: 'On desktop: the Chrome Kill Switch',
        body:
          'FollowNet’s Chrome extension includes a browser Kill Switch. When enabled, Chrome stops loading pages if the proxy connection fails, instead of silently falling back to a direct connection. It is scoped to Chrome: other browsers and desktop apps are not affected.',
      },
      {
        title: 'On iPhone: how iOS handles it',
        body:
          'iOS manages VPN tunnels at the system level through Network Extension. FollowNet relies on that system behaviour plus Auto-connect rules to bring the tunnel back quickly: with Auto-connect set to Always, the VPN restarts automatically on every network. We do not promise a magic toggle that guarantees zero packets on every iOS edge case — no honest iOS VPN can.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect Always restarts the VPN on any network.',
      },
      {
        title: 'Settings that reduce leaks on iPhone',
        body:
          'Use Auto-connect Always on untrusted networks. Keep Protocol on Smart, so a failing protocol is replaced instead of leaving you disconnected. On difficult networks apply the Restricted profile, which combines Smart Connect with Always and the fastest server. Add a Home Screen widget to see at a glance whether you are protected.',
      },
      {
        title: 'What a kill switch cannot do',
        body:
          'It cannot prevent leaks you cause yourself — signing in to accounts, sharing location or installing tracking apps. It also cannot keep you online on a broken network; it only keeps traffic from going out unprotected while the VPN reconnects.',
      },
    ],
    table: {
      title: 'Kill switch behaviour by platform',
      head: ['', 'FollowNet iOS', 'FollowNet Chrome'],
      rows: [
        ['Scope', 'Whole device while connected', 'Chrome tabs'],
        ['Mechanism', 'iOS Network Extension + Auto-connect', 'Browser Kill Switch setting'],
        ['If the connection drops', 'Auto-connect re-establishes the tunnel', 'Chrome stops loading pages'],
        ['Recommended setting', 'Auto-connect Always or Restricted profile', 'Kill Switch on'],
      ],
    },
    steps: {
      title: 'Turn on the protections',
      items: [
        'iPhone: Settings → Auto-connect → Always.',
        'iPhone: keep Protocol on Smart, or apply the Restricted profile.',
        'Chrome: open the FollowNet extension settings and enable Kill Switch.',
        'Add the FollowNet widget to your Home Screen to watch status.',
      ],
    },
    bullets: [
      'A kill switch blocks traffic when the VPN drops',
      'Chrome extension: explicit browser Kill Switch',
      'iPhone: iOS Network Extension plus Auto-connect Always',
      'Smart Connect replaces a failing protocol automatically',
      'No kill switch protects against your own logins and apps',
    ],
    cta: CTA,
    faq: [
      { q: 'Does FollowNet have a kill switch on iPhone?', a: 'FollowNet uses iOS’s system VPN handling with Auto-connect to restore the tunnel; the explicit Kill Switch toggle is in the Chrome extension.' },
      { q: 'Will a kill switch block my internet entirely?', a: 'Only while the VPN is reconnecting. If the network itself is down, you will be offline either way.' },
      { q: 'Should I always use a kill switch?', a: 'On untrusted networks, yes. At home it is optional.' },
      { q: 'Does the Chrome Kill Switch affect other browsers?', a: 'No, it only applies to Chrome with the FollowNet extension.' },
    ],
  },

  'vpn-not-connecting-iphone': {
    h1: 'VPN not connecting on iPhone? A step-by-step fix',
    lead:
      'When a VPN refuses to connect, the cause is almost always one of five things: the iOS permission, a Wi‑Fi login page, the traffic limit, a network that blocks the protocol, or a temporary glitch. Work through this list in order — most problems are solved in the first three steps.',
    sections: [
      {
        title: '1. Check the iOS VPN permission',
        body:
          'If you tapped “Don’t Allow” on the iOS prompt, or the VPN configuration was removed, FollowNet cannot start the tunnel. Open FollowNet and tap Connect again — iOS will ask once more. You can also check iOS Settings → VPN to see whether the FollowNet configuration is present.',
      },
      {
        title: '2. Finish any Wi‑Fi login page',
        body:
          'Hotels, airports, trains and some cafés require you to sign in on a captive portal before the internet works. Disconnect the VPN, open Safari, complete the page, confirm a normal site loads, then connect again.',
      },
      {
        title: '3. Check your traffic allowance',
        body:
          'On the Free plan, new connections pause when the weekly allowance is used up. Open the Statistics screen to see what is left. Wait for the weekly reset or upgrade to Premium for unlimited traffic.',
        image: 'stats',
        imageCaption: 'Statistics shows the weekly cap and how much is used.',
      },
      {
        title: '4. Let Smart Connect handle the network',
        body:
          'Some networks block or slow specific protocols. Set Protocol to Smart so FollowNet can fall back automatically. If it still fails, apply the Restricted profile, or manually try AmneziaWG, Hysteria2 or VLESS Reality. Also try another server — one location may be busy or temporarily unavailable.',
        image: 'protocol',
        imageCaption: 'Settings → VPN Protocol: Smart is the most resilient choice.',
      },
      {
        title: '5. Rule out a glitch',
        body:
          'Toggle Airplane mode on and off, forget and rejoin the Wi‑Fi network, or switch to mobile data to see whether the problem is the network. Make sure FollowNet and iOS are up to date. As a last resort, remove the VPN configuration in iOS Settings → VPN and connect again in FollowNet to recreate it.',
      },
      {
        title: 'Connected but nothing loads',
        body:
          'If FollowNet shows Connected but pages do not open, the network is probably interfering with the protocol. Switch protocol or server, and run Speed Test to confirm traffic passes. FollowNet checks real traffic before treating a session as healthy, but networks can change mid-session.',
      },
    ],
    steps: {
      title: 'Quick fix checklist',
      items: [
        'Tap Connect and allow the VPN configuration if iOS asks.',
        'Disconnect, finish the Wi‑Fi login page in Safari, reconnect.',
        'Check remaining weekly traffic on the Statistics screen (Free plan).',
        'Set Protocol to Smart, or apply the Restricted profile.',
        'Choose a different server.',
        'Toggle Airplane mode or switch to mobile data to test the network.',
        'Update FollowNet and iOS; recreate the VPN configuration if needed.',
      ],
    },
    table: {
      title: 'Symptom and likely cause',
      head: ['Symptom', 'Likely cause', 'Fix'],
      rows: [
        ['Connect does nothing', 'VPN permission missing', 'Allow the iOS prompt'],
        ['Works on LTE, not on Wi‑Fi', 'Captive portal or blocked protocol', 'Finish login; use Smart or Restricted'],
        ['Stopped working mid-week', 'Free allowance used', 'Wait for reset or upgrade'],
        ['Connected but no pages', 'Protocol interfered with', 'Switch protocol or server'],
        ['Fails everywhere', 'Temporary glitch', 'Airplane mode, update, recreate configuration'],
      ],
    },
    bullets: [
      'Most failures: permission, login page or traffic limit',
      'Smart Connect and the Restricted profile handle difficult networks',
      'Try another server before assuming the app is broken',
      'Test on mobile data to tell network problems from app problems',
      'Recreating the VPN configuration fixes rare iOS glitches',
    ],
    cta: CTA,
    faq: [
      { q: 'Why does the VPN work on LTE but not on Wi‑Fi?', a: 'The Wi‑Fi network probably needs a login page or blocks the protocol. Finish the login and use Smart Connect.' },
      { q: 'I accidentally tapped “Don’t Allow”. What now?', a: 'Tap Connect in FollowNet again; iOS will show the prompt again.' },
      { q: 'Does reinstalling the app help?', a: 'Rarely necessary. Recreating the VPN configuration from iOS Settings → VPN usually does the same job.' },
      { q: 'Who can I contact if nothing helps?', a: 'Write to support@follow-net.com with your network type, protocol and the time it happened.' },
    ],
  },

  'vpn-slow-iphone': {
    h1: 'VPN slow on iPhone? How to find the cause and speed it up',
    lead:
      'Some slowdown with a VPN is normal; a lot of it is not. The trick is to measure before changing anything. This guide shows how to find out whether the network, the server or the protocol is the bottleneck — and what to do in each case.',
    sections: [
      {
        title: 'Measure first',
        body:
          'Disconnect the VPN and run a speed test to get your baseline. Then connect FollowNet and run its built-in Speed Test on the same network. Compare download, upload, latency and jitter. If the baseline is already slow, the network is the problem, not the VPN.',
        image: 'speedtest',
        imageCaption: 'FollowNet Speed Test: download, upload, latency, jitter and loss.',
      },
      {
        title: 'Server distance matters most',
        body:
          'Every extra thousand kilometres adds latency. A server on another continent can turn a fast connection into a sluggish one. Use Optimal location, or pick the nearest server with the lowest ping in the list. Only choose distant servers when you need that specific region.',
        image: 'servers',
        imageCaption: 'Ping next to each location helps you choose a close, fast server.',
      },
      {
        title: 'Try a different protocol',
        body:
          'On stable networks WireGuard is usually fastest. If the network throttles VPN traffic, WireGuard may crawl while AmneziaWG, Hysteria2 or VLESS Reality perform better. Smart Connect does this automatically; to compare manually, switch protocol in Settings and test again on the same server.',
      },
      {
        title: 'Busy times and busy networks',
        body:
          'Evening hours in hotels, trains and airports mean shared bandwidth. Weak cellular signal also limits speed regardless of VPN. If a test shows high packet loss, the radio link is the issue — move closer to the router or a window, or switch between Wi‑Fi and LTE.',
      },
      {
        title: 'Calls and games: watch jitter',
        body:
          'For video calls and online games, latency and jitter matter more than download speed. A 200 Mbps connection with high jitter will still stutter. Choose the closest server and prefer WireGuard on stable networks.',
      },
      {
        title: 'When turning the VPN off is the answer',
        body:
          'On a weak LTE signal or a trusted home network, sometimes the fastest option is no VPN. That is physics: encryption and the detour through a server always cost something. Auto-connect Wi‑Fi Only gives you protection on hotspots without affecting mobile data.',
      },
    ],
    steps: {
      title: 'Speed troubleshooting in order',
      items: [
        'Run a speed test without the VPN for a baseline.',
        'Connect and run FollowNet Speed Test on the same network.',
        'Switch to Optimal location or the nearest low-ping server.',
        'Compare WireGuard with Smart Connect on the same server.',
        'If loss is high, improve the signal or switch between Wi‑Fi and LTE.',
        'Test again at a quieter time if the network is congested.',
      ],
    },
    table: {
      title: 'What the numbers tell you',
      head: ['Result', 'Meaning', 'Action'],
      rows: [
        ['Baseline already slow', 'Network is the bottleneck', 'Change network or wait'],
        ['High latency only with VPN', 'Server too far away', 'Pick a closer server'],
        ['Download drops sharply with VPN', 'Protocol throttled', 'Try Smart or another protocol'],
        ['High jitter or loss', 'Unstable radio link', 'Improve signal, switch Wi‑Fi/LTE'],
      ],
    },
    bullets: [
      'Always compare against a baseline without the VPN',
      'Server distance is the biggest factor',
      'Throttled networks favour AmneziaWG, Hysteria2 or VLESS Reality',
      'Jitter matters more than Mbps for calls and games',
      'Some overhead is normal and unavoidable',
    ],
    cta: CTA,
    faq: [
      { q: 'How much slower should a VPN be?', a: 'With a nearby server, often only a little. Distant servers and congested networks increase the difference.' },
      { q: 'Is Premium faster than Free?', a: 'Encryption is the same. Premium gives access to more locations, which can mean a closer or less busy server.' },
      { q: 'Does Speed Test use my traffic?', a: 'Yes, it downloads and uploads data. On Free, avoid running it repeatedly.' },
      { q: 'Why is the VPN fast at home but slow in the café?', a: 'The café network is slower or throttles VPN traffic. Try Smart Connect and a nearby server.' },
    ],
  },

  'captive-portal-vpn-iphone': {
    h1: 'Captive portals and VPN on iPhone: hotel, airport and train Wi‑Fi',
    lead:
      'A captive portal is the login page some Wi‑Fi networks show before letting you online. It is the most common reason a VPN “does not work” on public Wi‑Fi. Here is why, and the simple order of steps that avoids the problem.',
    sections: [
      {
        title: 'What a captive portal is',
        body:
          'Hotels, airports, trains, cafés and conference venues often intercept your first web request and show a page: enter a room number, accept terms, watch an advert or type an email. Until you complete it, the network blocks normal internet access. iOS usually detects this and opens a small login sheet automatically.',
      },
      {
        title: 'Why it conflicts with a VPN',
        body:
          'A VPN wants to send everything through an encrypted tunnel to its server. But before you complete the portal, the network blocks that connection. The result looks like a VPN that will not connect, or connects but loads nothing. Nothing is broken — the network simply has not let you in yet.',
      },
      {
        title: 'The right order',
        body:
          'Join the network with the VPN off, complete the portal in the iOS sheet or in Safari, confirm a regular website loads, and then connect FollowNet. If you use Auto-connect on Wi‑Fi, it will start the VPN once the network is usable.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect starts the VPN on Wi‑Fi once the network is usable.',
      },
      {
        title: 'When the portal does not appear',
        body:
          'Sometimes iOS does not open the login sheet. Open Safari and go to a plain http address (for example neverssl.com) — the network will redirect you to the portal. If you already had the VPN running, disconnect it first.',
      },
      {
        title: 'Portals that log you out',
        body:
          'Many networks require you to sign in again after a few hours or every day. If the VPN suddenly stops passing traffic in a hotel, check whether the portal is back. Sign in again and reconnect. This is the network’s policy, not a VPN outage.',
      },
      {
        title: 'Saving time on networks you revisit',
        body:
          'For a hotel or train operator you use often, save a custom Network Profile with the protocol, DNS and server that work there. After the portal, apply it with one tap.',
      },
    ],
    steps: {
      title: 'Captive portal routine',
      items: [
        'Make sure FollowNet is disconnected.',
        'Join the Wi‑Fi network.',
        'Complete the login page (iOS sheet or Safari).',
        'Open any normal website to confirm access.',
        'Connect FollowNet or let Auto-connect do it.',
        'If traffic stops later, check whether the portal needs a new login.',
      ],
    },
    bullets: [
      'Portals must be completed before the VPN can connect',
      'Connect the VPN only after a normal site loads',
      'Use neverssl.com to trigger a hidden portal',
      'Some networks require logging in again every day',
      'Save a profile for networks you use often',
    ],
    cta: CTA,
    faq: [
      { q: 'Why does the login page not show up?', a: 'The VPN or a cached connection may be blocking it. Disconnect the VPN and open a plain http site in Safari.' },
      { q: 'Is the portal page itself safe?', a: 'It travels before the VPN is up, so avoid entering anything sensitive besides what the network asks for.' },
      { q: 'Can FollowNet connect automatically after the portal?', a: 'Yes, with Auto-connect on Wi‑Fi Only or Always it starts once the network allows traffic.' },
      { q: 'The VPN worked yesterday in this hotel, why not today?', a: 'The portal probably expired. Sign in again, then reconnect.' },
    ],
  },

  'vless-reality-ios': {
    h1: 'VLESS Reality on iPhone: what it is and when FollowNet uses it',
    lead:
      'VLESS Reality is a newer VPN transport designed to look like ordinary encrypted web traffic. FollowNet includes it alongside WireGuard, IKEv2, AmneziaWG and Hysteria2. This guide explains what it does differently, when it helps and why it is not always the fastest choice.',
    sections: [
      {
        title: 'What VLESS Reality is',
        body:
          'VLESS is a lightweight transport protocol; Reality is a technique that makes the connection resemble a normal TLS (HTTPS) session to a real website. For a network that inspects traffic patterns, the connection looks much like ordinary browsing rather than a typical VPN tunnel.',
      },
      {
        title: 'Why it exists',
        body:
          'Some networks recognise and slow down classic VPN protocols such as WireGuard or IKEv2 — sometimes even modified ones. In those conditions a tunnel may show “Connected” yet pass little or no traffic. A transport that blends in with regular web traffic gives you another path when the usual ones stall.',
      },
      {
        title: 'How FollowNet uses it',
        body:
          'With Protocol on Smart, FollowNet uses network context and fallbacks to decide when VLESS Reality is worth trying. You can also select it manually in Settings → VPN Protocol, or apply the Restricted profile, which keeps Smart Connect’s full fallback ladder. FollowNet verifies that real traffic passes before treating a session as healthy.',
        image: 'protocol',
        imageCaption: 'Settings → VPN Protocol: Smart can use VLESS Reality when needed.',
      },
      {
        title: 'When not to use it',
        body:
          'On a calm home network VLESS Reality is rarely the fastest option — WireGuard usually wins on raw speed and latency. Use VLESS Reality when other protocols fail or perform poorly, not as a default everywhere. Its availability also depends on the servers that support it for your plan.',
      },
      {
        title: 'Check it actually helps',
        body:
          'After switching, load a few real pages and run Speed Test rather than trusting the status colour alone. Compare with Smart and WireGuard on the same server. If VLESS Reality is clearly better on a particular network, save it in a custom Network Profile for that place.',
        image: 'speedtest',
        imageCaption: 'Confirm with Speed Test that traffic really passes.',
      },
    ],
    table: {
      title: 'Where VLESS Reality fits',
      head: ['Protocol', 'Strength', 'Best used'],
      rows: [
        ['WireGuard', 'Speed, low latency', 'Stable home and office networks'],
        ['IKEv2', 'Smooth reconnects', 'Switching Wi‑Fi and LTE'],
        ['AmneziaWG', 'WireGuard with altered patterns', 'Networks that slow WireGuard'],
        ['Hysteria2', 'Copes with packet loss', 'Lossy or congested links'],
        ['VLESS Reality', 'Resembles ordinary HTTPS', 'When other protocols stall'],
      ],
    },
    steps: {
      title: 'Using VLESS Reality',
      items: [
        'Keep Protocol on Smart and let FollowNet decide, or',
        'Apply the Restricted network profile for difficult networks, or',
        'Select VLESS Reality manually in Settings → VPN Protocol.',
        'Load real pages and run Speed Test to confirm it helps.',
        'Save a custom profile for networks where it works best.',
      ],
    },
    bullets: [
      'Designed to resemble ordinary encrypted web traffic',
      'Useful when classic protocols are slowed or stalled',
      'Smart Connect and the Restricted profile can use it automatically',
      'Not the fastest on calm networks — WireGuard usually is',
      'Always confirm with real page loads and Speed Test',
    ],
    cta: CTA,
    faq: [
      { q: 'Is VLESS Reality more secure than WireGuard?', a: 'Both encrypt your traffic. VLESS Reality differs in how the connection looks on the network, not in being “more secure”.' },
      { q: 'Should I use it all the time?', a: 'No. Use Smart, and let VLESS Reality step in when other protocols struggle.' },
      { q: 'Is VLESS Reality available on Free?', a: 'Availability depends on the servers and your plan, as shown in the app.' },
      { q: 'Does it guarantee access everywhere?', a: 'No protocol can. It improves the odds on difficult networks and must be used in line with local laws.' },
    ],
  },

  'vpn-free-weekly-limit': {
    h1: 'FollowNet Free weekly traffic: how the limit works',
    lead:
      'FollowNet Free is a full VPN with one honest limit: a weekly traffic allowance shown in the app. Here is what counts toward it, when it resets, how to make it last and what happens when you reach it.',
    sections: [
      {
        title: 'Weekly, not daily',
        body:
          'Free traffic is counted per week, which suits real life better than a daily cap: a heavy travel day can use more, a quiet day less. The current allowance and how much you have used are shown in the app. Exact figures can change with plan settings, so the in-app meter is always the source of truth.',
        image: 'stats',
        imageCaption: 'Statistics: data used this week and the weekly cap.',
      },
      {
        title: 'What counts',
        body:
          'All traffic that goes through the VPN tunnel counts — browsing, video, music, app updates, cloud backups and the built-in Speed Test. Traffic while the VPN is off does not count. Smart Connect’s connection checks are tiny but real.',
      },
      {
        title: 'Making it last',
        body:
          'Video is the biggest consumer, so download films and series over a trusted network before travelling. Use Auto-connect Wi‑Fi Only so the VPN runs on hotspots, where it matters most, but not on mobile data at home. Pause iCloud Photos uploads and large app updates while on the VPN, and run Speed Test only when you need it.',
        image: 'autoconnect',
        imageCaption: 'Wi‑Fi Only Auto-connect focuses Free traffic on public hotspots.',
      },
      {
        title: 'What is included on Free',
        body:
          'Free is not a stripped-down demo. You get the same protocols, Smart Connect, DNS presets, Network Profiles, Auto-connect, widgets and Speed Test as Premium, plus the Free set of locations. The weekly meter is the main difference.',
      },
      {
        title: 'When you reach the limit',
        body:
          'New connections pause until the weekly reset, and widgets show that the quota is used instead of a misleading “Connected”. You can wait for the reset or upgrade to Premium for unlimited traffic, more locations and up to five devices.',
      },
    ],
    table: {
      title: 'What uses the most traffic',
      head: ['Activity', 'Traffic use', 'Tip'],
      rows: [
        ['HD video streaming', 'Very high', 'Download in advance'],
        ['Video calls', 'High', 'Prefer audio-only when possible'],
        ['App updates and backups', 'High, in bursts', 'Run them on trusted Wi‑Fi without VPN'],
        ['Music streaming', 'Moderate', 'Download playlists'],
        ['Browsing, email, messaging', 'Low', 'Ideal for Free'],
      ],
    },
    steps: {
      title: 'Keep track of your allowance',
      items: [
        'Open the Statistics screen to see used and remaining traffic.',
        'Set Auto-connect to Wi‑Fi Only.',
        'Download videos and large files before you travel.',
        'Avoid repeated Speed Tests.',
        'Upgrade to Premium if you regularly hit the limit.',
      ],
    },
    bullets: [
      'A weekly allowance, shown in the app',
      'All tunnelled traffic counts, including Speed Test',
      'Same features as Premium apart from the meter and locations',
      'Video uses the most; browsing and messaging very little',
      'Premium removes the limit and adds locations and devices',
    ],
    cta: CTA,
    faq: [
      { q: 'How much traffic does Free include?', a: 'The current weekly allowance is shown in the app. It can change with plan settings, so check the Statistics screen.' },
      { q: 'When does the allowance reset?', a: 'Weekly. The app shows your current usage for the week.' },
      { q: 'Does traffic without the VPN count?', a: 'No. Only traffic through the FollowNet tunnel counts.' },
      { q: 'Can I add more traffic without subscribing?', a: 'Premium is the way to remove the limit; it is available monthly or annually.' },
    ],
  },

  'vpn-premium-unlimited': {
    h1: 'FollowNet Premium: unlimited traffic, more locations, five devices',
    lead:
      'Premium is for people who use a VPN every day. It removes the weekly Free limit, unlocks Premium locations, covers up to five devices and removes ads. Here is exactly what changes, what stays the same and how billing works.',
    sections: [
      {
        title: 'What Premium adds',
        body:
          'Unlimited traffic with no weekly cap, access to all Premium server locations, one subscription for up to five devices — iPhone, iPad and the Chrome extension — and no ads. Everything else you already know from Free stays exactly the same.',
        image: 'premium',
        imageCaption: 'Premium: unlimited traffic, all Premium servers, Smart Connect and up to five devices.',
      },
      {
        title: 'What does not change',
        body:
          'Encryption, protocols and Smart Connect are identical on Free and Premium. Premium is about capacity and choice, not “stronger security”. If someone tells you a paid plan uses “double military encryption”, that is marketing.',
      },
      {
        title: 'Plans and billing',
        body:
          'Premium is sold through the App Store as a monthly or an annual subscription; the annual plan works out cheaper per month and includes a short free trial shown on Apple’s payment sheet. Apple handles the payment, and you can manage or cancel the subscription at any time in your Apple ID settings.',
      },
      {
        title: 'Using Premium on several devices',
        body:
          'Sign in with the same email on your iPad and in the Chrome extension, or link a device by scanning a QR code from Settings → Other devices. Up to five devices share one subscription. On a new iPhone, use Restore Purchases to reactivate Premium.',
        image: 'settings',
        imageCaption: 'Settings → Other devices: link another phone or Chrome with a QR code.',
      },
      {
        title: 'Who should upgrade',
        body:
          'Upgrade if you regularly hit the weekly limit, stream on the go, work remotely over public Wi‑Fi, need a specific Premium location, or want one plan for the whole family’s devices. If Free covers your occasional café sessions, there is no need to pay.',
      },
      {
        title: 'What Premium cannot promise',
        body:
          'No VPN can guarantee access to every streaming catalogue or override local laws. Premium gives you more capacity and locations; how specific services behave remains up to them.',
      },
    ],
    table: {
      title: 'Free vs Premium',
      head: ['', 'Free', 'Premium'],
      rows: [
        ['Traffic', 'Weekly allowance', 'Unlimited'],
        ['Locations', 'Free locations', 'Free + Premium locations'],
        ['Devices', 'With Free allowance', 'Up to 5 on one subscription'],
        ['Protocols, Smart Connect, DNS', 'Included', 'Included'],
        ['Ads', 'May appear in some regions', 'None'],
        ['Billing', '—', 'Monthly or annual via App Store'],
      ],
    },
    steps: {
      title: 'Upgrading and moving devices',
      items: [
        'In the FollowNet iOS app, open the Premium screen.',
        'Choose monthly or annual and confirm with Apple Pay / Apple ID.',
        'Sign in to iPad or Chrome with the same email, or scan the QR code.',
        'On a new iPhone, tap Restore Purchases.',
        'Manage or cancel any time in your Apple ID subscriptions.',
      ],
    },
    bullets: [
      'Unlimited traffic and all Premium locations',
      'Up to five devices on one subscription',
      'No ads',
      'Same encryption and protocols as Free',
      'Billed and cancellable through the App Store',
    ],
    cta: CTA,
    faq: [
      { q: 'Can I try Premium before paying?', a: 'The annual plan includes a short free trial, shown on Apple’s payment sheet before you confirm.' },
      { q: 'How do I cancel?', a: 'In iOS Settings → your name → Subscriptions. You keep Premium until the end of the paid period.' },
      { q: 'Does Premium work in the Chrome extension?', a: 'Yes, sign in with the same account. Chrome counts as one of the five devices.' },
      { q: 'Will Premium make my VPN faster?', a: 'Encryption is the same, but more locations can mean a closer or less busy server.' },
    ],
  },

  'vpn-battery-iphone': {
    h1: 'VPN and iPhone battery — what really drains power and how to save it',
    lead:
      'A VPN does cost some battery, but usually far less than people think. The real drain comes from the radio, weak signal and networks that keep breaking the tunnel. This guide shows how to measure the impact on your own iPhone and set up FollowNet so protection costs as little power as possible.',
    sections: [
      {
        title: 'Where the energy actually goes',
        body:
          'Encryption on modern iPhone chips is cheap. What costs power is keeping the Wi‑Fi or cellular radio active, re-establishing the tunnel after drops and retrying on lossy networks. A stable WireGuard session on good home Wi‑Fi barely shows up in battery stats; the same phone on a weak LTE signal on a train will drain faster with or without a VPN.',
      },
      {
        title: 'Check Battery settings before blaming the VPN',
        body:
          'Open Settings → Battery and look at the last 24 hours and 10 days. iOS often lists VPN usage under the system or the app that triggered it. Compare a day with the VPN on and a similar day without it, on the same routes. One unusual day with poor signal says more about the network than about the tunnel.',
      },
      {
        title: 'Auto-connect: protect hotspots, not every minute',
        body:
          'If you mainly need protection in cafés, hotels and airports, set Auto-connect to Wi‑Fi Only. The VPN then switches on for untrusted hotspots and stays off on mobile data, where the radio is already the biggest consumer. Keep always-on mode for situations where you really need the tunnel everywhere.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect in FollowNet: choose Wi‑Fi Only or always-on.',
      },
      {
        title: 'Pick the protocol that fits the network',
        body:
          'On calm networks WireGuard is the lightest choice: short handshakes, small overhead and quick recovery after sleep. On networks that interfere with VPN traffic, a tunnel that keeps reconnecting wastes far more energy than a slightly heavier protocol that stays up. Smart Connect picks a working option for the current network so the phone does not burn power on endless retries.',
        image: 'protocol',
        imageCaption: 'Protocol settings: Smart, WireGuard, IKEv2, AmneziaWG and others.',
      },
      {
        title: 'Distance and signal matter more than encryption',
        body:
          'A far-away server means longer sessions for the same download, and the radio stays awake longer. Choose Optimal location or a nearby server with low ping. On a weak cellular signal every packet costs more energy; if you are on a trusted network with poor reception, switching the VPN off is a reasonable trade-off.',
      },
      {
        title: 'Low Power Mode and background rules',
        body:
          'Low Power Mode limits background activity, but iOS keeps an active VPN tunnel running. If you need to stretch the last 10–20 %, disconnect on trusted networks and reconnect when you join public Wi‑Fi. FollowNet does not keep extra background tasks alive to pad statistics.',
      },
    ],
    steps: {
      title: 'Battery-friendly setup in five minutes',
      items: [
        'Check Settings → Battery to see your real baseline.',
        'Set Auto-connect to Wi‑Fi Only if you mainly need hotspot protection.',
        'Leave Protocol on Smart, or lock WireGuard on trusted home Wi‑Fi.',
        'Use Optimal location or the nearest low-ping server.',
        'On weak signal and trusted networks, disconnect instead of fighting the radio.',
      ],
    },
    table: {
      title: 'Typical scenarios and their battery cost',
      head: ['Scenario', 'Battery impact', 'What to do'],
      rows: [
        ['Home Wi‑Fi, WireGuard, nearby server', 'Minimal', 'Keep as is'],
        ['Café Wi‑Fi with Auto-connect Wi‑Fi Only', 'Low', 'Recommended default'],
        ['Always-on over weak LTE', 'Noticeable', 'Use Wi‑Fi Only or disconnect on trusted networks'],
        ['Network that keeps dropping the tunnel', 'High', 'Use Smart Connect or another protocol'],
      ],
    },
    bullets: [
      'Encryption is cheap; the radio and weak signal are expensive',
      'Wi‑Fi Only Auto-connect covers hotspots without draining mobile data',
      'WireGuard is the lightest protocol on stable networks',
      'Reconnect loops cost more than any protocol choice',
      'Compare battery stats over several similar days',
    ],
    cta: CTA,
    faq: [
      { q: 'Does a VPN drain the iPhone battery?', a: 'A little. On stable Wi‑Fi with a nearby server the difference is usually small; weak signal and constant reconnects increase it.' },
      { q: 'Which protocol uses the least battery?', a: 'On stable networks WireGuard. On networks that interfere with VPNs, the most efficient option is the one that stays connected, which is what Smart Connect looks for.' },
      { q: 'Should I keep the VPN on all the time?', a: 'Only if you need it everywhere. For café and hotel protection, Auto-connect Wi‑Fi Only is a good balance.' },
      { q: 'Does the VPN work in Low Power Mode?', a: 'Yes. iOS keeps the tunnel running; Low Power Mode only limits other background activity.' },
    ],
  },

  'vpn-iphone-shortcuts': {
    h1: 'VPN in Apple Shortcuts — connect FollowNet with one tap, Siri or automation',
    lead:
      'FollowNet works with the Shortcuts app: you can connect, disconnect or apply a Network Profile without opening the app. This guide shows practical shortcuts for work, travel and evenings, and how they fit together with Auto-connect.',
    sections: [
      {
        title: 'What FollowNet can do in Shortcuts',
        body:
          'The app adds three actions: Connect, Disconnect and Apply Profile. Apply Profile switches to one of the presets — Smart, Public Wi‑Fi, Travel, Restricted — or to a profile you created yourself. Actions can be run from the Shortcuts app, a Home Screen icon, Siri, the Action button on newer iPhones or a personal automation.',
      },
      {
        title: 'Shortcuts vs Auto-connect',
        body:
          'Auto-connect follows network rules: for example, turn on for untrusted Wi‑Fi. Shortcuts are deliberate actions or automations tied to time, place or a Focus mode. They complement each other: Auto-connect covers hotspots on its own, and a shortcut handles the cases rules cannot guess, like starting work or arriving at an airport.',
        image: 'autoconnect',
        imageCaption: 'Auto-connect handles network rules; Shortcuts handle everything else.',
      },
      {
        title: 'Recipe: Work Focus',
        body:
          'Create a personal automation: when the Work Focus turns on, run Apply Profile → your work profile, then Connect. When the Focus turns off, run Disconnect. This way the tunnel follows your schedule without a single tap.',
      },
      {
        title: 'Recipe: Arriving at the airport or hotel',
        body:
          'Use a location automation for a terminal or hotel address: Apply Profile → Travel, then Connect. The Travel profile is tuned for unstable public networks and captive portals, so you do not have to remember settings while carrying luggage.',
      },
      {
        title: 'Recipe: Action button and Siri',
        body:
          'Put a "Connect FollowNet" shortcut on the Action button or ask Siri to run it by name. That is the fastest way to switch the VPN on before opening a sensitive app on public Wi‑Fi.',
      },
      {
        title: 'Permissions and limits',
        body:
          'The first time a shortcut runs, iOS may ask for permission — approve it once. Shortcuts cannot bypass a VPN configuration you removed or denied in Settings. On Free, if the weekly traffic is used up, Connect will not start the tunnel until the week resets or you upgrade.',
      },
    ],
    steps: {
      title: 'Create your first VPN shortcut',
      items: [
        'Open the Shortcuts app and tap +.',
        'Search for FollowNet and add Apply Profile, then Connect.',
        'Name the shortcut, for example "Safe Wi‑Fi".',
        'Run it once and approve the permission prompt.',
        'Optionally add it to the Home Screen, the Action button or an automation.',
      ],
    },
    table: {
      title: 'Ready-made ideas',
      head: ['Trigger', 'Actions', 'Why'],
      rows: [
        ['Work Focus on', 'Apply Profile → Connect', 'Tunnel follows your schedule'],
        ['Arrive at airport', 'Apply Travel → Connect', 'Ready for public Wi‑Fi'],
        ['Action button', 'Connect', 'One press before a sensitive app'],
        ['Bedtime Focus', 'Disconnect', 'No tunnel when it is not needed'],
      ],
    },
    bullets: [
      'Three actions: Connect, Disconnect and Apply Profile',
      'Works with Siri, the Action button and automations',
      'Complements Auto-connect rather than replacing it',
      'Profiles include Smart, Public Wi‑Fi, Travel, Restricted and your own',
      'Free weekly traffic limits still apply',
    ],
    cta: CTA,
    faq: [
      { q: 'Can I turn the VPN on with Siri?', a: 'Yes. Create a shortcut with the FollowNet Connect action and run it by its name through Siri.' },
      { q: 'Do I need to open the app for the shortcut to work?', a: 'No. Actions run in the background; the app just needs to be installed and the VPN configuration allowed.' },
      { q: 'Can a shortcut choose a server?', a: 'Shortcuts apply profiles and connect. Pick your server or Optimal location in the app; the shortcut uses it.' },
      { q: 'Will automations run without confirmation?', a: 'For most triggers iOS lets you disable "Ask Before Running". Some location triggers may still show a notification.' },
    ],
  },

  'vpn-for-students': {
    h1: 'VPN for students on iPhone — campus Wi‑Fi, dorms and a budget-friendly plan',
    lead:
      'Students spend most of the day on shared networks: campus Wi‑Fi, dorms, libraries and cafés. A VPN encrypts that traffic on the way to the server. This guide covers when it is worth using, how to start with Free and how to stay within your school’s rules.',
    sections: [
      {
        title: 'Why shared networks are the main risk',
        body:
          'Campus and dorm networks connect hundreds of devices you do not know. Most traffic is already HTTPS, but a VPN adds another layer: the local network sees only an encrypted connection to the VPN server, not which services you use. This matters most on open library and café hotspots without a password.',
      },
      {
        title: 'Start with Free',
        body:
          'FollowNet Free includes a weekly traffic allowance — enough for messengers, email, banking and occasional browsing on public Wi‑Fi. The meter in the app shows how much is left and when the week resets. For lectures, large downloads and video, use trusted networks or consider Premium.',
        image: 'stats',
        imageCaption: 'The app shows your weekly traffic and when it resets.',
      },
      {
        title: 'When campus Wi‑Fi interferes with VPNs',
        body:
          'Some institutional networks filter VPN protocols. Leave Protocol on Smart: Smart Connect tries different protocols and keeps the one that actually passes traffic. If the network still blocks the tunnel, respect that — it is the network owner’s policy, and mobile data remains an option.',
        image: 'protocol',
        imageCaption: 'Smart Connect picks a protocol that works on the current network.',
      },
      {
        title: 'Share Premium wisely',
        body:
          'One Premium account works on up to five devices, including iPhone, iPad and the Chrome extension. Roommates sometimes split a plan, but devices on one account share it — keep it to people you trust and remove devices you no longer use.',
        image: 'premium',
        imageCaption: 'Premium: more locations and up to five devices on one account.',
      },
      {
        title: 'Rules still apply',
        body:
          'A VPN does not change your school’s acceptable-use policy. Do not use it to reach systems you are not allowed to access, and never during exams where it is prohibited. A VPN protects your connection; it is not a tool for getting around academic rules.',
      },
      {
        title: 'Before travelling home or on exchange',
        body:
          'Install and test FollowNet before you leave. Abroad, hotel and hostel Wi‑Fi are typical places where the Travel profile and Auto-connect Wi‑Fi Only help. Check that you know how to switch protocols if one network behaves strangely.',
      },
    ],
    steps: {
      title: 'Student setup',
      items: [
        'Install FollowNet and sign in with your email code.',
        'Turn on Auto-connect Wi‑Fi Only for campus and café hotspots.',
        'Leave Protocol on Smart.',
        'Watch the weekly meter if you are on Free.',
        'Read your school’s network policy once.',
      ],
    },
    table: {
      title: 'Where a VPN helps on campus',
      head: ['Place', 'Risk', 'Recommendation'],
      rows: [
        ['Open library or café Wi‑Fi', 'High', 'Always connect'],
        ['Dorm network', 'Medium', 'Auto-connect Wi‑Fi Only'],
        ['Campus Wi‑Fi with login', 'Medium', 'Connect after signing in'],
        ['Mobile data', 'Low', 'Optional'],
      ],
    },
    bullets: [
      'Shared networks are the main reason to use a VPN on campus',
      'Free weekly traffic covers everyday messaging and browsing',
      'Smart Connect handles networks that interfere with VPNs',
      'Premium covers up to five devices on one account',
      'School network rules still apply',
    ],
    cta: CTA,
    faq: [
      { q: 'Is Free enough for a student?', a: 'For messengers, email and browsing on public Wi‑Fi — usually yes. Video and big downloads use the weekly allowance quickly.' },
      { q: 'Is it legal to use a VPN on campus?', a: 'Using a VPN is generally legal, but the network owner sets rules for its network. Follow your school’s policy.' },
      { q: 'Can I share Premium with roommates?', a: 'One account works on up to five devices. Share only with people you trust, since they use the same account.' },
      { q: 'Why does the VPN not connect on campus Wi‑Fi?', a: 'Some networks filter VPN protocols. Try Smart Connect; if it is still blocked, that is the network policy.' },
    ],
  },

  'vpn-for-banking-apps': {
    h1: 'VPN for banking apps on iPhone — safer public Wi‑Fi, not a replacement for bank security',
    lead:
      'Opening a bank app on café or hotel Wi‑Fi is exactly the situation where a VPN helps: it encrypts the path between your iPhone and the VPN server. But it does not replace Face ID, two-factor codes or the bank’s own fraud checks. Here is how to use them together without triggering extra security checks.',
    sections: [
      {
        title: 'What a VPN adds for banking',
        body:
          'Bank apps already use HTTPS and certificate checks. A VPN adds protection at the network level: on public Wi‑Fi the hotspot owner and other users see only an encrypted tunnel, not which bank or service you contact. It also reduces the risk from fake hotspots that imitate a café network name.',
      },
      {
        title: 'What a VPN cannot do',
        body:
          'A VPN does not protect against phishing links, fake calls from "the bank" or someone who learned your one-time code. Never share codes and never install apps on request from a caller. Your bank’s security features and your own caution remain the main defence.',
      },
      {
        title: 'Why a bank may ask for extra verification',
        body:
          'Banks watch for unusual sign-ins. A login from an unfamiliar country or data centre may trigger an SMS code or a temporary block. Choose a server in your own country or the nearest location — it looks like normal usage and keeps latency low.',
        image: 'servers',
        imageCaption: 'Choose a nearby server so bank logins look familiar.',
      },
      {
        title: 'If the bank app refuses to work with the VPN',
        body:
          'Some banks restrict VPN connections in their apps. In that case follow the bank’s policy: disconnect FollowNet, switch to mobile data instead of public Wi‑Fi and complete the operation. We do not help bypass bank security checks.',
      },
      {
        title: 'Safe routine on public Wi‑Fi',
        body:
          'Turn on Auto-connect Wi‑Fi Only so the tunnel is already up when you join a hotspot. Wait for the connected status, then open the bank app and unlock it with Face ID. Avoid confirming large payments on unknown networks when mobile data is available.',
        image: 'connect',
        imageCaption: 'Wait for Connected before opening the bank app.',
      },
    ],
    steps: {
      title: 'Banking on public Wi‑Fi step by step',
      items: [
        'Enable Auto-connect Wi‑Fi Only in FollowNet.',
        'Select Optimal location or a server in your country.',
        'Join the Wi‑Fi and wait for Connected.',
        'Open the bank app and unlock with Face ID.',
        'If the bank blocks the VPN, disconnect and use mobile data.',
      ],
    },
    table: {
      title: 'Who protects what',
      head: ['Threat', 'VPN', 'Bank / you'],
      rows: [
        ['Snooping on public Wi‑Fi', 'Encrypts the tunnel', '—'],
        ['Fake hotspot', 'Reduces risk', 'Check the network name'],
        ['Phishing link or call', 'No', 'Never share codes'],
        ['Stolen password', 'No', 'Face ID, 2FA, bank alerts'],
      ],
    },
    bullets: [
      'A VPN protects the network path on public Wi‑Fi',
      'Choose a server in your country to avoid extra checks',
      'Face ID and two-factor codes remain essential',
      'Follow the bank’s policy if it restricts VPNs',
      'Prefer mobile data for large payments on unknown networks',
    ],
    cta: CTA,
    faq: [
      { q: 'Is it safe to use a bank app with a VPN?', a: 'Yes, with a reputable VPN it adds protection on public networks. Choose a server in your country to avoid extra checks.' },
      { q: 'Why did my bank block the login?', a: 'An unfamiliar location can look suspicious. Use a nearby server or disconnect and log in over mobile data.' },
      { q: 'Does a VPN protect against phishing?', a: 'No. Phishing tricks you, not the network. Never share one-time codes.' },
      { q: 'Do I need a VPN for banking at home?', a: 'On your own secured Wi‑Fi it is optional. It matters most on public and shared networks.' },
    ],
  },

  'vpn-for-mac': {
    "h1": "VPN for Mac — FollowNet protects every app on your MacBook",
    "lead": "FollowNet is a system-wide VPN for Mac: Safari, Chrome, Mail, Slack, Telegram and every other app go through the encrypted tunnel. It is the same App Store app as on iPhone and iPad, with a menu bar icon, kill switch and a free plan to start.",
    "sections": [
      {
        "title": "Why use a VPN on a Mac",
        "body": "A MacBook moves between networks far more than a desktop: cafés, coworking spaces, hotel rooms, airport lounges, conference Wi‑Fi. On each of them the network owner can see which sites and services you reach and can tamper with unencrypted traffic. A VPN encrypts everything between your Mac and the VPN server, so the hotspot only sees an encrypted connection to FollowNet. At home it also keeps your internet provider from building a picture of your browsing."
      },
      {
        "title": "The whole Mac, not just the browser",
        "body": "Browser extensions only proxy one browser. FollowNet for Mac uses Apple’s Network Extension framework — the same system VPN layer that macOS uses for corporate VPNs — so every app is covered: other browsers, mail clients, messengers, Zoom, Music, the App Store and command-line tools in Terminal. If you only ever want to protect Chrome, the FollowNet Chrome extension still exists; the Mac app is for when you want the whole machine covered."
      },
      {
        "title": "Made for macOS: menu bar, shortcuts, sidebar",
        "body": "After the first connection you rarely need the main window. A shield icon in the menu bar shows the state at a glance — filled when protected, crossed out when off. Its menu shows the server, protocol and connection time, connects and disconnects (⌘K / ⌘D), and switches servers: Optimal location, your favorites or any location. The main window uses a Mac sidebar with Home, Servers, Speed Test and Settings."
      },
      {
        "title": "Kill switch and Auto-connect on Mac",
        "body": "Turn on the kill switch in Settings and macOS will drop traffic instead of sending it outside the VPN while the tunnel starts, reconnects after sleep or switches networks. Local devices keep working — AirDrop, AirPlay and printers on your network stay reachable. Auto-connect can bring the VPN up on Wi‑Fi only or always, so you do not have to remember to click connect when you open the lid in a café."
      },
      {
        "title": "Protocols that work on difficult networks",
        "body": "FollowNet on Mac has the same protocol stack as on iPhone: WireGuard for speed, IKEv2 for stable reconnects, AmneziaWG, Hysteria2 and VLESS Reality for networks that block or throttle ordinary VPN traffic. Leave the protocol on Smart and the app picks one that actually passes traffic on the current network, falling back automatically if the first try fails."
      },
      {
        "title": "One account and one subscription across devices",
        "body": "Sign in on the Mac with the same email as on your iPhone — there is no password to remember, the app sends a one-time code. Premium bought through the App Store works on the Mac with the same Apple ID and covers up to five devices. Free includes a weekly traffic allowance so you can try the Mac app on real networks before paying."
      }
    ],
    "bullets": [
      "System-wide VPN for every app on macOS 14 Sonoma or later",
      "Menu bar icon with status, connect/disconnect and server switching",
      "Kill switch, Auto-connect, DNS profiles and Speed Test",
      "WireGuard, IKEv2, AmneziaWG, Hysteria2, VLESS Reality + Smart Connect",
      "Same App Store app and account as on iPhone and iPad"
    ],
    "cta": "Download for Mac",
    "faq": [
      {
        "q": "Is there a FollowNet app for Mac?",
        "a": "Yes. FollowNet is a universal App Store app: the same listing installs on iPhone, iPad and Mac. On Mac it requires macOS 14 Sonoma or later."
      },
      {
        "q": "Does the Mac VPN protect all apps or only the browser?",
        "a": "All apps. The Mac app creates a system VPN tunnel through Apple’s Network Extension, so every browser and app goes through it. The separate Chrome extension protects only Chrome."
      },
      {
        "q": "Do I need to pay again for Mac if I have Premium on iPhone?",
        "a": "No. Premium bought in the App Store works on your Mac with the same Apple ID. If it does not appear right away, use Restore purchases."
      },
      {
        "q": "Does FollowNet for Mac have a kill switch?",
        "a": "Yes. Turn it on in Settings and macOS blocks traffic outside the VPN while the tunnel is starting or reconnecting. AirDrop, AirPlay and local printers keep working."
      }
    ]
  },
  'free-vpn-mac': {
    "h1": "Free VPN for Mac — what you get on FollowNet Free",
    "lead": "FollowNet has a free plan on Mac: a real system-wide VPN with WireGuard and Smart Connect, a weekly traffic allowance and no credit card. Here is what Free includes, where its limits are and when Premium makes sense.",
    "sections": [
      {
        "title": "What the free plan includes",
        "body": "Free is the same Mac app as Premium, not a demo. You get the system VPN tunnel for every app, the menu bar icon, Smart Connect and the full protocol list, kill switch, Auto-connect, DNS profiles and Speed Test. The difference is the amount of traffic per week and the set of locations: Free uses the servers marked Free in the app, Premium unlocks all of them."
      },
      {
        "title": "How the weekly allowance works",
        "body": "Free traffic is counted per week and resets automatically; the app shows how much is left. That is plenty for protecting email, messengers, banking and browsing on public Wi‑Fi. It is not meant for streaming video all day or downloading large files through the tunnel — when the allowance runs out, the VPN disconnects until the next reset or until you upgrade."
      },
      {
        "title": "Why many free Mac VPNs are a bad deal",
        "body": "Running VPN servers costs money, so a VPN that is free forever with no limits has to earn somewhere else — often by showing ads, selling data or bundling unrelated software. FollowNet is paid for by Premium subscribers; Free exists so you can test real speed and reliability on your own networks. Read the Privacy Policy to see exactly what the service processes."
      },
      {
        "title": "No account password, no credit card",
        "body": "Download FollowNet from the App Store, sign in with your email and the one-time code the app sends, and connect. You do not enter payment details to use Free. If you later buy Premium on iPhone, iPad or Mac, it applies to the same account and Apple ID across devices."
      },
      {
        "title": "When Premium is worth it",
        "body": "Upgrade when the weekly allowance is regularly not enough — for example if your Mac is on hotel or coworking Wi‑Fi every day, you work through the VPN for hours, or you need a location that is not in the Free list. Premium removes the traffic cap, opens all locations and covers up to five devices: Mac, iPhone, iPad and more."
      }
    ],
    "bullets": [
      "Free plan with weekly traffic — no credit card",
      "Full system VPN for every app, not a browser-only proxy",
      "Smart Connect, WireGuard and the rest of the protocol stack",
      "Kill switch, Auto-connect and menu bar icon included in Free"
    ],
    "cta": "Download for Mac",
    "faq": [
      {
        "q": "Is FollowNet really free on Mac?",
        "a": "Yes. Download it from the App Store and use the Free plan with a weekly traffic allowance. No payment details are needed."
      },
      {
        "q": "What happens when the free traffic runs out?",
        "a": "The VPN disconnects until the weekly allowance resets. You can keep using the Mac normally without the VPN, or upgrade to Premium for unlimited traffic."
      },
      {
        "q": "Does Free have ads?",
        "a": "Premium is ad-free; Free may show offers in the app. The VPN tunnel itself does not inject ads into websites."
      }
    ]
  },
  'how-to-setup-vpn-mac': {
    "h1": "How to set up a VPN on Mac — step by step with FollowNet",
    "lead": "Setting up a VPN on a Mac takes about two minutes: install the app from the App Store, allow the VPN configuration once and connect. This guide walks through each macOS prompt and the settings worth changing after the first connection.",
    "sections": [
      {
        "title": "Before you start",
        "body": "You need macOS 14 Sonoma or later and an Apple ID signed in to the App Store. If another VPN is already connected, disconnect it first — macOS runs one system VPN at a time. If you are on a hotel or airport network that shows a login page, complete that login in Safari before connecting."
      },
      {
        "title": "The macOS VPN permission, explained",
        "body": "The first time you connect, macOS shows “FollowNet would like to add VPN configurations”. This is Apple’s standard prompt for every App Store VPN: it lets the app create a profile in System Settings → VPN. Click Allow and confirm with Touch ID or your Mac password. You only do this once; after that the app turns the tunnel on and off by itself."
      },
      {
        "title": "Settings worth changing after the first connect",
        "body": "Open Settings in the sidebar. Turn on the kill switch if you do not want any traffic to leave outside the VPN while it reconnects. Set Auto-connect to Wi‑Fi only if your MacBook often joins public networks. Pick a DNS profile — Cloudflare, Google, Quad9 or AdGuard to block ads and trackers. Leave Protocol on Smart unless you have a reason to lock one."
      },
      {
        "title": "Check that the VPN really works",
        "body": "A green status is a good sign, but test it: run Speed Test in the app, then open any “what is my IP” site in a browser — it should show the VPN server’s country, not yours. If pages do not load, switch to another location in the menu bar or let Smart Connect try a different protocol."
      },
      {
        "title": "If it does not connect",
        "body": "Most problems come from the network, not the Mac. Finish any captive portal login, disconnect other VPN or proxy apps, and try another location. On networks that block VPNs, Smart Connect moves to AmneziaWG, Hysteria2 or VLESS Reality. To start over, remove the FollowNet profile in System Settings → VPN and connect again — the app will ask for permission once more."
      }
    ],
    "steps": {
      "title": "Set up FollowNet on Mac",
      "items": [
        "Open the App Store on your Mac, search for FollowNet VPN and click Get.",
        "Launch FollowNet and sign in with your email — enter the one-time code from the email.",
        "Click Connect. When macOS asks to add VPN configurations, click Allow and confirm with Touch ID or your password.",
        "Wait for the shield in the menu bar to fill in — your Mac is now protected.",
        "Optional: in Settings turn on the kill switch, choose Auto-connect and a DNS profile."
      ]
    },
    "bullets": [
      "About two minutes from download to first connection",
      "One-time macOS VPN permission, then one click",
      "Menu bar shield shows the state at a glance",
      "Works on macOS 14 Sonoma or later"
    ],
    "cta": "Download for Mac",
    "faq": [
      {
        "q": "Where are VPN settings on a Mac?",
        "a": "macOS lists VPN profiles in System Settings → VPN. FollowNet adds its profile there after you allow it, but you manage connection, protocol and kill switch inside the app."
      },
      {
        "q": "Why does macOS ask for my password when I install a VPN?",
        "a": "Adding a system VPN configuration changes network settings, so macOS asks you to confirm with Touch ID or your password. It is a one-time step."
      },
      {
        "q": "Can I use FollowNet and another VPN at the same time?",
        "a": "No. macOS runs one system VPN tunnel at a time. Disconnect the other VPN before connecting FollowNet."
      }
    ]
  },
  'wireguard-vpn-mac': {
    "h1": "WireGuard VPN for Mac — fast tunnel without config files",
    "lead": "WireGuard is the fastest mainstream VPN protocol, and FollowNet uses it on Mac without asking you to manage keys or config files. When WireGuard is blocked, the same app switches to AmneziaWG, Hysteria2 or VLESS Reality.",
    "sections": [
      {
        "title": "Why WireGuard on a Mac",
        "body": "WireGuard has a small, modern codebase and uses current cryptography. In practice that means fast handshakes, low overhead and good speed on both Wi‑Fi and wired connections. On a MacBook it also handles sleep and network changes well: open the lid on a new network and the tunnel is back in seconds."
      },
      {
        "title": "WireGuard without config files",
        "body": "With a plain WireGuard client you have to generate keys, download a .conf file per server and import it. FollowNet does that for you: pick a location in the app or menu bar and it sets up the WireGuard peer automatically. Switching servers is one click instead of another config import."
      },
      {
        "title": "When WireGuard is blocked: AmneziaWG and others",
        "body": "Some networks — corporate firewalls, hotel gateways and certain countries — recognise and block standard WireGuard traffic. AmneziaWG keeps WireGuard’s speed but changes how its packets look, so they are harder to filter. Hysteria2 runs over QUIC and copes well with lossy links; VLESS Reality disguises the connection as ordinary HTTPS. Smart Connect tries them in turn when WireGuard does not pass traffic."
      },
      {
        "title": "Choosing the protocol yourself",
        "body": "In Settings → VPN Protocol you can leave Smart (recommended) or lock WireGuard, IKEv2, AmneziaWG, Hysteria2 or VLESS Reality. Lock WireGuard if you are on a known good network and want the most predictable speed. Use Speed Test in the app to compare protocols on the same network instead of guessing."
      }
    ],
    "table": {
      "title": "Protocols in FollowNet for Mac",
      "head": [
        "Protocol",
        "Best for",
        "Trade-off"
      ],
      "rows": [
        [
          "WireGuard",
          "Speed on normal networks",
          "Can be blocked by strict firewalls"
        ],
        [
          "IKEv2",
          "Stable reconnects when switching networks",
          "Easier to detect and block"
        ],
        [
          "AmneziaWG",
          "Networks that filter WireGuard",
          "Slightly more overhead"
        ],
        [
          "Hysteria2",
          "Lossy or congested links (QUIC)",
          "UDP can be blocked on some Wi‑Fi"
        ],
        [
          "VLESS Reality",
          "Heavily filtered networks",
          "Not the fastest on calm networks"
        ]
      ]
    },
    "bullets": [
      "WireGuard set up automatically — no keys or .conf files",
      "AmneziaWG, Hysteria2 and VLESS Reality when WireGuard is blocked",
      "Smart Connect picks a protocol that actually passes traffic",
      "Available on Free and Premium"
    ],
    "cta": "Download for Mac",
    "faq": [
      {
        "q": "Does FollowNet use WireGuard on Mac?",
        "a": "Yes. WireGuard is one of the protocols in the Mac app. Smart mode uses it when it works on your network, or you can lock it in Settings → VPN Protocol."
      },
      {
        "q": "Do I need the official WireGuard app as well?",
        "a": "No. FollowNet includes its own WireGuard implementation and configures servers for you."
      },
      {
        "q": "What is the difference between WireGuard and AmneziaWG?",
        "a": "AmneziaWG is based on WireGuard but changes the look of its packets so networks that filter WireGuard are less likely to block it."
      }
    ]
  },
  'free-vpn': {
    h1: 'Free VPN: what you get and where the catch is',
    lead:
      'A free VPN encrypts your connection at no cost, but every free plan has a catch. FollowNet Free has core servers and a weekly data cap that resets on Monday.',
    sections: [
      {
        title: 'Is a free VPN really free?',
        body:
          'Running VPN servers costs money, so every free VPN pays for itself somehow. The safest model is freemium: a free plan with limits next to a paid plan without them. Others show ads, sell data about what you do, or route other people’s traffic through your device. Before you install one, find out which model it uses. FollowNet is freemium: a Free plan with a weekly cap and a Premium subscription without it.',
      },
      {
        title: 'What a free VPN protects, and what it doesn’t',
        body:
          'A good free VPN does the same core job as a paid one: it encrypts traffic between your device and the VPN server. The café or hotel Wi‑Fi and your internet provider see that you use a VPN, not which sites and apps you open, and websites see the server’s IP address instead of yours. It doesn’t stop phishing, malware or scam messages, and services you are signed in to, such as Google or Instagram, still know it’s you.',
        image: 'connect',
        imageCaption: 'One tap on Connect turns the VPN on.',
      },
      {
        title: 'How to spot a risky free VPN',
        body:
          'Walk away if you can’t tell who runs the app, if the privacy policy is missing or vague, or if it asks for contacts, photos or location to work. “Unlimited, free forever” with no paid plan and no ads should make you ask how it pays its bills. Install only from the App Store, Google Play or the Chrome Web Store, and remember that a browser extension protects that browser, not the whole device.',
      },
      {
        title: 'A free VPN on iPhone, Android, Mac and Chrome',
        body:
          'FollowNet has apps for iPhone and iPad, Mac and Android, plus a Chrome extension. One account works on all of them. You can sign in without a password, with a one-time code sent by email or with Apple or Google, or start in guest mode without an account. The phone and Mac apps protect every app on the device; the Chrome extension covers Chrome only.',
      },
      {
        title: 'What FollowNet Free includes and where it stops',
        body:
          'Free gives you the core servers and a weekly traffic cap that resets every Monday. When you use it up, free traffic comes back on Monday, or Premium removes the cap. Premium also opens all servers and works on up to five devices with one subscription. The servers are in France, Germany, Finland, the United Kingdom, Spain, Canada and the USA, and Optimal location picks the one with the lowest ping.',
        image: 'servers',
        imageCaption: 'Optimal location picks the server with the lowest ping.',
      },
      {
        title: 'When free is enough, and when to pay',
        body:
          'A free plan fits occasional use: public Wi‑Fi in a café, a hotel or an airport, a trip, or trying a VPN before you commit. If the VPN stays on all day, you download large files, or you want it on several devices, a capped plan will run out and a paid plan makes more sense. Start free, see how much traffic you really use, then decide.',
      },
    ],
    steps: {
      title: 'How to start a free VPN in two minutes',
      items: [
        'Install FollowNet from the App Store, Google Play or the Mac App Store.',
        'Open the app and continue as a guest, or sign in with an email code, Apple or Google.',
        'Allow the VPN configuration when your device asks. This happens only once.',
        'Tap Connect and leave Optimal location selected.',
        'Check that the VPN icon appears in the status bar, then browse as usual.',
      ],
    },
    table: {
      title: 'Types of free VPN compared',
      head: ['Type', 'What you get', 'The catch'],
      rows: [
        ['Free plan of a paid VPN (FollowNet Free)', 'Real apps and encryption, fewer servers', 'A data cap or other limits'],
        ['“Unlimited” free app with ads', 'No data cap', 'Ads, and often an unclear owner and data use'],
        ['Free browser extension', 'Quick to install', 'Protects one browser only'],
        ['Free trial of a paid VPN', 'All features for a few days', 'Often needs a card and renews into a paid plan'],
        ['Your own VPN server', 'Full control', 'Setup skills, and you pay for the server'],
      ],
    },
    bullets: [
      'Every free VPN pays for itself: a paid plan, ads or your data',
      'A free plan from a paid VPN is the safest model',
      'Install only from official app stores',
      'FollowNet Free: core servers, weekly cap that resets on Monday',
      'Premium: all servers, no cap, up to 5 devices',
    ],
    cta: CTA,
    faq: [
      { q: 'Is there a completely free VPN?', a: 'Yes, many apps cost nothing to use. Someone still pays for the servers, though: subscribers to a paid plan, advertisers, or buyers of user data. Check which one before you install.' },
      { q: 'Are free VPNs safe?', a: 'Some are, some aren’t. A free plan from a company that also sells a paid plan is usually the safest choice. Avoid apps with no clear owner, no privacy policy, or permissions they don’t need.' },
      { q: 'Is FollowNet free?', a: 'Yes. FollowNet Free gives you the core servers and a weekly traffic cap that resets every Monday. Premium removes the cap, opens all servers and covers up to five devices.' },
      { q: 'Do I need an account to use FollowNet Free?', a: 'No. You can start in guest mode. An account, with an email code or Apple or Google sign-in, lets you use the same plan on iPhone, iPad, Mac, Android and Chrome.' },
      { q: 'Does a free VPN slow down my internet?', a: 'Any VPN adds a detour through its server, so a nearby server matters. Optimal location in FollowNet picks the server with the lowest ping, and the in-app Speed Test shows download, upload and ping.' },
      { q: 'Does a free VPN make me anonymous?', a: 'No. It hides your traffic from the local network and your IP from websites, but accounts you are signed in to, cookies and the sites themselves can still recognise you.' },
      { q: 'What is the difference between a free and a paid VPN?', a: 'Usually limits rather than encryption: data caps, fewer servers and fewer devices. With FollowNet, Premium adds all servers, no weekly cap and up to five devices.' },
    ],
  },
  'vpn-for-android': {
    h1: 'VPN for Android: set it up in two minutes',
    lead:
      'A VPN for Android encrypts traffic from every app on your phone. Install FollowNet from Google Play, tap Connect and allow the request. Free has a weekly cap.',
    sections: [
      {
        title: 'What a VPN does on your Android phone',
        body:
          'Android lets a VPN app send the traffic of every app through an encrypted tunnel: Chrome, messengers, email, games. The Wi‑Fi you are on and your mobile carrier see a connection to one VPN server, not the sites and apps you open, and websites see the server’s IP address instead of yours. A VPN doesn’t stop phishing, malware or scam messages, and accounts you are signed in to, such as Google, still know it’s you.',
      },
      {
        title: 'An app or Android’s own VPN settings?',
        body:
          'Android has a VPN section in its settings, usually under Settings → Network & internet → VPN. The path differs by phone maker; searching “VPN” in Settings finds it. It is meant for connections you add by hand, such as a work or school VPN where IT gives you a server address and a login. For everyday use an app is simpler: it brings its own servers, picks a protocol and reconnects for you.',
      },
      {
        title: 'How FollowNet works on Android',
        body:
          'The protocol is set to Smart by default: Smart Connect picks one that works on your current network and switches to another if a connection attempt fails, so you don’t need to know what WireGuard or Hysteria2 is. Optimal location picks the server with the lowest ping. Settings → Auto-connect turns the VPN on by itself on Wi‑Fi, on mobile data or always, and Settings → Kill switch keeps the internet blocked if the VPN drops unexpectedly.',
      },
      {
        title: 'Battery, speed and disconnects',
        body:
          'Any VPN uses a little extra battery and adds a detour through its server, so a nearby server helps. WireGuard is known for low battery use, and the in-app Speed Test shows download, upload and ping. If the VPN drops when the screen is off, the phone’s battery saver is often stopping it in the background: in Android settings, set FollowNet’s battery use to Unrestricted. The option’s name varies by phone.',
      },
      {
        title: 'FollowNet Free on Android, and its limit',
        body:
          'FollowNet Free gives you the core servers and a weekly traffic cap that resets every Monday. When it runs out, free traffic comes back on Monday, or Premium removes the cap. Premium also opens all servers and covers up to five devices, so one account works on your Android phone, an iPhone or iPad, a Mac and in Chrome. You can start in guest mode, or sign in with a one-time email code or with Google.',
      },
      {
        title: 'How to install a VPN safely on Android',
        body:
          'Install VPN apps only from Google Play, not as APK files from random websites. Check who makes the app and whether it has a clear privacy policy. A VPN needs permission to create a VPN connection; it has no reason to ask for your contacts, photos or SMS. Be wary of apps that promise unlimited free traffic with no paid plan and no ads: someone still pays for those servers.',
      },
    ],
    steps: {
      title: 'How to set up a VPN on Android',
      items: [
        'Open Google Play, search for FollowNet and install it.',
        'Open the app and continue as a guest, or sign in with an email code or Google.',
        'Tap Connect. Android asks you to allow a VPN connection: tap OK. This happens only once.',
        'Leave Optimal location selected, or pick a server from the list.',
        'Look for the key icon in the status bar: the VPN is on.',
        'Optional: turn on Settings → Auto-connect so the VPN starts by itself.',
      ],
    },
    table: {
      title: 'Ways to get a VPN on Android',
      head: ['Way', 'Good for', 'Limits'],
      rows: [
        ['VPN app from Google Play (FollowNet)', 'Everyday use, public Wi‑Fi, travel', 'Free plan: core servers and a weekly cap'],
        ['Android’s built-in VPN settings', 'A work or school VPN from IT', 'Manual setup, no server list'],
        ['VPN inside a browser', 'Quick private browsing', 'Covers that browser only, not other apps'],
        ['VPN on your home router', 'Every device at home', 'Only at home, setup takes some skill'],
      ],
    },
    bullets: [
      'A VPN app on Android protects traffic from every app',
      'Android’s own VPN settings are for manual work connections',
      'Smart Connect picks the protocol, Optimal location the server',
      'Install only from Google Play',
      'Free: core servers and a weekly cap that resets on Monday',
    ],
    cta: CTA,
    faq: [
      { q: 'Does Android have a built-in VPN?', a: 'Android has a VPN section in Settings for connections you add by hand, usually from work or school. It doesn’t come with servers, so for everyday use you install a VPN app.' },
      { q: 'Is there a free VPN for Android?', a: 'Yes. FollowNet Free on Google Play gives you the core servers and a weekly traffic cap that resets every Monday. Premium removes the cap, opens all servers and covers up to five devices.' },
      { q: 'How do I know the VPN is on?', a: 'Android shows a key icon in the status bar while a VPN is connected, and the FollowNet main screen shows the connection status.' },
      { q: 'Why does my VPN keep disconnecting on Android?', a: 'Often a battery saver stops it in the background. Set FollowNet’s battery use to Unrestricted in Android settings and turn on Settings → Auto-connect. Kill switch keeps the internet blocked until the VPN is back.' },
      { q: 'Does a VPN drain the battery on Android?', a: 'A little, because the phone encrypts everything it sends. A nearby server and the WireGuard protocol keep it low. If you only need protection on public networks, set Auto-connect to Wi‑Fi only.' },
      { q: 'Can I use one account on Android and iPhone?', a: 'Yes. One FollowNet account works on Android, iPhone, iPad, Mac and in Chrome. Premium covers up to five devices with one subscription.' },
      { q: 'Does a VPN make me anonymous on Android?', a: 'No. It hides your traffic from the local network and your IP address from websites, but apps and accounts you are signed in to can still recognise you.' },
    ],
  },
  'free-vpn-android': {
    h1: 'Free VPN for Android: how to pick a safe one',
    lead:
      'A free VPN for Android is safe when it comes from Google Play, asks only for VPN access and says how it pays for servers. FollowNet Free has a weekly cap.',
    sections: [
      {
        title: 'Why many free Android VPNs are a risk',
        body:
          'Servers cost money, so every free VPN app is paid for somehow. Some fill the screen with ads, some collect data about the apps and sites you use, and some exist mainly to get permissions on your phone. Being on Google Play helps, but it doesn’t prove an app is honest. The safer kind is freemium: a free plan with limits next to a paid plan that keeps the servers running.',
      },
      {
        title: 'Six checks before you install',
        body:
          'Check who makes the app and whether the developer has a website and a clear privacy policy. Read the Data safety section on the app’s Google Play page: it lists what the app says it collects and shares. A VPN needs permission to create a VPN connection, not your contacts, photos, SMS or location. Skip APK files from websites. Be wary of “unlimited, no ads, no paid plan”. After installing, check that the VPN keeps working when you switch from Wi‑Fi to mobile data.',
      },
      {
        title: 'What free plans on Android usually limit',
        body:
          'Expect at least one limit: a data cap per day, week or month, fewer server locations, lower speed, ads, or a single device. A limit is not a bad sign. It is how an honest free plan pays for itself. What matters is that the app states the limit up front instead of hiding it in the small print.',
      },
      {
        title: 'The VPN built into Pixel phones',
        body:
          'Pixel 7 and later Pixel phones and the Pixel Tablet include VPN by Google at no extra cost in the countries Google supports. It needs a Google account, you can’t choose a server or change your location, and some traffic, such as tethering, isn’t covered. On other Android phones the VPN menu in Settings only adds a VPN you already have, for example from work.',
      },
      {
        title: 'FollowNet Free on Android',
        body:
          'FollowNet Free on Google Play gives you the core servers and a weekly traffic cap that resets every Monday. You can start in guest mode without an account. Smart Connect picks a protocol that works on your network, and Optimal location picks the server with the lowest ping. When the cap runs out, free traffic comes back on Monday, or Premium removes the cap, opens all servers and covers up to five devices.',
      },
      {
        title: 'How to make the free traffic last',
        body:
          'Set Settings → Auto-connect to Wi‑Fi only: the VPN then turns on by itself on café, hotel and other Wi‑Fi, where it helps most, and doesn’t run on mobile data unless you tap Connect. Install big app updates and download videos on your home network without the VPN. The traffic statistics in the app show how much you use.',
      },
    ],
    steps: {
      title: 'How to get a free VPN on Android safely',
      items: [
        'Open Google Play and search for FollowNet.',
        'Check the developer and the Data safety section on the app page.',
        'Install the app and continue as a guest, or sign in with an email code or Google.',
        'Tap Connect and allow the VPN connection when Android asks.',
        'Look for the key icon in the status bar: the VPN is on.',
        'Set Settings → Auto-connect to Wi‑Fi only to save free traffic.',
      ],
    },
    table: {
      title: 'Free VPN options on Android',
      head: ['Option', 'What you get', 'The catch'],
      rows: [
        ['Freemium app (FollowNet Free)', 'Every app protected, core servers', 'Weekly cap, resets on Monday'],
        ['VPN by Google on Pixel', 'Built in, no extra cost', 'Pixel 7 or later only, no server choice'],
        ['“Unlimited” apps with ads', 'No data cap', 'Ads, unclear who pays for servers'],
        ['Free VPN in a browser', 'Quick private browsing', 'That browser only, not other apps'],
      ],
    },
    bullets: [
      'Every free VPN is paid for somehow: ads, data or a paid plan',
      'Install only from Google Play and read Data safety',
      'A VPN needs VPN access, not contacts, photos or SMS',
      'Pixel 7 and later include VPN by Google in some countries',
      'FollowNet Free: core servers and a weekly cap that resets on Monday',
    ],
    cta: CTA,
    faq: [
      { q: 'What is the best free VPN for Android?', a: 'The one that is open about how it pays for servers and what its free plan limits. A freemium app from a known developer on Google Play is the safest choice. FollowNet Free gives core servers and a weekly cap that resets every Monday.' },
      { q: 'Are free VPNs safe on Android?', a: 'Some are. Check the developer, the privacy policy and the Data safety section on Google Play, and skip apps that ask for contacts, photos or SMS. No VPN stops phishing or malware.' },
      { q: 'Is there an unlimited free VPN for Android?', a: 'Some apps promise unlimited free traffic, but servers cost money, so ads or data pay for it. An honest free plan usually has a cap. FollowNet Premium has no weekly cap.' },
      { q: 'Does Android have a free built-in VPN?', a: 'Pixel 7 and later Pixel phones include VPN by Google in supported countries. On other Android phones the VPN menu in Settings is only for adding a VPN you already have.' },
      { q: 'What happens when the FollowNet Free cap runs out?', a: 'Free traffic comes back on Monday, when the weekly cap resets. If you need more before then, Premium removes the cap.' },
      { q: 'Do I need an account for FollowNet Free?', a: 'No. You can start in guest mode. An account, with a one-time email code or Google, lets you use FollowNet on your other devices too.' },
      { q: 'Should I install a free VPN APK from a website?', a: 'No. An APK from a website skips Google Play’s checks and can be changed by anyone. Install VPN apps only from Google Play.' },
    ],
  },
};
