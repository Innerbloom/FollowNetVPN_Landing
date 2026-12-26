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
