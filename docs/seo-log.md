# SEO log

Рынки: en (US, GB, CA), de (DE, AT, CH), pt-BR (BR), fr (FR, BE), es (ES, MX, LatAm), uk (UA). Россия в цифрах не учитывается.

## 2026-12-24 · /what-is-dns-leak (en, de, pt, fr, es, uk)

**Запросы:** en: dns leak, dns leak test, what is a dns leak, fix dns leak · de: DNS-Leak-Test, DNS-Leak · pt: teste de vazamento de DNS, vazamento de DNS · fr: test de fuite DNS, fuite DNS · es: prueba de fuga de DNS, test de fugas DNS · uk: тест на витік DNS, витік DNS

**До (28 дней, 2026-11-27…2026-12-24, целевые страны):**

| Страница | Клики | Показы | Позиция |
|---|---|---|---|
| /what-is-dns-leak | 0 | 176 | 14.2 |
| /de/what-is-dns-leak | 0 | 42 | 20.9 |
| /fr/what-is-dns-leak | 0 | 5 | 19.8 |
| /es/what-is-dns-leak | 0 | 2 | 32 |
| /pt/what-is-dns-leak | 0 | 0 | — |
| /uk/what-is-dns-leak | 0 | 0 | — |
| Итого | 0 | 225 | ~15.7 |

Главный запрос «dns leak» по всем странам без России: 389 показов, позиция 9, 1 клик. Все 6 URL в индексе.

**Конкуренты:** в топе NordVPN, ExpressVPN, Surfshark, CyberGhost, Windscribe, Proton — почти у всех интерактивный тест плюс объяснение. Proton хорошо разбирает причины (ручной DNS, Private DNS, DoH в браузере, обрыв VPN). Чего не хватало у нас: ответа «как пройти тест», разбора результата, исправления по платформам; title начинался не с запроса и обрезался («…auf dem»).

**Что сделал:** переписал страницу на 6 языках вокруг «DNS leak test»: H1 и title начинаются с местного запроса, прямой ответ в первом абзаце (он же description, ≤160 знаков), причины, исправление для iPhone, Android и Mac, шаги теста, таблица «результат → что значит → что делать», честные ограничения, 6 FAQ. Факты о FollowNet только из blog-facts.md (DNS-пресеты, Kill switch, недельный лимит Free). Дизайн не трогал, только тексты в seo-landing.deep.*.ts. Внутренние ссылки уже есть с 6 гайдов и 2 статей блога; canonical, hreflang (7 языков + x-default) и FAQPage на месте.

**Заметки:** на /ip-check в dnsNote написано, что приложение проверяет DNS-утечки, а экран проверки IP и утечек по blog-facts.md ещё не выпущен; поправить при работе над /ip-check. Lastmod в sitemap для гайдов берётся из seo-landing.content.ts и не видит правок в seo-landing.deep.*.ts.

**После (проверить 2027-01-21):** —

## 2026-12-25 · /vpn-for-iphone (en, de, pt, fr, es, uk)

**Запросы:** en: vpn for iphone, iphone vpn, ios vpn · de: vpn iphone, vpn für iphone, vpn für ios, vpn auf iphone · pt: vpn iphone, vpn para iphone, vpn no iphone, como usar vpn no iphone · fr: vpn iphone, vpn sur iphone, c'est quoi vpn iphone · es: vpn para iphone, vpn iphone, vpn ios · uk: vpn на айфоні, впн для айфона, впн для ios

**До (28 дней, 2026-11-27…2026-12-24, целевые страны):**

| Страница | Клики | Показы | Позиция |
|---|---|---|---|
| /vpn-for-iphone (US, GB, CA) | 0 | 12 | ~28 |
| /de/vpn-for-iphone (DE, AT, CH) | 0 | 378 | 17.4 |
| /pt/vpn-for-iphone (BR) | 0 | 294 | 17.8 |
| /fr/vpn-for-iphone (FR, BE) | 0 | 0 | — |
| /es/vpn-for-iphone (ES, MX, LatAm) | 0 | 186 | 14.9 |
| /uk/vpn-for-iphone (UA) | 0 | 138 | 17.2 |
| Итого | 0 | 1008 | ~17 |

