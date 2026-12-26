import type { AppLang } from './i18n.service';

/** Substantive FollowNet product posts (not SEO micro-filler). */
type SeedLang = {
  title: string;
  excerpt: string;
  sections: { title: string; body: string }[];
};

type SeoPair = { title: string; excerpt: string };

type ExtraTopic = 'product' | 'updates' | 'guides';

type ExtraSeed = {
  slug: string;
  date: string;
  minutes: number;
  topic: ExtraTopic;
  seed: Record<AppLang, SeedLang>;
};

export type ExtraBlogPostMeta = {
  slug: string;
  date: string;
  minutes: number;
  topic: ExtraTopic;
  translations: Record<AppLang, SeedLang>;
};

function expand(meta: ExtraSeed): ExtraBlogPostMeta {
  const translations = {} as ExtraBlogPostMeta['translations'];
  (Object.keys(meta.seed) as AppLang[]).forEach((lang) => {
    translations[lang] = meta.seed[lang];
  });
  return {
    slug: meta.slug,
    date: meta.date,
    minutes: meta.minutes,
    topic: meta.topic,
    translations,
  };
}

const EXTRA_SEEDS: ExtraSeed[] = [
  {
    slug: 'vpn-control-widget',
    date: '2026-09-13',
    minutes: 6,
    topic: 'product',
    seed: {
      en: {
        title: 'FollowNet VPN Control widget: status and connect without opening the app',
        excerpt: 'What the Home Screen / Control-style widget shows, how it talks to the tunnel, and the states that need the full app.',
        sections: [
          {
            title: 'What you get at a glance',
            body: 'The FollowNet widget is built for the one-tap habit: connection state, useful session context (country / timer / ping when available), and a control path that can start or stop the VPN without hunting the app icon.',
          },
          {
            title: 'How it stays in sync',
            body: 'iOS widgets and the Network Extension share App Group state. That is why the timer can survive when you connected from the widget, and why Settings / Control Center disconnects need careful latching so the UI does not fight itself.',
          },
          {
            title: 'States that bounce you to the app',
            body: 'Needs login, Free weekly quota blocked, or a permission / profile install that only the full app can finish. The widget will not invent an account or raise the traffic ceiling.',
          },
          {
            title: 'Pair with Auto-connect and Shortcuts',
            body: 'Widget taps are intentional. Auto-connect still covers on-demand Wi‑Fi / LTE rules. Apple Shortcuts (Connect / Disconnect / Apply Profile) sit beside the widget for Focus modes and NFC tags.',
          },
        ],
      },
      ru: {
        title: 'Виджет VPN Control FollowNet: статус и подключение без открытия приложения',
        excerpt: 'Что показывает виджет, как он связан с туннелем и какие состояния требуют полного приложения.',
        sections: [
          {
            title: 'Что видно с первого взгляда',
            body: 'Виджет заточен под привычку «один тап»: состояние соединения, контекст сессии (страна / таймер / пинг, когда доступны) и путь управления — включить или выключить VPN, не ища иконку приложения.',
          },
          {
            title: 'Как он синхронизируется',
            body: 'Виджеты iOS и Network Extension делят состояние через App Group. Поэтому таймер живёт, если подключились с виджета, а отключение из Настроек / Пункта управления аккуратно «защёлкивается», чтобы UI не дрался сам с собой.',
          },
          {
            title: 'Когда кинет в приложение',
            body: 'Нужен логин, упёрлись в недельный лимит Free, или iOS просит поставить VPN-профиль — это только полное приложение. Виджет не создаст аккаунт и не поднимет потолок трафика.',
          },
          {
            title: 'Связка с автоподключением и Командами',
            body: 'Тап по виджету — осознанный жест. Автоподключение закрывает on-demand Wi‑Fi / LTE. Команды Apple (Подключить / Отключить / Применить профиль) — рядом для Фокуса и NFC.',
          },
        ],
      },
      uk: {
        title: 'Віджет VPN Control FollowNet: статус і підключення без відкриття застосунку',
        excerpt: 'Що показує віджет, як він пов’язаний із тунелем і які стани потребують повного застосунку.',
        sections: [
          {
            title: 'Що видно з першого погляду',
            body: 'Віджет заточений під звичку «один тап»: стан з’єднання, контекст сесії та шлях керування без пошуку іконки застосунку.',
          },
          {
            title: 'Як він синхронізується',
            body: 'Віджети iOS і Network Extension ділять стан через App Group. Тому таймер живе після підключення з віджета.',
          },
          {
            title: 'Коли кине в застосунок',
            body: 'Потрібен логін, вперлися в тижневий ліміт Free, або iOS просить VPN-профіль — лише повний застосунок.',
          },
          {
            title: 'Зв’язка з автовмиканням і Командами',
            body: 'Тап по віджету — свідомий жест. Автовмикання закриває on-demand. Команди Apple — поруч для Фокусу і NFC.',
          },
        ],
      },
      de: {
        title: 'FollowNet VPN Control Widget: Status und Connect ohne die App zu öffnen',
        excerpt: 'Was das Home-Screen- / Control-Widget zeigt, wie es mit dem Tunnel spricht und welche Zustände die volle App brauchen.',
        sections: [
          {
            title: 'Was Sie auf einen Blick sehen',
            body: 'Das FollowNet-Widget ist für die One-Tap-Gewohnheit gebaut: Verbindungsstatus, nützlicher Session-Kontext (Land / Timer / Ping wenn verfügbar) und ein Steuerweg, der VPN starten oder stoppen kann, ohne das App-Icon zu suchen.',
          },
          {
            title: 'Wie es synchron bleibt',
            body: 'iOS-Widgets und die Network Extension teilen App-Group-Zustand. Deshalb kann der Timer überleben, wenn Sie vom Widget verbunden haben — und deshalb brauchen Disconnects aus Settings / Control Center sorgfältiges Latchen, damit die UI nicht mit sich selbst kämpft.',
          },
          {
            title: 'Zustände, die Sie in die App schicken',
            body: 'Login nötig, Free-Wochenkontingent blockiert, oder eine Berechtigung / Profilinstallation, die nur die volle App abschließen kann. Das Widget erfindet kein Konto und hebt die Traffic-Decke nicht an.',
          },
          {
            title: 'Kombinieren mit Auto-connect und Shortcuts',
            body: 'Widget-Taps sind absichtlich. Auto-connect deckt weiter On-Demand-Wi‑Fi- / LTE-Regeln ab. Apple Shortcuts (Connect / Disconnect / Apply Profile) sitzen neben dem Widget für Fokusmodi und NFC-Tags.',
          },
        ],
      },
      es: {
        title: 'Widget VPN Control de FollowNet: estado y conexión sin abrir la app',
        excerpt: 'Qué muestra el widget de Home Screen / Control, cómo habla con el túnel y qué estados requieren la app completa.',
        sections: [
          {
            title: 'Qué ves de un vistazo',
            body: 'El widget de FollowNet está hecho para el hábito de un toque: estado de conexión, contexto útil de sesión (país / temporizador / ping cuando hay) y un control que puede iniciar o detener el VPN sin buscar el icono de la app.',
          },
          {
            title: 'Cómo se mantiene en sync',
            body: 'Los widgets de iOS y la Network Extension comparten estado vía App Group. Por eso el temporizador puede sobrevivir si te conectaste desde el widget, y por eso los disconnects de Settings / Control Center necesitan un latch cuidadoso para que la UI no pelee consigo misma.',
          },
          {
            title: 'Estados que te mandan a la app',
            body: 'Hace falta login, la cuota semanal Free está bloqueada, o un permiso / instalación de perfil que solo la app completa puede terminar. El widget no inventa una cuenta ni sube el techo de tráfico.',
          },
          {
            title: 'Combinarlo con Auto-connect y Shortcuts',
            body: 'Los toques al widget son intencionales. Auto-connect sigue cubriendo reglas on-demand de Wi‑Fi / LTE. Apple Shortcuts (Connect / Disconnect / Apply Profile) van junto al widget para modos Focus y etiquetas NFC.',
          },
        ],
      },
      fr: {
        title: 'Widget VPN Control FollowNet : statut et connexion sans ouvrir l’app',
        excerpt: 'Ce que montre le widget Home Screen / Control, comment il parle au tunnel, et les états qui exigent l’app complète.',
        sections: [
          {
            title: 'Ce que vous voyez d’un coup d’œil',
            body: 'Le widget FollowNet est conçu pour l’habitude one-tap : état de connexion, contexte de session utile (pays / minuteur / ping quand disponible) et un contrôle qui peut démarrer ou arrêter le VPN sans chercher l’icône de l’app.',
          },
          {
            title: 'Comment il reste synchronisé',
            body: 'Les widgets iOS et la Network Extension partagent l’état via App Group. C’est pourquoi le minuteur peut survivre si vous vous êtes connecté depuis le widget, et pourquoi les déconnexions depuis Settings / Control Center demandent un latch soigneux pour que l’UI ne se batte pas contre elle-même.',
          },
          {
            title: 'Les états qui vous renvoient à l’app',
            body: 'Login requis, quota Free hebdomadaire bloqué, ou une permission / installation de profil que seule l’app complète peut finir. Le widget n’invente pas de compte et n’élève pas le plafond de trafic.',
          },
          {
            title: 'Associer Auto-connect et Shortcuts',
            body: 'Les taps sur le widget sont intentionnels. Auto-connect couvre toujours les règles on-demand Wi‑Fi / LTE. Apple Shortcuts (Connect / Disconnect / Apply Profile) côtoient le widget pour les modes Focus et les tags NFC.',
          },
        ],
      },
      pt: {
        title: 'Widget VPN Control do FollowNet: status e conexão sem abrir o app',
        excerpt: 'O que o widget de Home Screen / Control mostra, como fala com o túnel e quais estados precisam do app completo.',
        sections: [
          {
            title: 'O que você vê de relance',
            body: 'O widget do FollowNet é feito para o hábito de um toque: estado da conexão, contexto útil da sessão (país / timer / ping quando disponível) e um controle que pode iniciar ou parar o VPN sem procurar o ícone do app.',
          },
          {
            title: 'Como ele fica em sync',
            body: 'Widgets do iOS e a Network Extension compartilham estado via App Group. Por isso o timer pode sobreviver se você conectou pelo widget, e por isso disconnects de Settings / Control Center precisam de latch cuidadoso para a UI não brigar consigo mesma.',
          },
          {
            title: 'Estados que te mandam para o app',
            body: 'Precisa de login, cota semanal Free bloqueada, ou uma permissão / instalação de perfil que só o app completo conclui. O widget não inventa conta nem sobe o teto de tráfego.',
          },
          {
            title: 'Combinar com Auto-connect e Shortcuts',
            body: 'Toques no widget são intencionais. Auto-connect continua cobrindo regras on-demand de Wi‑Fi / LTE. Apple Shortcuts (Connect / Disconnect / Apply Profile) ficam ao lado do widget para modos Focus e tags NFC.',
          },
        ],
      },
    },
  },
  {
    slug: 'chrome-extension-architecture',
    date: '2026-09-16',
    minutes: 7,
    topic: 'product',
    seed: {
      en: {
        title: 'Inside FollowNet for Chrome: proxy, Kill Switch, ad lists, shared plan',
        excerpt: 'A clear map of what the desktop extension is — and the hard line where protection ends.',
        sections: [
          {
            title: 'Browser proxy, not system VPN',
            body: 'FollowNet for Chrome routes Chrome tab traffic through a proxy tied to your FollowNet account. FaceTime, Slack desktop, and other apps on the Mac stay outside that path. For the whole Mac, the FollowNet App Store app runs the same Network Extension tunnel as on iPhone; a full-device Windows app is not shipping yet.',
          },
          {
            title: 'Kill Switch scope',
            body: 'If the proxy drops, Kill Switch aims to stop Chrome from leaking to the clear path. It is not an OS-wide kill switch. Edge cases across Chrome updates exist — reconnect from the popup if status looks stuck.',
          },
          {
            title: 'EasyList / AdGuard blocking',
            body: 'Optional list-based ad/tracker blocking lives in the extension. It does not replace VPN encryption and can over-block a site — disable per site when something breaks.',
          },
          {
            title: 'Same Free / Premium rules',
            body: 'Traffic and entitlements follow the account. Free weekly allowance and Premium unlimited apply across iOS and Chrome usage. Prefer iOS when you need every app covered; prefer Chrome when only the desktop browser matters.',
          },
        ],
      },
      ru: {
        title: 'Как устроен FollowNet для Chrome: прокси, Kill Switch, списки рекламы, общий тариф',
        excerpt: 'Понятная карта того, что умеет десктопное расширение — и жёсткая граница, где защита кончается.',
        sections: [
          {
            title: 'Прокси браузера, не системный VPN',
            body: 'FollowNet для Chrome гонит вкладки Chrome через прокси аккаунта FollowNet. FaceTime, десктопный Slack и другие приложения Mac остаются снаружи. Для всего Mac есть приложение FollowNet из App Store с тем же туннелем Network Extension, что на iPhone; полноценного приложения для Windows пока нет.',
          },
          {
            title: 'Зона Kill Switch',
            body: 'Если прокси оборвался, Kill Switch старается не пустить Chrome в «голый» интернет. Это не OS-wide kill switch. На обновлениях Chrome бывают края — переподключитесь из попапа, если статус завис.',
          },
          {
            title: 'Блокировка EasyList / AdGuard',
            body: 'Опциональная блокировка рекламы/трекеров по спискам живёт в расширении. Она не заменяет шифрование и может резать лишнее — отключайте на сайте при поломке.',
          },
          {
            title: 'Те же правила Free / Premium',
            body: 'Трафик и права идут за аккаунтом. Недельный Free и безлимит Premium общие для iOS и Chrome. iOS — когда нужны все приложения; Chrome — когда достаточно десктопного браузера.',
          },
        ],
      },
      uk: {
        title: 'Як влаштований FollowNet для Chrome: проксі, Kill Switch, списки реклами, спільний тариф',
        excerpt: 'Зрозуміла карта того, що вміє десктопне розширення — і жорстка межа, де захист закінчується.',
        sections: [
          {
            title: 'Проксі браузера, не системний VPN',
            body: 'FollowNet для Chrome веде вкладки Chrome через проксі акаунта. Інші програми Mac лишаються зовні. Для всього Mac є застосунок FollowNet з App Store; повноцінного системного додатка для Windows поки немає.',
          },
          {
            title: 'Зона Kill Switch',
            body: 'Якщо проксі обірвався, Kill Switch намагається не пустити Chrome в «голий» інтернет. Це не OS-wide kill switch.',
          },
          {
            title: 'Блокування EasyList / AdGuard',
            body: 'Опційне блокування реклами/трекерів за списками живе в розширенні. Воно не замінює шифрування.',
          },
          {
            title: 'Ті самі правила Free / Premium',
            body: 'Трафік і права йдуть за акаунтом. Тижневий Free і безліміт Premium спільні для iOS і Chrome.',
          },
        ],
      },
      de: {
        title: 'Inside FollowNet für Chrome: Proxy, Kill Switch, Ad-Listen, gemeinsamer Plan',
        excerpt: 'Eine klare Karte dessen, was die Desktop-Erweiterung ist — und die harte Linie, wo der Schutz endet.',
        sections: [
          {
            title: 'Browser-Proxy, kein System-VPN',
            body: 'FollowNet für Chrome leitet Chrome-Tab-Traffic über einen Proxy, der an Ihr FollowNet-Konto gebunden ist. FaceTime, Slack Desktop und andere Mac-Apps bleiben außerhalb dieses Pfads. Für den ganzen Mac nutzt die FollowNet-App aus dem App Store denselben Network-Extension-Tunnel wie auf dem iPhone; eine geräteweite Windows-App gibt es noch nicht.',
          },
          {
            title: 'Reichweite des Kill Switch',
            body: 'Wenn der Proxy abfällt, soll Kill Switch verhindern, dass Chrome auf den klaren Pfad leakt. Es ist kein OS-weiter Kill Switch. Edge Cases über Chrome-Updates hinweg gibt es — verbinden Sie neu aus dem Popup, wenn der Status hängt.',
          },
          {
            title: 'EasyList- / AdGuard-Blocking',
            body: 'Optionales listenbasiertes Ad-/Tracker-Blocking lebt in der Erweiterung. Es ersetzt keine VPN-Verschlüsselung und kann eine Seite überblocken — deaktivieren Sie es pro Site, wenn etwas kaputtgeht.',
          },
          {
            title: 'Dieselben Free- / Premium-Regeln',
            body: 'Traffic und Rechte folgen dem Konto. Free-Wochenkontingent und Premium unlimited gelten über iOS- und Chrome-Nutzung hinweg. Bevorzugen Sie iOS, wenn jede App abgedeckt sein soll; Chrome, wenn nur der Desktop-Browser zählt.',
          },
        ],
      },
      es: {
        title: 'Dentro de FollowNet para Chrome: proxy, Kill Switch, listas de ads, plan compartido',
        excerpt: 'Un mapa claro de qué es la extensión de escritorio — y la línea dura donde termina la protección.',
        sections: [
          {
            title: 'Proxy del navegador, no VPN de sistema',
            body: 'FollowNet para Chrome enruta el tráfico de pestañas de Chrome por un proxy ligado a tu cuenta FollowNet. FaceTime, Slack de escritorio y otras apps del Mac quedan fuera de ese camino. Para todo el Mac, la app FollowNet de App Store usa el mismo túnel Network Extension que en iPhone; aún no hay app de dispositivo completo para Windows.',
          },
          {
            title: 'Alcance del Kill Switch',
            body: 'Si cae el proxy, Kill Switch busca impedir que Chrome filtre al camino claro. No es un kill switch a nivel de SO. Hay edge cases entre actualizaciones de Chrome — reconecta desde el popup si el estado parece atascado.',
          },
          {
            title: 'Bloqueo EasyList / AdGuard',
            body: 'El bloqueo opcional de ads/trackers por listas vive en la extensión. No sustituye el cifrado VPN y puede sobrebloquear un sitio — desactívalo por sitio cuando algo se rompa.',
          },
          {
            title: 'Las mismas reglas Free / Premium',
            body: 'Tráfico y derechos siguen la cuenta. La cuota semanal Free y Premium unlimited aplican entre uso en iOS y Chrome. Prefiere iOS cuando necesitas cubrir todas las apps; Chrome cuando solo importa el navegador de escritorio.',
          },
        ],
      },
      fr: {
        title: 'Inside FollowNet pour Chrome : proxy, Kill Switch, listes pubs, forfait partagé',
        excerpt: 'Une carte claire de ce qu’est l’extension desktop — et la ligne dure où la protection s’arrête.',
        sections: [
          {
            title: 'Proxy navigateur, pas un VPN système',
            body: 'FollowNet pour Chrome route le trafic des onglets Chrome via un proxy lié à votre compte FollowNet. FaceTime, Slack desktop et les autres apps Mac restent hors de ce chemin. Pour tout le Mac, l’app FollowNet de l’App Store utilise le même tunnel Network Extension que sur iPhone ; l’app appareil complet pour Windows n’est pas encore livrée.',
          },
          {
            title: 'Portée du Kill Switch',
            body: 'Si le proxy tombe, Kill Switch vise à empêcher Chrome de fuiter vers le chemin clair. Ce n’est pas un kill switch OS-wide. Des cas limites existent selon les mises à jour Chrome — reconnectez depuis le popup si le statut semble figé.',
          },
          {
            title: 'Blocage EasyList / AdGuard',
            body: 'Le blocage optionnel pubs/trackers par listes vit dans l’extension. Il ne remplace pas le chiffrement VPN et peut sur-bloquer un site — désactivez-le par site si quelque chose casse.',
          },
          {
            title: 'Mêmes règles Free / Premium',
            body: 'Trafic et droits suivent le compte. L’allocation Free hebdomadaire et Premium unlimited s’appliquent sur l’usage iOS et Chrome. Préférez iOS quand chaque app doit être couverte ; Chrome quand seul le navigateur desktop compte.',
          },
        ],
      },
      pt: {
        title: 'Por dentro do FollowNet para Chrome: proxy, Kill Switch, listas de ads, plano compartilhado',
        excerpt: 'Um mapa claro do que a extensão desktop é — e a linha dura onde a proteção termina.',
        sections: [
          {
            title: 'Proxy do navegador, não VPN de sistema',
            body: 'FollowNet para Chrome roteia o tráfego das abas do Chrome por um proxy ligado à sua conta FollowNet. FaceTime, Slack desktop e outros apps no Mac ficam fora desse caminho. Para o Mac inteiro, o app FollowNet da App Store usa o mesmo túnel Network Extension do iPhone; ainda não há app de dispositivo completo para Windows.',
          },
          {
            title: 'Alcance do Kill Switch',
            body: 'Se o proxy cair, o Kill Switch tenta impedir que o Chrome vaze para o caminho limpo. Não é um kill switch em nível de SO. Há edge cases entre updates do Chrome — reconecte pelo popup se o status parecer travado.',
          },
          {
            title: 'Bloqueio EasyList / AdGuard',
            body: 'O bloqueio opcional de ads/trackers por listas mora na extensão. Não substitui a criptografia VPN e pode sobrebloquear um site — desative por site quando algo quebrar.',
          },
          {
            title: 'As mesmas regras Free / Premium',
            body: 'Tráfego e direitos seguem a conta. A cota semanal Free e Premium unlimited valem no uso iOS e Chrome. Prefira iOS quando precisa cobrir todos os apps; Chrome quando só o navegador desktop importa.',
          },
        ],
      },
    },
  },
];

export const EXTRA_BLOG_POSTS: ExtraBlogPostMeta[] = EXTRA_SEEDS.map(expand);

export function extraBlogSeoMap(): Record<string, Record<AppLang, SeoPair>> {
  const out: Record<string, Record<AppLang, SeoPair>> = {};
  for (const meta of EXTRA_SEEDS) {
    out[meta.slug] = {} as Record<AppLang, SeoPair>;
    (Object.keys(meta.seed) as AppLang[]).forEach((lang) => {
      out[meta.slug][lang] = {
        title: meta.seed[lang].title,
        excerpt: meta.seed[lang].excerpt,
      };
    });
  }
  return out;
}