Все 6 URL в индексе. На de/es/pt страница ловит и запросы про iPad (vpn ipad, vpn für ipad): это тема 7, /vpn-for-ipad.

**Конкуренты:** Proton, NordVPN, Surfshark, ExpressVPN, обзорщики (TechRadar, Macworld, netzwelt, cybernews). Чаще всего отвечают: встроен ли VPN в iPhone, как поставить и включить, как понять, что VPN работает, бесплатно ли. Чего не было у нас: шагов, ответа про встроенный VPN и iCloud Private Relay, значка VPN, честных ограничений; на de/pt/fr/es/uk было 2 раздела и 3 FAQ, а description был английский (у core-страниц без ручной меты брался description из en). На странице упоминался ещё не выпущенный VLESS Reality и «протоколы для обхода блоков».

**Что сделал:** переписал страницу на 6 языках: H1 и title начинаются с местного запроса, прямой ответ в первом абзаце (он же description на языке страницы, ≤160 знаков), 6 разделов (что делает VPN, чего не делает, встроенный VPN и Private Relay, как понять, что VPN включён, FollowNet на iPhone, Free и Premium), 5 шагов, таблица «варианты VPN на iPhone», 7 FAQ. Ручная мета en переписана. Факты только из blog-facts.md. Убрал VLESS Reality из общей разметки Organization/WebSite в index.html. Дизайн не трогал. Внутренние ссылки уже есть с 7 гайдов, главной и хаба гайдов; canonical, hreflang (7 языков + x-default) и FAQPage на месте. Коммит bb68b5a. Скриншоты: превью 500 px и 1440 px, de и uk, тёмной темы нет.

**Заметки:** главная и блок «Kostenloses Tool» показывают Multi-Hop, Tor, VLESS Reality и 32 страны, а blog-facts.md называет Multi-hop, Tor и VLESS не выпущенными и перечисляет 8 локаций. Похоже, blog-facts.md отстал от приложения; пока страницы пишу строго по нему.

**После (проверить 2027-01-22):** —

## 2026-12-26 · /free-vpn, новая страница (en, de, pt, fr, es, uk)

**Запросы:** en: free vpn, is a free vpn safe, free vs paid vpn · de: kostenloses VPN, VPN kostenlos, Gratis-VPN · pt: vpn grátis, vpn gratuita, vpn grátis é segura · fr: vpn gratuit, vpn gratuit ou payant · es: vpn gratis, vpn gratis segura · uk: безкоштовний VPN, чи безпечний безкоштовний VPN

**До (28 дней, 2026-11-29…2026-12-26, без России):** страницы не было. Главные запросы почти не показывают сайт: «free vpn» 1 показ (поз. 30), «vpn free» 6 показов (поз. 39.8), оба на /fr/free-vpn-vs-paid, 0 кликов. «vpn gratis», «vpn grátis», «vpn gratuit», «kostenloses vpn», «безкоштовний vpn» без уточнения устройства: 0 показов. Соседние страницы за тот же период: /de/free-vpn-iphone 422 показа (поз. 22.2), /fr/free-vpn-vs-paid 114 (21.7), /es/free-vpn-vs-paid 83 (15.3), /pt/free-vpn-vs-paid 75 (12.7), /free-vpn-mac 42 (6.1).

**Конкуренты:** в топе Proton (страница free-vpn на всех языках), NordVPN (de: «Ist ein kostenloses VPN wirklich kostenlos?»), TechRadar, Tom's Guide, Cybernews, top10vpn, vpnoverview, pcwelt, netzwelt, hardware.com.br, futura-sciences. Человек ищет: есть ли нормальный бесплатный VPN, в чём подвох, безопасен ли он, чем отличается от платного. У Proton нет таблицы и FAQ на странице, у NordVPN бесплатного тарифа нет.

**Что сделал:** новая страница /free-vpn на 6 языках из готовых блоков гайда: H1 и title начинаются с местного запроса, прямой ответ в первом абзаце (он же description, ≤160 знаков), 6 разделов (как бесплатный VPN окупается, что защищает и что нет, как распознать рискованный, FollowNet на iPhone/Android/Mac/Chrome, что входит во Free и где он заканчивается, когда хватит бесплатного), 5 шагов, таблица «виды бесплатных VPN», 7 FAQ. Недельный лимит Free назван прямо. Факты только из blog-facts.md. Ссылки на страницу: FAQ главной, хаб гайдов (раздел Free), связанные гайды /free-vpn-iphone, /free-vpn-mac, /free-vpn-vs-paid, /vpn-free-weekly-limit, 2 статьи блога. canonical, hreflang (7 языков + x-default), sitemap, FAQPage и BreadcrumbList на месте. ru сделан коротким, только потому что без него не проходит типизация и маршрут /ru/free-vpn всё равно собирается. На главной из ответа «Можно пользоваться бесплатно?» убрал VLESS Reality (по blog-facts.md не выпущен). Дизайн не трогал.

**Заметки:** алерт GSC: «dns leak» за 7 дней 8.8 → 16.8 после переписи 24.12, ждём стабилизации, страницу не трогаю до 2027-01-21. Карта сайта в GSC: 658 URL, ошибок 0.

**После (проверить 2027-01-23):** —

## 2026-12-26 · title и description, слабые статьи блога (внеплановая правка по просьбе Артёма)

**До (28 дней, 2026-11-29…2026-12-26, без России):** 17 страниц ниже: 4106 показов, 7 кликов. Весь сайт за 27.11–24.12: 238 кликов (−26%), 31 271 показ (+28%), CTR 0,76%, позиция 15,4.

| Страница | Показы | Позиция |
|---|---|---|
| /tor-over-vpn | 686 | 18.3 |
| /pt/what-is-a-vpn | 621 | 24.0 |
| /pt/best-vpn-iphone | 522 | 18.3 |
| /es/best-vpn-iphone | 423 | 20.7 |
| /de/what-is-a-vpn | 319 | 17.1 |
| /es/vpn-vs-proxy | 318 | 21.0 |
| /multi-hop-vpn | 282 | 20.4 |
| /webrtc-leak-test | 198 | 16.7 |
| /wireguard-vs-ikev2 | 124 | 13.4 |
| /vpn-not-connecting-iphone | 106 | 17.0 |
| /de/vpn-not-connecting-iphone | 97 | 12.4 |
| /es/free-vpn-vs-paid | 83 | 15.3 |
| /amneziawg-vpn-ios | 78 | 7.8 |
| /pt/free-vpn-vs-paid | 75 | 12.7 |
| /pt/multi-hop-vpn | 70 | 10.4 |
| /dns-vpn-ios | 61 | 10.5 |
| /free-vpn-mac | 43 | 6.0 |

**Что сделал:**
- Новые title и description для этих 17 страниц под реальные запросы, плюс 25 title, которые обрывались на полуслове. Лежат в `src/app/core/seo-landing.serp.ts` и **перекрывают** seo-landing.meta.ts и текст из H1: при переписи страницы обнови или удали её запись там.
- Генератор: description по возможности заканчивается целым предложением (обрывов в индексируемых страницах стало 70), title не режется посреди вопроса.
- Удалил 9 статей блога без единого клика за 3 месяца (28.09–26.12, все языки), 301 на гайд по той же теме: what-no-logs-means, when-vpn-wont-help, passwordless-login, passwordless-account-restore, premium-devices-seats, multi-device-premium, network-profiles-four-presets, free-weekly-traffic, public-wifi-risks. Новые статьи на эти темы не создавать, дополнять гайды.

**Для ежедневной задачи:** менялись только title и description, тексты страниц прежние. Правило 28 дней из-за этой записи к ним не применять, очередь тем идёт как раньше.

**После (проверить 2027-01-23):** —

## 2026-12-27 · /vpn-for-android (новая, тема 4 очереди)

**Запросы:** vpn android, android vpn, vpn para android, VPN für Android, vpn android (fr), VPN для Android.

**До (28 дней, 2026-11-30…2026-12-27, без России):** страницы не было. Запросы с «android»: 6 показов, 0 кликов (android vpn widget de 1 @7, vpn widget android de 2 @8.5 и ind 1 @9, c est quoi vpn sur android fra 2 @25.5).

**Конкуренты:** NordVPN (de: «VPN auf Android einrichten», ручная настройка и «бесплатные VPN не нужны»), Proton (es/fr/uk: страница скачивания и free-vpn/android), Panda, Malwarebytes, AVG, Avast, Surfshark, Cybernews, top10vpn, heise, pcwelt. В топе в основном рейтинги и рекламные страницы. Почти никто не объясняет, чем встроенные настройки VPN в Android отличаются от приложения, почему VPN отключается при погашенном экране (экономия батареи) и как понять, что VPN включён.

**Что сделал:** новая страница /vpn-for-android на 6 языках из готовых блоков гайда: H1 и title начинаются с местного запроса, прямой ответ в первом абзаце (он же description, ≤160 знаков), 6 разделов (что делает VPN на Android, приложение или настройки Android, как работает FollowNet: Smart Connect, Optimal location, Auto-connect, Kill switch; батарея и отключения; Free и его недельный лимит; как безопасно установить), 6 шагов, таблица «способы получить VPN на Android», 7 FAQ. Факты только из blog-facts.md; split tunneling, виджеты и версия Android не упомянуты (в фактах их для Android нет). Ссылки на страницу: FAQ главной «Как установить FollowNet на Android?», хаб гайдов (раздел «С чего начать»), связанные гайды /free-vpn и /vpn-for-beginners. canonical, hreflang (7 языков + x-default), sitemap, FAQPage, BreadcrumbList на месте. ru короткий, только для типизации и маршрута. Дизайн не трогал; скриншоты превью: de 1440 и 500 px (меньше браузер не даёт), uk 500 px, главная de с FAQ.

**Для понедельничного отчёта:** в шапке гайда показывается скриншот iPhone, Android-скриншотов в репозитории нет; кнопка App Store стоит перед Google Play и на Android-странице (порядок задан компонентом, не менял).

**После (проверить 2027-01-24):** —

## 2026-12-30 · /free-vpn-android (новая, тема 5 очереди)

**Запросы:** free vpn android, vpn grátis android, vpn gratuit android, kostenloses VPN Android, vpn gratis android, безкоштовний VPN для Android.

**До (28 дней, 2026-12-03…2026-12-30, без России):** страницы не было. Запросы с «android»: 8 показов, 0 кликов; из «бесплатных» только «vpn gratuit sur android» (fra) 1 показ @5 на /fr/vpn-for-android. Страницы /vpn-for-android: 16 показов без ru, позиция 7–16.

**Конкуренты:** Proton (free-vpn/android на всех языках: шаги, «без лимитов», FAQ), VeePN, Planet VPN, Windscribe, AVG; остальной топ: рейтинги (Tom's Guide, TechRadar, Android Authority, pcwelt, netzwelt, futura-sciences, clubic, vpnoverview, cybernews). Почти никто не объясняет, как самому проверить бесплатный VPN перед установкой (раздел «Безопасность данных» в Google Play, разрешения, APK), и мало кто упоминает встроенный VPN by Google на Pixel 7+.

**Что сделал:** новая страница /free-vpn-android на 6 языках из готовых блоков гайда. Угол отличается от /free-vpn (что такое бесплатный VPN и где подвох) и /vpn-for-android (настройка): как выбрать безопасный бесплатный VPN на Android. 6 разделов (почему бесплатные бывают рискованными; шесть проверок перед установкой; что ограничивают бесплатные тарифы; VPN by Google на Pixel по справке Google; FollowNet Free; как растянуть недельный лимит через Автоподключение «Только Wi‑Fi»), 6 шагов, таблица «бесплатные варианты VPN на Android», 7 FAQ. Факты о FollowNet только из blog-facts.md. Ссылки на страницу: FAQ главной «Можно пользоваться бесплатно?» (добавлена, vpn-for-iphone оставлен), хаб гайдов (раздел Free), связанные гайды /vpn-for-android, /free-vpn и /free-vpn-vs-paid. canonical, hreflang, sitemap, FAQPage, BreadcrumbList на месте. ru короткий, только для маршрута. Дизайн не трогал; превью de и uk на 1440 и 500 px.

**Для понедельничного отчёта:** картинка в шапке гайдов показывает Multi-hop (в blog-facts он в «не выпущено»); на Android-страницах кнопка App Store стоит первой (порядок задан компонентом). Публиковал из сессии проекта: сама ежедневная задача с 28 декабря не может пушить (в её запусках нет репозитория).
## 2026-12-30 · /free-vpn-iphone (переписана, тема 2 очереди)

Тему 1 (/free-vpn-android) 30.12.2026 делает другая сессия, поэтому взята следующая.

**Запросы:** en: free vpn iphone, free vpn for iphone, free vpn ios · de: kostenloses VPN iPhone, kostenloser VPN iPhone, vpn einrichten iphone kostenlos · pt: vpn grátis para iphone, vpn gratuita para iphone · fr: vpn gratuit iphone · es: vpn gratis para iphone, configurar vpn iphone gratis, ajustes de vpn gratis iphone · uk: безкоштовний VPN для iPhone, впн на айфон

**До (28 дней, 2026-12-03…2026-12-30, целевые страны):**

| Страница | Клики | Показы | Позиция |
|---|---|---|---|
| /free-vpn-iphone (US, GB, CA) | 0 | 11 | ~36.7 |
| /de/free-vpn-iphone (DE, AT, CH) | 0 | 350 | 23.0 |
| /pt/free-vpn-iphone (BR) | 1 | 77 | 21.2 |
| /fr/free-vpn-iphone (FR, BE) | 0 | 8 | 11.8 |
| /es/free-vpn-iphone (ES, MX, LatAm) | 0 | 83 | ~18.0 |
| /uk/free-vpn-iphone (UA) | 0 | 25 | 12.8 |
| Итого | 1 | 554 | ~21.6 |

Все 6 URL в индексе.

**Конкуренты (только по поисковой выдаче: сами сайты из этой сессии не открывались, сеть закрыта):** Proton (страница free-vpn/ios на всех языках), обзоры TechRadar, Tom's Guide, RTINGS, Cybernews, vpnoverview, netzwelt, applesfera, журналы сравнений и карточки App Store. У NordVPN бесплатного тарифа нет, есть пробный период. По заголовкам и описаниям выдачи это в основном рейтинги. Много наших показов идёт с «einstellungen», «configurar», «ajustes», «configurações»: люди ищут, что вписать в настройки.

**Что сделал:** переписал страницу на 6 языках. Прямой ответ в первом абзаце (он же description), 6 разделов: есть ли бесплатный VPN на iPhone, тариф или пробный период, что даёт Free и его недельный лимит, нужно ли вводить настройки, как растянуть лимит, как проверить приложение в App Store. 5 шагов, таблица «что значит бесплатно», 7 FAQ. Мета en переписана. Убрал то, чего нет в blog-facts.md: рекламу в Free и VLESS Reality (кроме ru, её не трогал). Ссылки на страницу уже стоят с главной, хаба гайдов и 6 гайдов. Дизайн не трогал; скриншоты 390 и 1440 px, тёмной темы у сайта нет.

**Заметки:** /free-vpn (en) Google ещё не знает («URL is unknown to Google»), /de/free-vpn и /vpn-for-android уже в индексе. В package-lock.json пакеты ссылаются на registry.npmmirror.com; если он закрыт, помогает `npm ci --replace-registry-host=always`.

**После (проверить 2027-01-27):** —

## 2026-12-31 · /vpn-for-ipad (переписана, тема 3 очереди)

**Запросы:** en: ipad vpn, vpn for ipad · de: vpn für ipad, vpn ipad, vpn auf ipad einrichten, vpn ipad kostenlos · pt: vpn ipad, ipad vpn, vpn para ipad · fr: vpn ipad, vpn sur ipad · es: vpn ipad, vpn para ipad, mejor vpn para ipad, vpn gratis ipad · uk: впн на айпад, vpn для ipad

**До (28 дней, 2026-12-04…2026-12-31, целевые страны):**

| Страница | Клики | Показы | Позиция |
|---|---|---|---|
| /vpn-for-ipad (US, GB, CA) | 0 | 0 | — |
| /de/vpn-for-ipad (DE, AT, CH) | 0 | 0 | — |
| /pt/vpn-for-ipad (BR) | 0 | 0 | — |
| /fr/vpn-for-ipad (FR, BE) | 0 | 0 | — |
| /es/vpn-for-ipad (ES, MX, LatAm) | 0 | 67 | ~18.0 |
| /uk/vpn-for-ipad (UA) | 0 | 0 | — |

Все запросы с «ipad» без России: 278 показов, 0 кликов. На de и pt их собирают чужие страницы: /de/vpn-for-iphone, /de/free-vpn-iphone, /de/vpn-not-connecting-iphone, /pt/vpn-for-iphone, /pt/best-vpn-iphone. Через 28 дней проверить, перешли ли они на /vpn-for-ipad. Все 6 URL в индексе.

**Конкуренты (только по поисковой выдаче, сами сайты из сессии не открываются):** NordVPN и Surfshark (установка через приложение и вручную), Proton (страница скачивания iOS), Mozilla VPN, рейтинги TechRadar, Tom's Guide, security.org, карточки App Store. В выдаче не видно ответа, защищает ли VPN на iPhone айпад через раздачу интернета, и как расходуется бесплатный лимит на айпаде.

**Что сделал:** переписал страницу на 6 языках: прямой ответ в первом абзаце (он же description), 6 разделов (что делает VPN на iPad; Wi‑Fi, SIM и раздача с iPhone; есть ли встроенный VPN; как растянуть недельный лимит; как выбрать приложение; VPN не подключается), 6 шагов, таблица способов, 7 FAQ. Мета en переписана. Убрал VLESS Reality и «сети, которые блокируют VPN» (ru не трогал). Раньше ни один гайд не ссылался на страницу в «Читать дальше»; теперь ссылаются /vpn-for-iphone, /free-vpn-iphone, /best-vpn-iphone, /vpn-for-mac, /vpn-for-students плюс хаб гайдов. canonical, hreflang, sitemap, FAQPage, BreadcrumbList на месте. Дизайн не трогал; скриншоты 390 и 1440 px, тёмной темы нет.

**Заметки:** Apple не описывает официально, что VPN на iPhone не действует на раздачу; это видно по сообщениям пользователей, поэтому в тексте «обычно». На 390 px в украинской шапке логотип обрезан («FollowNe»), это было и раньше.

**После (проверить 2027-01-28):** —

## 2027-01-01 · /how-to-setup-vpn-iphone (переписана, тема 4 очереди)

**Запросы:** en: how to set up vpn on iphone, vpn setup iphone · de: vpn auf iphone einrichten, vpn iphone einrichten, vpn ios einrichten · pt: como configurar vpn no iphone, configurar vpn iphone, como ativar o vpn no iphone · fr: comment configurer un vpn sur iphone · es: como configurar vpn en iphone, configurar vpn iphone, como activar vpn en iphone · uk: як налаштувати впн на айфоні

**До (28 дней, 2026-12-05…2027-01-01, целевые страны):**

| Страница | Клики | Показы | Позиция |
|---|---|---|---|
| /how-to-setup-vpn-iphone (US, GB, CA) | 0 | 0 | — |
| /de/how-to-setup-vpn-iphone (DE, AT, CH) | 0 | 296 | ~25.6 |
| /pt/how-to-setup-vpn-iphone (BR) | 0 | 191 | 26.2 |
| /fr/how-to-setup-vpn-iphone (FR) | 0 | 25 | 32.0 |
| /es/how-to-setup-vpn-iphone (ES, MX, LatAm) | 0 | 165 | ~26.5 |
| /uk/how-to-setup-vpn-iphone (UA) | 0 | 12 | 16.0 |
| Итого | 0 | 689 | ~26 |

Все 6 URL в индексе. По тем же запросам Google иногда ставит выше другие наши страницы: /pt/vpn-not-connecting-iphone («configurar vpn iphone», 32 показа, позиция 10.7) и /de/do-i-need-a-vpn («vpn iphone einrichten», 4 показа, 1 клик, позиция 2.5). Через 28 дней проверить, перешли ли запросы на эту страницу.

**Конкуренты (только по поисковой выдаче, сами сайты из сессии не открываются):** Surfshark, NordVPN, ExpressVPN, Proton (справка), McAfee, heise, Macwelt, giga, Xataka, applesfera, справка Apple. Почти все дают два пути: приложение и ручная настройка. В выдаче не видно, что вписывать в каждое поле и почему опасны «бесплатные настройки VPN» с чужих сайтов; а такие запросы у нас есть («ajustes de vpn gratis iphone», «kostenlose vpn einstellungen iphone»).

**Что сделал:** переписал страницу на 6 языках: прямой ответ в первом абзаце (он же description), 6 разделов (приложение или вручную; что вписать в поля; осторожно с чужими настройками; зачем iOS просит разрешение; автоподключение и недельный лимит; VPN не подключается), 6 шагов, таблица «приложение и ручная настройка», 7 FAQ. Мета en переписана. Убрал VLESS и рассуждения о стриминге (ru не трогал). Новые ссылки на страницу в «Читать дальше»: /vpn-not-connecting-iphone, /do-i-need-a-vpn, /ikev2-vpn-ios; раньше уже ссылались 7 гайдов и хаб. canonical, hreflang, sitemap, FAQPage, BreadcrumbList на месте. Дизайн не трогал; скриншоты 390 и 1440 px, тёмной темы нет.

**Заметки:** гайды с текстом в seo-landing.deep.*.ts (например, /vpn-not-connecting-iphone) всё ещё упоминают VLESS Reality, которого по blog-facts.md в приложении нет.

**После (проверить 2027-01-29):** —

## 2027-01-02 · /what-is-a-vpn (переписана, тема 5 очереди)

**Запросы:** en: what is a vpn, what does a vpn do · de: was ist vpn iphone, was bedeutet vpn beim iphone, vpn was ist das iphone · pt: o que é vpn, o que é vpn no celular, o que é vpn no iphone · fr: c'est quoi un vpn, qu'est ce que vpn sur iphone, à quoi sert un vpn · es: qué es una vpn, qué significa vpn en iphone · uk: що таке vpn

**До (28 дней, 2026-12-06…2027-01-02, все целевые страны вместе):**

| Страница | Клики | Показы | Позиция |
|---|---|---|---|
| /what-is-a-vpn | 0 | 0 | — |
| /de/what-is-a-vpn | 0 | 286 | 18.1 |
| /pt/what-is-a-vpn | 0 | 240 | 24.5 |
| /fr/what-is-a-vpn | 0 | 265 | 34.3 |
| /es/what-is-a-vpn | 0 | 0 | — |
| /uk/what-is-a-vpn | 0 | 5 | 28.4 |
| Итого | 0 | 796 | ~25.5 |

Все 6 URL в индексе. Испанские запросы «qué es / qué significa vpn en iphone» Google ведёт на /es/how-vpn-works и /es/do-i-need-a-vpn. Через 28 дней проверить, перешли ли они на эту страницу.

**Конкуренты (только по поисковой выдаче, сами сайты из сессии не открываются):** NordVPN, Surfshark и CyberGhost (отдельные статьи про VPN на iPhone и на телефоне), Cloudflare, Okta, Palo Alto, Xataka, Tecnoblog, Buscapé, Mac4Ever, heise, Macwelt. В выдаче не видно ответа человеку, который увидел слово «VPN» в настройках телефона: откуда оно там, что значит значок, включать ли и что делать с незнакомым VPN. У нас большая часть запросов именно такая («was bedeutet vpn beim iphone», «o que significa vpn no iphone»).

**Что сделал:** переписал страницу на 6 языках: прямой ответ в первом абзаце (он же description), 6 разделов (что делает VPN; что значит VPN в настройках телефона; включать или нет; чего VPN не делает; приложение, рабочий VPN и расширение; сколько стоит и что значит «бесплатно»), 6 шагов, таблица «кто что видит без VPN и с VPN», 7 FAQ. Запись в seo-landing.serp.ts удалена, title берётся из H1. Убрал VLESS Reality и слова про фильтрующие сети (ru не трогал). Новые ссылки на страницу в «Читать дальше»: /vpn-vs-proxy, /what-is-kill-switch-vpn, /vpn-for-banking-apps; раньше уже ссылались /how-vpn-works, /do-i-need-a-vpn, /vpn-for-beginners и хаб. canonical, hreflang, sitemap, FAQPage, BreadcrumbList на месте. Дизайн не трогал; скриншоты 390 и 1440 px, тёмной темы нет.

**После (проверить 2027-01-30):** —
