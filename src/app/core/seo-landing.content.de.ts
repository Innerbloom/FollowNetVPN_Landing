import type { LandingContent } from './seo-landing.content';
import type { CoreLandingSlug } from './seo-landing.slugs';

const CTA = 'Im App Store laden';

export const DE: Record<CoreLandingSlug, LandingContent> = {
  'vpn-for-iphone': {
    h1: 'VPN für iPhone: was es bringt und wie Sie es nutzen',
    lead:
      'Ein VPN auf dem iPhone verschlüsselt den Datenverkehr aller Apps im WLAN und im Mobilfunknetz. App laden, VPN einmal erlauben, auf Verbinden tippen.',
    sections: [
      {
        title: 'Was ein VPN auf dem iPhone macht',
        body:
          'Mit aktivem VPN schickt Ihr iPhone den gesamten Datenverkehr verschlüsselt an einen VPN-Server. Das WLAN im Café, Hotel oder am Flughafen und Ihr Mobilfunkanbieter sehen nur, dass eine VPN-Verbindung besteht, nicht welche Websites und Apps Sie öffnen. Websites sehen die IP-Adresse des Servers statt Ihrer eigenen. Das gilt für alle Apps, nicht nur für Safari.',
        image: 'connect',
        imageCaption: 'Ein Tipp auf Verbinden schaltet das VPN ein.',
      },
      {
        title: 'Was ein VPN nicht kann',
        body:
          'Ein VPN schützt nicht vor Phishing, Schadsoftware oder Betrugsnachrichten. Es versteckt Sie auch nicht vor Diensten, bei denen Sie angemeldet sind: Google, Instagram oder Ihre Bank wissen weiterhin, dass Sie es sind. Nutzen Sie es für Privatsphäre in fremden Netzen und halten Sie iOS aktuell.',
      },
      {
        title: 'Hat das iPhone ein eingebautes VPN?',
        body:
          'Keines, das sofort funktioniert. iOS bringt unter Einstellungen → Allgemein → VPN und Geräteverwaltung einen VPN-Client für IKEv2, IPSec und L2TP mit, aber dafür brauchen Sie Serveradresse und Zugangsdaten, meist vom Arbeitgeber. Auch iCloud Privat-Relay ist kein VPN: Es gehört zu iCloud+, schützt vor allem Safari, und ein Serverland können Sie nicht wählen. Für alle Apps und freie Serverwahl brauchen Sie eine VPN-App.',
      },
      {
        title: 'VPN an oder aus: so sehen Sie es',
        body:
          'Ist das VPN verbunden, erscheint in der Statusleiste ein VPN-Symbol; auf iPhones mit Face ID sehen Sie es im Kontrollzentrum, wenn Sie von rechts oben nach unten wischen. Nach der Installation einer VPN-App gibt es außerdem einen VPN-Schalter in den Einstellungen. Zum Ausschalten tippen Sie in der App auf Trennen oder legen diesen Schalter um. Alte Profile löschen Sie unter Einstellungen → Allgemein → VPN und Geräteverwaltung.',
      },
      {
        title: 'FollowNet auf dem iPhone',
        body:
          'FollowNet startet mit dem Protokoll Smart: Es wählt eine funktionierende Option für das aktuelle Netz und wechselt, wenn ein Verbindungsversuch scheitert. Unter Einstellungen → VPN-Protokoll können Sie auch IKEv2, WireGuard, AmneziaWG oder Hysteria2 wählen. Einstellungen → Automatisch verbinden schaltet das VPN im WLAN, im Mobilfunk oder immer von selbst ein, und Einstellungen → Kill Switch blockiert das Internet, wenn das VPN unerwartet abbricht. Dazu kommen ein Widget für den Home-Bildschirm, ein Schalter im Kontrollzentrum und Apple Kurzbefehle.',
        image: 'autoconnect',
        imageCaption: 'Automatisch verbinden schaltet das VPN im WLAN ein.',
      },
      {
        title: 'Free und Premium',
        body:
          'Free bietet die Basis-Server und ein Wochenvolumen, das jeden Montag neu startet. So testen Sie FollowNet zuerst in Ihren eigenen Netzen. Premium schaltet alle Server frei und hebt das Wochenlimit auf, für bis zu 5 Geräte. Ein Konto gilt auf iPhone, iPad, Mac und Android, und im Gastmodus starten Sie ganz ohne Konto.',
      },
    ],
    steps: {
      title: 'So schalten Sie ein VPN auf dem iPhone ein',
      items: [
        'Laden Sie FollowNet im App Store.',
        'Öffnen Sie die App und starten Sie als Gast oder melden Sie sich mit Apple, Google oder einem Einmalcode per E-Mail an.',
        'Tippen Sie auf Verbinden, wählen Sie Erlauben, wenn iOS VPN-Konfigurationen hinzufügen möchte, und bestätigen Sie mit Face ID, Touch ID oder Code.',
        'Prüfen Sie das VPN-Symbol in der Statusleiste oder im Kontrollzentrum.',
        'Stellen Sie Einstellungen → Automatisch verbinden auf Nur WLAN und schalten Sie Einstellungen → Kill Switch ein.',
      ],
    },
    table: {
      title: 'VPN-Optionen auf dem iPhone im Vergleich',
      head: ['Option', 'Was geschützt ist', 'Gut zu wissen'],
      rows: [
        ['VPN-App wie FollowNet', 'Alle Apps, im WLAN und Mobilfunk', 'Server frei wählbar; Free hat ein Wochenlimit'],
        ['iCloud Privat-Relay', 'Vor allem Safari', 'Braucht iCloud+; kein Serverland wählbar'],
        ['VPN von Hand in den iOS-Einstellungen', 'Alle Apps', 'Braucht Server und Zugangsdaten, meist vom Arbeitgeber'],
        ['Kein VPN', 'Nichts zusätzlich', 'HTTPS verbirgt Inhalte, aber das Netz sieht, welche Websites Sie besuchen'],
      ],
    },
    bullets: [
      'Ein VPN verschlüsselt alle Apps, im WLAN und im Mobilfunk',
      'iOS hat einen VPN-Client, aber keinen VPN-Dienst',
      'iCloud Privat-Relay schützt vor allem Safari',
      'Das VPN-Symbol zeigt, dass die Verbindung steht',
      'Automatisch verbinden und Kill Switch schützen ohne Nachdenken',
    ],
    cta: CTA,
    faq: [
      { q: 'Hat das iPhone ein kostenloses VPN eingebaut?', a: 'Nein. iOS kann sich mit einem vorhandenen VPN-Server verbinden, bringt aber keinen mit. iCloud Privat-Relay ist eine kostenpflichtige iCloud+-Funktion für Safari, kein vollständiges VPN.' },
      { q: 'Gibt es ein kostenloses VPN fürs iPhone?', a: 'Ja. FollowNet hat einen Free-Tarif mit Basis-Servern und einem Wochenvolumen, das jeden Montag neu startet. Premium hebt das Limit auf.' },
      { q: 'Sollte das VPN immer an sein?', a: 'In öffentlichen und fremden WLANs ja. Einstellungen → Automatisch verbinden erledigt das für Sie. Macht eine Website Probleme, leiten Sie sie unter Einstellungen → Split Tunneling am VPN vorbei.' },
      { q: 'Verbraucht ein VPN mehr Akku?', a: 'Etwas, weil verschlüsselt wird. WireGuard ist sparsam, und mit Automatisch verbinden auf Nur WLAN bleibt das VPN aus, wenn Sie es nicht brauchen.' },
      { q: 'Wie prüfe ich, ob das VPN funktioniert?', a: 'Achten Sie auf das VPN-Symbol und öffnen Sie dann die IP-Check-Seite auf dieser Website: Sie sollte den Standort des VPN-Servers zeigen, nicht Ihren eigenen.' },
      { q: 'Wie schalte ich das VPN auf dem iPhone aus?', a: 'Tippen Sie in der App auf Trennen oder nutzen Sie den VPN-Schalter in den Einstellungen. Nach manuellem Trennen funktioniert das Internet normal; der Kill Switch greift nur, wenn das VPN von selbst abbricht.' },
      { q: 'Funktioniert FollowNet auf iPad und Mac?', a: 'Ja. Ein Konto gilt auf iPhone, iPad, Mac und Android. Premium deckt bis zu 5 Geräte ab.' },
    ],
  },
  'wireguard-vpn-ios': {
    h1: 'WireGuard VPN für iOS — schnell und modern',
    lead:
      'FollowNet bringt natives WireGuard auf iPhone und iPad, dazu AmneziaWG und weitere Protokolle, wenn Netze Standard-VPNs blockieren. Smart Connect kann für Sie wechseln, damit Sie verbunden bleiben, ohne zu raten.',
    sections: [
      {
        title: 'Warum WireGuard auf iOS?',
        body:
          'WireGuard ist schlank, nutzt moderne Kryptografie und hat meist eine geringere Latenz als ältere VPN-Protokolle. Auf iPhone und iPad ist es in ruhigen Netzen eine starke Voreinstellung für Surfen, Messenger, Videoanrufe und viele Streaming- oder Gaming-Sitzungen.',
      },
      {
        title: 'So aktivieren Sie WireGuard in FollowNet',
        body:
          'Öffnen Sie Einstellungen → Protokoll und wählen Sie WireGuard — oder lassen Sie Smart Connect an, damit FollowNet WireGuard wählt, wenn es passt. Prüfen Sie nach dem Verbinden das aktive Protokoll in der App und starten Sie den Speed Test im selben WLAN oder LTE, um echte Werte zu vergleichen.',
      },
      {
        title: 'Wenn WireGuard blockiert oder gedrosselt wird',
        body:
          'Manche Internetanbieter, Hotels und Reise-SIMs erkennen oder bremsen WireGuard. FollowNet kann je nach Tarif und Netz auf AmneziaWG, Hysteria2, VLESS Reality oder IKEv2 ausweichen — manuell oder über Smart Connect (und mit dem Profil „Restricted“, wenn Sie diese Kette standardmäßig wollen).',
      },
      {
        title: 'WireGuard im Vergleich zu anderen FollowNet-Protokollen',
        body:
          'In offenen Netzen ist WireGuard oft am schnellsten. IKEv2 verbindet sich beim Wechsel zwischen Funkzellen oft sanfter neu. AmneziaWG und Hysteria2 helfen, wenn das Netz klassische Tunnel ausbremst. Kein Protokoll gewinnt überall — messen Sie auf Ihrer Strecke.',
      },
      {
        title: 'Free mit Wochenvolumen oder Premium',
        body:
          'WireGuard steht im kostenlosen Wochenvolumen zur Verfügung, damit Sie Tempo und Zuverlässigkeit testen können. Premium hebt die Datenbegrenzung auf und schaltet die Standorte des aktuellen Premium-Tarifs frei, die in der App angezeigt werden. Server-Zahlen erfinden wir hier nicht.',
      },
    ],
    bullets: [
      'Natives WireGuard über die iOS Network Extension',
      'WireGuard manuell oder automatische Auswahl per Smart Connect',
      'Ausweichoptionen bei Bedarf: IKEv2, AmneziaWG, Hysteria2',
      'Standorte stehen in der App — nicht aufgebläht auf dieser Seite',
      'Funktioniert im Free-Wochenvolumen; Premium für unbegrenzte Nutzung',
    ],
    cta: 'FollowNet im App Store laden',
    faq: [
      { q: 'Ist WireGuard auf dem iPhone sicher?', a: 'WireGuard basiert auf einem modernen kryptografischen Design. FollowNet betreibt es wie andere App-Store-VPNs über Apples Network-Extension-Framework.' },
      { q: 'Kann ich nur WireGuard erzwingen?', a: 'Ja. Öffnen Sie Einstellungen → Protokoll und wählen Sie WireGuard. Nutzen Sie Smart Connect, wenn Sie lieber eine automatische Auswahl möchten.' },
      { q: 'Was tun, wenn WireGuard nicht verbindet?', a: 'Probieren Sie Smart Connect, wechseln Sie zu AmneziaWG, IKEv2 oder Hysteria2, wählen Sie einen anderen Standort aus der App und testen Sie erneut mit dem Speed Test.' },
      { q: 'Unterstützt FollowNet Split-Tunneling auf iOS?', a: 'Ja. Unter Einstellungen → Split Tunneling schickst du nur gewählte Websites und Dienste durchs VPN oder nimmst sie aus. Regeln gelten für Websites und Adressen, nicht für einzelne Apps.' },
    ],
  },
  'free-vpn-iphone': {
    h1: 'Kostenloses VPN fürs iPhone: Einrichtung und Grenzen',
    lead:
      'FollowNet ist ein kostenloses VPN fürs iPhone: Basis-Server und ein Wochenlimit, das jeden Montag neu startet. App laden, als Gast starten, verbinden.',
    sections: [
      {
        title: 'Gibt es ein wirklich kostenloses VPN fürs iPhone?',
        body:
          'Ja, aber nicht in iOS selbst: Das iPhone kann sich mit einem VPN-Server verbinden, bringt aber keinen mit. Im App Store bedeutet „gratis“ eines von drei Dingen. Ein kostenloser Tarif mit Grenzen, den zahlende Kunden mitfinanzieren. Eine App, die von Werbung oder von Ihren Daten lebt. Oder ein Probeabo, das später Geld kostet. Suchen Sie nach der ersten Art. FollowNet Free gehört dazu.',
      },
      {
        title: 'Gratis-Tarif oder Probeabo? Vor dem Tippen prüfen',
        body:
          'Ein Gratis-Tarif läuft nicht ab und bucht nie etwas ab. Bei einem Probeabo bestätigen Sie im App Store ein Abonnement, und Apple verlängert es automatisch, wenn Sie nicht mindestens 24 Stunden vor Ablauf kündigen. Steht auf dem ersten Bildschirm ein Preis „nach 3 Tagen“ oder „nach 7 Tagen“, ist es ein Probeabo. Alle Abos sehen und kündigen Sie unter Einstellungen → Ihr Name → Abonnements. Die App zu löschen reicht dafür nicht.',
      },
      {
        title: 'Was FollowNet Free auf dem iPhone bietet',
        body:
          'Sie bekommen die Basis-Server und ein wöchentliches Datenvolumen, das jeden Montag neu startet. Das VPN schützt alle Apps auf dem iPhone, nicht nur Safari, im WLAN und im Mobilfunk. Im Gastmodus starten Sie ohne Konto. Premium öffnet alle Server, hebt das Wochenlimit auf und gilt für bis zu 5 Geräte. Ist das Volumen mitten in der Woche weg, warten Sie bis Montag oder wechseln zu Premium.',
        image: 'servers',
        imageCaption: '„Optimaler Standort“ wählt den Server mit dem niedrigsten Ping.',
      },
      {
        title: 'Kostenlose VPN-Einstellungen: Muss ich etwas eintragen?',
        body:
          'Nein. Mit einer App erlauben Sie die VPN-Konfiguration einmal, den Rest trägt iOS ein. Das Formular unter Einstellungen → Allgemein → VPN und Geräteverwaltung ist für Leute gedacht, die schon Serveradresse und Zugangsdaten haben, meist vom Arbeitgeber. Vorsicht bei Websites, die kostenlose Serveradressen, Passwörter oder Konfigurationsprofile verteilen: Sie wissen nicht, wer den Server betreibt, und Ihr gesamter Datenverkehr liefe darüber.',
      },
      {
        title: 'So reicht das Wochenlimit länger',
        body:
          'Nutzen Sie das VPN dort, wo es am meisten bringt: im Café, im Hotel, am Flughafen und in anderen fremden WLANs. Stellen Sie Einstellungen → Automatisch verbinden auf Nur WLAN, dann verbraucht der Mobilfunk kein Volumen. iOS-Updates, Cloud-Backups und lange Videos laden Sie besser ohne VPN. Websites, die keinen Schutz brauchen, leiten Sie unter Einstellungen → Split Tunneling am VPN vorbei.',
        image: 'autoconnect',
        imageCaption: '„Automatisch verbinden“ legt fest, wann sich das VPN einschaltet.',
      },
      {
        title: 'So prüfen Sie ein Gratis-VPN im App Store',
        body:
          'Öffnen Sie die Seite der App und scrollen Sie nach unten. Der Entwicklername sollte zu einer echten Website führen, und unter App-Datenschutz steht, welche Daten die App nach eigenen Angaben erfasst. Bei den In-App-Käufen sehen Sie, was kostet und ob ein Probeabo dabei ist. Lesen Sie dann die Datenschutzerklärung: Sie sollte klar sagen, was gespeichert wird. Verspricht eine App alles gratis, ohne Limit, Werbung und Bezahltarif, fragen Sie sich, wer die Server bezahlt.',
      },
    ],
    steps: {
      title: 'Kostenloses VPN auf dem iPhone einrichten',
      items: [
        'Laden Sie FollowNet im App Store.',
        'Öffnen Sie die App und starten Sie als Gast oder melden Sie sich mit Apple, Google oder einem Einmalcode per E-Mail an.',
        'Tippen Sie auf Verbinden und dann auf Erlauben, wenn iOS VPN-Konfigurationen hinzufügen möchte. Bestätigen Sie mit Face ID, Touch ID oder Code.',
        'Achten Sie auf das VPN-Symbol in der Statusleiste oder im Kontrollzentrum.',
        'Stellen Sie Einstellungen → Automatisch verbinden auf Nur WLAN, um Ihr Wochenvolumen zu schonen.',
      ],
    },
    table: {
      title: 'Was „kostenlos“ beim iPhone-VPN heißt',
      head: ['Art', 'Womit Sie zahlen', 'Gut zu wissen'],
      rows: [
        ['Gratis-Tarif mit Grenzen, wie FollowNet Free', 'Limit bei Daten, Servern oder Geräten', 'Läuft nicht ab; zahlende Kunden tragen die Kosten'],
        ['Gratis-App mit Werbung', 'Aufmerksamkeit, manchmal Daten', 'Erst App-Datenschutz und Datenschutzerklärung lesen'],
        ['Probeabo', 'Abo nach wenigen Tagen', 'Verlängert sich, wenn Sie nicht rechtzeitig kündigen'],
        ['Browser mit eingebautem VPN', 'Meist ein Datenlimit', 'Schützt nur diesen Browser, keine anderen Apps'],
        ['Gratis-Server von einer Website', 'Vertrauen in Unbekannte', 'Ihr Verkehr läuft über deren Server; besser lassen'],
      ],
    },
    bullets: [
      'Gratis-Tarif ohne Ablaufdatum, kein Probeabo',
      'Wochenlimit, das jeden Montag neu startet',
      'Schützt alle Apps, im WLAN und im Mobilfunk',
      'Nichts einzutragen: VPN einmal erlauben',
      'Gastmodus: Start ohne Konto',
    ],
    cta: CTA,
    faq: [
      { q: 'Hat das iPhone ein kostenloses VPN eingebaut?', a: 'Nein. iOS hat Einstellungen für einen VPN-Server, den Sie schon haben, aber keinen eigenen Server. iCloud Privat-Relay gehört zum kostenpflichtigen iCloud+ und schützt vor allem Safari.' },
      { q: 'Ist FollowNet dauerhaft kostenlos oder nur zum Testen?', a: 'Free ist ein Tarif, kein Probeabo. Er hat ein Wochenlimit, das jeden Montag neu startet, und wird nicht von selbst zum Abo.' },
      { q: 'Welches kostenlose iPhone-VPN hat kein Datenlimit?', a: 'Einige Anbieter haben Gratis-Tarife ohne Datenlimit und begrenzen dafür etwas anderes, etwa die Serverwahl oder die Zahl der Geräte. FollowNet Free bietet Basis-Server mit Wochenlimit. Nehmen Sie die Grenze, die Sie am wenigsten stört.' },
      { q: 'Ist ein kostenloses VPN auf dem iPhone sicher?', a: 'Das hängt vom Betreiber ab. Prüfen Sie Entwickler, App-Datenschutz und Datenschutzerklärung. Ein VPN verschlüsselt den Verkehr bis zu seinem Server, hält aber weder Phishing noch Schadsoftware auf.' },
      { q: 'Was passiert, wenn das Gratis-Volumen verbraucht ist?', a: 'Am Montag gibt es neues Volumen. Brauchen Sie das VPN früher, hebt Premium das Wochenlimit auf.' },
      { q: 'Gilt das kostenlose VPN auch fürs iPad?', a: 'Ja. Die App läuft auf iPhone und iPad, und dasselbe Konto gilt auch auf Mac und Android.' },
      { q: 'Wie entferne ich ein Gratis-VPN vom iPhone?', a: 'Löschen Sie die App und sehen Sie unter Einstellungen → Allgemein → VPN und Geräteverwaltung nach, ob ein Profil übrig ist. Ein Probeabo kündigen Sie separat unter Abonnements.' },
    ],
  },
  'vpn-for-ipad': {
    h1: 'VPN für iPad: einrichten und kostenlos nutzen',
    lead:
      'Ein VPN fürs iPad verschlüsselt den Datenverkehr aller Apps, im WLAN und mobil. FollowNet laden, VPN einmal erlauben, verbinden. Es gibt einen Gratis-Tarif.',
    sections: [
      {
        title: 'Was ein VPN auf dem iPad macht',
        body:
          'Es schickt alles, was Ihr iPad lädt und sendet, durch einen verschlüsselten Tunnel zu einem VPN-Server. Wer das WLAN im Café oder Hotel betreibt, sieht nur, dass Sie ein VPN nutzen, aber nicht, welche Seiten und Apps Sie öffnen. Websites sehen die IP-Adresse des Servers statt Ihrer eigenen. Das VPN läuft auf Systemebene und schützt Safari, Mail, Spiele und Messenger zugleich, auch wenn zwei Apps in Split View oder Stage Manager nebeneinander laufen.',
        image: 'connect',
        imageCaption: 'Ein Tippen auf „Verbinden“ schaltet das VPN ein.',
      },
      {
        title: 'WLAN, SIM oder iPhone-Hotspot: Was ist geschützt?',
        body:
          'Ein iPad nur mit WLAN ist in jedem Netz geschützt, in dem Sie sich anmelden. Ein iPad mit Mobilfunk ist es auch unterwegs. Überraschend ist der Hotspot: Geht das iPad über Ihr iPhone online, schützt ein VPN auf dem iPhone das iPad normalerweise nicht mit. Das Telefon schützt seine eigenen Apps und leitet den Verkehr des iPads am Tunnel vorbei. Schalten Sie das VPN deshalb auf dem iPad selbst ein. Dasselbe FollowNet-Konto gilt auf beiden Geräten.',
      },
      {
        title: 'Hat das iPad ein eingebautes VPN?',
        body:
          'Die Einstellungen ja, den Dienst nein. Unter Einstellungen → Allgemein → VPN und Geräteverwaltung tragen Sie Serveradresse und Zugangsdaten ein, die Sie meist von Arbeitgeber, Schule oder Uni bekommen. Einen eigenen Server bringt iPadOS nicht mit. Auch iCloud Privat-Relay ist kein vollständiges VPN: Es gehört zum kostenpflichtigen iCloud+, schützt vor allem Safari, und ein Serverland können Sie nicht wählen. Für alle Apps brauchen Sie eine VPN-App.',
      },
      {
        title: 'Kostenloses VPN auf dem iPad: So reicht das Wochenlimit',
        body:
          'FollowNet Free bietet die Basis-Server und ein wöchentliches Datenvolumen, das jeden Montag neu startet. Auf dem iPad ist es oft schneller verbraucht als auf dem Handy, weil man dort Videos schaut und große Dateien lädt. Hat Ihr iPad keine SIM, schaltet „Nur WLAN“ unter Einstellungen → Automatisch verbinden das VPN auch zu Hause ein. Sparsamer ist es, die Automatik auszulassen und in fremden WLANs selbst auf „Verbinden“ zu tippen. Premium hebt das Limit auf.',
        image: 'autoconnect',
        imageCaption: '„Automatisch verbinden“ legt fest, wann sich das VPN einschaltet.',
      },
      {
        title: 'Woran Sie eine gute VPN-App fürs iPad erkennen',
        body:
          'Schauen Sie zuerst in den App Store. Dort sollten das iPad unter Kompatibilität, ein Entwickler mit echter Website und unter App-Datenschutz die erfassten Daten stehen. Prüfen Sie, ob „gratis“ einen Tarif meint oder ein Probeabo, das später Geld kostet. Testen Sie die App dann in Ihren eigenen Netzen: Wie schnell verbindet sie sich, laufen Videoanrufe flüssig, ist die Verbindung nach dem Aufwecken des iPads wieder da? Dafür reicht ein Gratis-Tarif.',
      },
      {
        title: 'iPad: VPN verbindet nicht?',
        body:
          'Prüfen Sie zuerst das Internet ohne VPN. In Hotels und am Flughafen müssen Sie oft erst auf einer Anmeldeseite die Bedingungen bestätigen. Achten Sie dann darauf, dass nur eine VPN-App aktiv ist, denn iPadOS nutzt immer nur eine. Stellen Sie in FollowNet Einstellungen → VPN-Protokoll auf Smart, damit die App ein anderes Protokoll versuchen kann, und wählen Sie einen anderen Server. Hilft das nicht, starten Sie das iPad neu und aktualisieren Sie die App.',
        image: 'servers',
        imageCaption: '„Optimaler Standort“ wählt den Server mit dem niedrigsten Ping.',
      },
    ],
    steps: {
      title: 'VPN auf dem iPad einrichten: Schritt für Schritt',
      items: [
        'Laden Sie FollowNet im App Store. Es ist dieselbe App wie auf dem iPhone.',
        'Öffnen Sie die App und starten Sie als Gast oder melden Sie sich mit Apple, Google oder einem Einmalcode per E-Mail an.',
        'Tippen Sie auf Verbinden und dann auf Erlauben, wenn iPadOS VPN-Konfigurationen hinzufügen möchte.',
        'Bestätigen Sie mit Face ID, Touch ID oder Code.',
        'Achten Sie auf das VPN-Symbol in der Statusleiste oder im Kontrollzentrum.',
        'Schalten Sie Einstellungen → Kill Switch ein, wenn bei einem VPN-Abbruch keine Daten fließen sollen.',
      ],
    },
    table: {
      title: 'VPN auf dem iPad: Möglichkeiten im Vergleich',
      head: ['Möglichkeit', 'Was geschützt ist', 'Gut zu wissen'],
      rows: [
        ['VPN-App wie FollowNet', 'Alle Apps auf dem iPad', 'Einmal erlauben, dann genügt ein Tippen'],
        ['Manuell in den Einstellungen', 'Alle Apps auf dem iPad', 'Serveradresse und Zugangsdaten nötig'],
        ['iCloud Privat-Relay', 'Vor allem Safari', 'Braucht iCloud+; kein Serverland wählbar'],
        ['Browser mit eingebautem VPN', 'Nur dieser Browser', 'Mail, Spiele und andere Apps bleiben außen vor'],
        ['VPN auf dem iPhone, das den Hotspot stellt', 'Das iPhone, normalerweise nicht das iPad', 'VPN auch auf dem iPad einschalten'],
      ],
    },
    bullets: [
      'Eine App für iPhone und iPad',
      'Schützt alle Apps, nicht nur Safari',
      'Für iPads mit WLAN und mit Mobilfunk',
      'Am iPhone-Hotspot: VPN auf dem iPad einschalten',
      'Gratis-Tarif mit Wochenlimit, das montags neu startet',
    ],
    cta: CTA,
    faq: [
      { q: 'Brauche ich ein VPN auf dem iPad?', a: 'Am meisten bringt es in fremden WLANs: im Café, im Hotel, am Flughafen, an der Uni. Zu Hause sieht Ihr Internetanbieter nicht mehr, welche Seiten Sie öffnen. Gegen Phishing, Schadsoftware oder Tracking durch angemeldete Konten hilft es nicht.' },
      { q: 'Gibt es ein kostenloses VPN fürs iPad?', a: 'Ja. FollowNet Free läuft auf dem iPad mit Basis-Servern und einem Wochenlimit, das jeden Montag neu startet. Es ist ein Tarif, kein Probeabo.' },
      { q: 'Brauche ich fürs iPad eine eigene App oder ein eigenes Konto?', a: 'Nein. Dieselbe App aus dem App Store läuft auf iPhone und iPad, und ein Konto gilt auch auf Mac und Android. Premium deckt bis zu 5 Geräte ab.' },
      { q: 'Schützt das VPN auf dem iPhone auch mein iPad?', a: 'Nein. Jedes Gerät braucht seine eigene Verbindung, normalerweise auch dann, wenn das iPad den Hotspot des iPhones nutzt.' },
      { q: 'Darf ich ein VPN auf dem Schul- oder Firmen-iPad nutzen?', a: 'Fragen Sie zuerst die Administration. Verwaltete iPads können neue Apps und VPN-Einstellungen sperren oder haben schon ein VPN der Organisation.' },
      { q: 'Können einzelne Websites am VPN vorbeilaufen?', a: 'Ja. Unter Einstellungen → Split Tunneling legen Sie auf dem iPad fest, welche Websites außerhalb des VPN bleiben. Das spart auch Wochenvolumen.' },
      { q: 'Wie schalte ich das VPN auf dem iPad aus oder entferne es?', a: 'Tippen Sie in der App auf „Trennen“. Zum Entfernen löschen Sie die App und sehen unter Einstellungen → Allgemein → VPN und Geräteverwaltung nach, ob ein Profil übrig ist.' },
    ],
  },
  'ikev2-vpn-ios': {
    h1: 'IKEv2 VPN für iOS — stabil im Mobilfunknetz',
    lead:
      'IKEv2 ist ein bewährtes VPN-Protokoll für iPhone und iPad: schnelles Wiederverbinden beim Wechsel zwischen WLAN und Mobilfunk. FollowNet unterstützt IKEv2 neben WireGuard, AmneziaWG und Smart Connect.',
    sections: [
      { title: 'Wann IKEv2 auf iOS die richtige Wahl ist', body: 'IKEv2 kommt gut mit Netzwechseln zurecht — auf dem Arbeitsweg, im Aufzug oder beim Wechsel zwischen LTE und WLAN. Es ist eine solide Wahl, wenn WireGuard bei Ihrem Anbieter gedrosselt oder blockiert wird.' },
      { title: 'IKEv2 in FollowNet', body: 'Wählen Sie IKEv2 manuell unter Einstellungen → Protokoll oder nutzen Sie Smart Connect. Die App zeigt, welche Kombinationen aus Protokoll und Server aktuell verfügbar sind.' },
    ],
    bullets: ['Stabiles Wiederverbinden beim Zellwechsel', 'In Free und Premium verfügbar', 'Funktioniert mit automatischem Verbinden und eigenem DNS', 'Smart Connect kann IKEv2 automatisch wählen'],
    cta: CTA,
    faq: [
      { q: 'Ist IKEv2 auf dem iPhone sicher?', a: 'Richtig konfiguriert nutzt IKEv2 starke Verschlüsselung. FollowNet setzt es innerhalb von Apples VPN-Framework um.' },
      { q: 'IKEv2 oder WireGuard auf iOS?', a: 'WireGuard ist oft schneller; IKEv2 kann in manchen Mobilfunknetzen stabiler sein. Smart Connect probiert beide.' },
      { q: 'Wie aktiviere ich IKEv2?', a: 'Einstellungen → Protokoll → IKEv2 oder Smart Connect für die automatische Auswahl einschalten.' },
    ],
  },
  'vpn-for-wifi': {
    h1: 'VPN für öffentliches WLAN auf dem iPhone — verschlüsselt bleiben',
    lead:
      'Cafés, Flughäfen, Hotels und Gästenetze sind bequem, aber riskant. FollowNet verschlüsselt den Datenverkehr von iPhone und iPad bis zum VPN-Server in WLANs, denen Sie nicht ganz trauen — im Free-Wochenvolumen oder unbegrenzt mit Premium.',
    sections: [
      {
        title: 'Risiken in offenen und Gäste-WLANs',
        body:
          'Geteilte Hotspots können unverschlüsselten Datenverkehr für andere im selben Netz sichtbar machen. Auch passwortgeschützte Gästenetze werden manchmal von nicht vertrauenswürdigen Betreibern geführt. Ein VPN verschlüsselt den Weg zwischen Gerät und VPN-Server; einen bösartigen Hotspot macht es allein nicht „sicher“, und vor Phishing schützt es nicht.',
      },
      {
        title: 'Empfohlene Einrichtung für öffentliches WLAN',
        body:
          'Treten Sie dem Netz bei, erledigen Sie zuerst die Anmeldung im Captive Portal und verbinden Sie dann FollowNet. In unbekannten Netzen ist Smart Connect die beste Wahl. Aktivieren Sie automatisches Verbinden „Nur WLAN“, wenn der Tunnel starten soll, sobald Sie Ihre vertrauten Heimnetze verlassen.',
      },
      {
        title: 'Automatisches Verbinden im Alltag',
        body:
          'Die Modi für automatisches Verbinden (Nur WLAN, Nur LTE, Immer oder Aus) legen fest, wann das VPN startet. Kombinieren Sie das mit einem Widget auf dem Home-Bildschirm, um nach dem Hinsetzen im Café zu sehen, ob der Tunnel steht — Status zuerst, kein Marketing-Dashboard.',
      },
      {
        title: 'Tempo und Captive Portals',
        body:
          'Etwas Overhead ist im Hotel-WLAN normal. Nutzen Sie den Speed Test und einen näheren Standort aus der App. Scheitert WireGuard nach der Portal-Anmeldung, probieren Sie Smart Connect oder AmneziaWG/Hysteria2. Bandbreite, die der Hotspot nicht hat, kann ein VPN nicht herbeizaubern.',
      },
      {
        title: 'Free-Wochenvolumen oder Premium im WLAN',
        body:
          'Free verschlüsselt Sitzungen im öffentlichen WLAN im Rahmen des Wochenvolumens — genug für Reisetage und Arbeit im Café. Ganztägiges Streaming oder große Uploads im Hotel-WLAN brauchen meist Premium. Welche Standorte jeder Tarif bietet, steht in der App.',
      },
    ],
    bullets: [
      'Datenverkehr im Café-, Flughafen-, Hotel- und Gäste-WLAN verschlüsseln',
      'Erst Captive-Portal-Anmeldung, dann VPN verbinden',
      'Automatisches Verbinden im WLAN, damit Sie es nicht vergessen',
      'Smart Connect für gefilterte oder schwierige Hotspots',
      'Free-Wochenvolumen oder Premium für unbegrenzte Sitzungen',
    ],
    cta: CTA,
    faq: [
      { q: 'Brauche ich ein VPN im Heim-WLAN?', a: 'Heimnetze sind meist sicherer. Nutzen Sie ein VPN, wenn Sie mehr Privatsphäre gegenüber Ihrem Internetanbieter möchten oder das Netz mit Gästen teilen.' },
      { q: 'Macht ein VPN das Hotel-WLAN langsamer?', a: 'Etwas Overhead ist normal. Nutzen Sie den Speed Test und einen näheren Server aus der App für bessere Werte.' },
      { q: 'Funktioniert FollowNet auf Captive-Portal-Anmeldeseiten?', a: 'Verbinden Sie das VPN in der Regel nach der Portal-Anmeldung und lassen Sie den Tunnel dann für den Rest der Sitzung aktiv.' },
      { q: 'Reicht Free für öffentliches WLAN?', a: 'Für kurze und mittlere Sitzungen im kostenlosen Wochenvolumen ja. Intensive ganztägige Nutzung braucht meist Premium.' },
    ],
  },
  'smart-connect-vpn': {
    h1: 'Smart Connect VPN — automatisches Protokoll für iOS',
    lead:
      'Smart Connect ist der adaptive Modus von FollowNet: Er nutzt, wenn verfügbar, den Netzwerkkontext und wählt zwischen WireGuard, IKEv2, AmneziaWG, Hysteria2 und VLESS Reality — mit Ausweichstufen und Prüfungen des Ausgangsverkehrs, damit Sie weniger manuell ausprobieren müssen.',
    sections: [
      {
        title: 'So funktioniert Smart Connect',
        body:
          'Steht das Protokoll auf Smart, berücksichtigt FollowNet Hinweise zu Region und Anbieter vom Server, wählt einen Start-Tunnel und kann eine Ausweichkette durchlaufen (oft Hysteria2 → VLESS Reality → AmneziaWG → WireGuard → IKEv2, ohne Optionen, die Ihre Server nicht anbieten). Sobald Sie online sind, zeigt die App, was aktiv ist. Unter Einstellungen → Protokoll können Sie jederzeit selbst wählen.',
      },
      {
        title: 'Warum VLESS Reality in der Kette ist',
        body:
          'Manche Anbieter erkennen oder bremsen klassisches WireGuard — und sogar AmneziaWG. VLESS mit REALITY-Tarnung ist ein weiterer Weg, wenn ein Tunnel als verbunden angezeigt wird, aber keinen echten Datenverkehr durchlässt. FollowNet prüft den Ausgangsverkehr, bevor die Sitzung als gesund gilt.',
      },
      {
        title: 'Wann Smart Connect an bleiben sollte',
        body:
          'Reisende, restriktive Anbieter, Hotel-Uplinks und Reise-SIMs sind die typischen Fälle. Nehmen Sie das Profil „Restricted“, wenn Sie Smart Connect plus automatisches Verbinden „Immer“ und den schnellsten Server möchten, ohne jedes Protokoll zu betreuen.',
      },
      {
        title: 'Wann Sie ein Protokoll manuell wählen',
        body:
          'Ist WireGuard zu Hause schon schnell, legen Sie es fest. Nutzen Sie den manuellen Modus für Vergleiche im Speed Test. In unbekannten Café-, Flughafen- oder ausländischen SIM-Netzen wechseln Sie zurück zu Smart Connect (oder Restricted).',
      },
      {
        title: 'Smart Connect, automatisches Verbinden und Profile',
        body:
          'Automatisches Verbinden entscheidet, wann das VPN startet (WLAN, LTE, Immer). Smart Connect entscheidet, welcher Protokollweg danach versucht wird. Netzwerkprofile bündeln beides plus DNS und Servermodus — Public Wi‑Fi legt WireGuard fest, Travel IKEv2, Restricted lässt Smart Connect voll arbeiten.',
      },
      {
        title: 'Grenzen sowie Free-Wochenvolumen und Premium',
        body:
          'Smart Connect erhöht den Komfort; eine Verbindung in jedem Netz garantiert es nicht, und an einem übersprungenen Captive Portal kommt es nicht vorbei. Free enthält Smart Connect im Rahmen des Wochenvolumens. Premium hebt die Datenbegrenzung auf und schaltet die Premium-Standorte frei, die für diesen Tarif in der App stehen.',
      },
    ],
    bullets: [
      'Automatische Wahl zwischen WireGuard, IKEv2, AmneziaWG, Hysteria2 und VLESS Reality',
      'Ausweichkette mit Prüfung des Ausgangsverkehrs — nicht nur ein grüner Status',
      'Kombinierbar mit automatischem Verbinden und Netzwerkprofilen (inkl. Restricted)',
      'Aktives Protokoll und aktiver Server nach dem Verbinden sichtbar',
      'Im Free-Wochenvolumen und in Premium verfügbar',
    ],
    cta: CTA,
    faq: [
      { q: 'Wie schalte ich Smart Connect ein?', a: 'Einstellungen → Protokoll → Smart (die Bezeichnung kann je nach App-Version abweichen). Oder wenden Sie das Profil „Restricted“ an.' },
      { q: 'Sehe ich, welches Protokoll Smart Connect gewählt hat?', a: 'Ja. Die App zeigt nach dem Verbinden das aktive Protokoll und den Server.' },
      { q: 'Nutzt Smart Connect VLESS Reality?', a: 'Ja, wenn das Protokoll für Ihre Sitzung verfügbar ist und Netzwerkkontext oder Ausweichstufen es nahelegen. Sie können VLESS auch manuell festlegen.' },
      { q: 'Garantiert Smart Connect überall Zugang?', a: 'Nein. Es verbessert die Chancen in schwierigen Netzen, setzt aber keine lokalen Gesetze, vollständigen Sperren oder defekten Hotspots außer Kraft.' },
    ],
  },
  'network-profiles-ios': {
    h1: 'Netzwerkprofile auf iOS — Smart, Public Wi‑Fi, Travel, Restricted',
    lead:
      'Ein FollowNet-Profil bündelt Protokoll, DNS, automatisches Verbinden und Servermodus, damit Café und Heim-WLAN nicht dieselben Voreinstellungen teilen. Die eingebauten Vorlagen entsprechen genau dem, was in der App steckt.',
    sections: [
      {
        title: 'Was ein Profil speichert',
        body:
          'Einstellungen → Netzwerkprofile setzt vier Regler auf einmal: bevorzugtes Protokoll (oder Smart), DNS-Vorlage, Modus für automatisches Verbinden und Servermodus (Schnellster / Zuletzt genutzt / Bestimmter). Wenden Sie ein Profil an, statt bei jedem neuen WLAN vier Menüs neu einzustellen.',
      },
      {
        title: 'Smart (Standard)',
        body:
          'Protokoll: Smart · DNS: System/Standard · Automatisch verbinden: Aus · Server: Zuletzt genutzt. Der Alltagsstart, wenn FollowNet den Tunnel wählen und sich wieder mit der letzten Stadt verbinden soll.',
      },
      {
        title: 'Public Wi‑Fi',
        body:
          'Protokoll: WireGuard · DNS: Quad9 · Automatisch verbinden: Nur WLAN · Server: Schnellster. Nach dem Captive Portal verschlüsseln Sie in geteilten Hotspots mit niedriger Latenz und einem datenschutzorientierten Resolver.',
      },
      {
        title: 'Travel',
        body:
          'Protokoll: IKEv2 · DNS: Cloudflare · Automatisch verbinden: Immer · Server: Schnellster. Abgestimmt auf Roaming und Wechsel zwischen LTE und Hotel-WLAN — langweilige Zuverlässigkeit statt neuester Protokolle.',
      },
      {
        title: 'Restricted und eigene Profile',
        body:
          'Restricted lässt das Protokoll auf Smart, DNS Quad9, automatisches Verbinden Immer, Server Schnellster — für Netze mit Deep Packet Inspection, in denen Smart Connect die ganze Kette (Hysteria2 / VLESS Reality / AmneziaWG / WireGuard / IKEv2) nutzen soll. Legen Sie ein eigenes Profil an, wenn ein Hotel nur mit festem Protokoll, DNS und bestimmter Stadt funktioniert.',
      },
    ],
    bullets: [
      'Vier eingebaute Vorlagen mit festem Protokoll / DNS / automatischem Verbinden / Servermodus',
      'Restricted = Smart + Immer + Schnellster für feindliche Netze',
      'Eigene Profile für Hotel- oder Büro-Rezepte, die Sie schon getestet haben',
      'Dieselben Werkzeuge in Free mit Wochenvolumen und in Premium',
      'Kombinierbar mit dem Kurzbefehl „Profil anwenden“',
    ],
    cta: CTA,
    faq: [
      { q: 'Wo finde ich die Netzwerkprofile?', a: 'In der FollowNet-App für iOS: Einstellungen → Netzwerkprofile (und im Profilmenü auf dem Hauptbildschirm).' },
      { q: 'Nutzt Restricted VLESS?', a: 'Restricted lässt das Protokoll auf Smart, sodass Smart Connect bis zu VLESS Reality wechseln kann, wenn dieser Weg verfügbar ist — es legt kein einzelnes Protokoll fest.' },
      { q: 'Sind Profile nur in Premium verfügbar?', a: 'Die eingebauten Vorlagen gibt es auch in Free im Rahmen des Wochenvolumens. Premium bringt vor allem mehr Kapazität und eine größere Serverkarte.' },
      { q: 'Was ist der Unterschied zu Smart Connect allein?', a: 'Smart Connect wählt das Protokoll. Ein Profil setzt zusätzlich DNS, automatisches Verbinden und Servermodus mit einem Tipp.' },
    ],
  },
  'amneziawg-vpn-ios': {
    h1: 'AmneziaWG VPN für iOS — verbessertes WireGuard für instabile Netze',
    lead:
      'AmneziaWG ist ein verbessertes, auf WireGuard basierendes Protokoll für instabile oder überlastete Netze. FollowNet enthält AmneziaWG auf iOS und kann es über Smart Connect automatisch aktivieren.',
    sections: [
      { title: 'Warum ein zusätzliches Protokoll hilft', body: 'Manche Mobilfunkanbieter sowie Hotel- und öffentliche WLANs gehen schlecht mit normalem VPN-Verkehr um — Verbindungen brechen ab oder werden langsam. AmneziaWG behält den WireGuard-Kern und ergänzt Verbindungsanpassungen, die in solchen Netzen stabiler bleiben können.' },
      { title: 'AmneziaWG in FollowNet nutzen', body: 'Aktivieren Sie Smart Connect für den automatischen Wechsel oder wählen Sie AmneziaWG manuell unter Einstellungen → Protokoll. Die Leistung kann von reinem WireGuard abweichen; der Speed Test hilft beim Vergleich.' },
    ],
    bullets: ['Auf WireGuard basierendes Protokoll für instabile Netze', 'Über Smart Connect oder manuell wählbar', 'Verfügbare Server werden in der App angezeigt', 'Native iOS Network Extension'],
    cta: CTA,
    faq: [
      { q: 'Ist AmneziaWG dasselbe wie WireGuard?', a: 'Es basiert auf WireGuard und ergänzt Verbindungsanpassungen für Netze, in denen normales WireGuard instabil ist.' },
      { q: 'Wann sollte ich AmneziaWG nutzen?', a: 'Wenn WireGuard in Ihrem Netz instabil oder langsam ist — zum Beispiel mit manchen Reise-SIMs oder in vollen öffentlichen WLANs.' },
      { q: 'Ist AmneziaWG im kostenlosen Tarif enthalten?', a: 'Welche Protokolle verfügbar sind, hängt von Ihrem Tarif ab; die aktuellen Grenzen von Free und Premium stehen in der App.' },
    ],
  },
  'no-logs-vpn': {
    h1: 'VPN-Datenschutz auf dem iPhone — mehr als „No-Logs“-Slogans',
    lead:
      'FollowNet will so wenig Daten wie möglich erheben. In unserer Datenschutzerklärung steht genau, was für Kontozugang, VPN-Betrieb, Support und Analyse verarbeitet wird — statt eines absoluten „Zero Logs“-Werbespruchs.',
    sections: [
      {
        title: 'Was Datenschutzversprechen praktisch bedeuten',
        body:
          'Ein VPN mit Konto kann nicht mit buchstäblich null Daten arbeiten: Anmeldung per E-Mail und Abo-Status brauchen Metadaten. Absolute „No-Logs“-Slogans verschleiern das. Die veröffentlichte Datenschutzerklärung legt fest, wie FollowNet heute mit Daten umgeht und wie lange sie gespeichert werden.',
      },
      {
        title: 'Was Sie vor dem Verbinden lesen sollten',
        body:
          'Unsere Datenschutzerklärung behandelt Datenkategorien, Zwecke, Speicherdauer, Rechte nach DSGVO und CCPA, die Nutzung von Firebase Analytics, DNS und Support-Anfragen. Verlassen Sie sich auf dieses Dokument statt auf Kurzfassungen auf Landingpages — auch auf diese.',
      },
      {
        title: 'Konto, Abrechnung und Apple',
        body:
          'FollowNet nutzt die Anmeldung per E-Mail-Code. Premium wird über den App Store von Apple abgerechnet. Apple verarbeitet die Abo-Zahlungen; der VPN-Tunnel läuft in der Sandbox der iOS Network Extension. Wir behaupten keine externen „No-Logs-Audits“, die wir hier nicht veröffentlicht haben.',
      },
      {
        title: 'Praktische Datenschutz-Gewohnheiten auf dem iPhone',
        body:
          'Halten Sie iOS aktuell, nutzen Sie einen starken Code oder Face ID, aktivieren Sie automatisches Verbinden im öffentlichen WLAN und prüfen Sie die DNS-Profile, wenn Sie einen bestimmten Resolver möchten. Ein VPN verschlüsselt den Weg zum VPN-Server; Wachsamkeit gegenüber Phishing und Gerätepflege ersetzt es nicht.',
      },
      {
        title: 'Free, Premium und Transparenz',
        body:
          'Für Free und Premium gilt dieselbe Datenschutzerklärung. Free enthält ein Wochenvolumen zum Testen; Premium hebt die Begrenzung auf. Tarifgrenzen und Standorte stehen in der App — nicht als erfundene Werbezahlen auf dieser Seite.',
      },
    ],
    bullets: [
      'Datenschutzerklärung unter follow-net.com/privacy — die maßgebliche Quelle',
      'Anmeldung per E-Mail-Code; keine Versprechen von „null Daten“',
      'Datenkategorien und Speicherdauer in der Erklärung beschrieben',
      'Premium-Abrechnung über Apple',
      'Dieselbe Ehrlichkeit bei Free und Premium',
    ],
    cta: CTA,
    faq: [
      { q: 'Was verarbeitet FollowNet?', a: 'Die genauen Datenkategorien, Zwecke und Speicherfristen stehen in der aktuellen Datenschutzerklärung.' },
      { q: 'Wo finde ich die Datenschutzerklärung?', a: 'Unter https://follow-net.com/privacy — verlinkt in der App und im App-Store-Eintrag.' },
      { q: 'Gibt es ein formales No-Logs-Audit?', a: 'Verlassen Sie sich nicht auf Audit-Slogans auf dieser Seite. Was wir heute verarbeiten, steht in der veröffentlichten Datenschutzerklärung.' },
      { q: 'Sieht Apple meine VPN-Nutzung?', a: 'Apple verarbeitet die App-Store-Abos; der VPN-Tunnel läuft in der Sandbox der iOS Network Extension. Die für den Datenschutz relevanten Details stehen in unserer Datenschutzerklärung.' },
    ],
  },
  'best-vpn-iphone': {
    h1: 'Bestes VPN fürs iPhone — worauf es 2026 ankommt',
    lead:
      'Das beste iPhone-VPN für Sie ist nativ für iOS, offen beim Datenschutz, schnell in Ihren Netzen und ehrlich bei Free und Bezahltarif. Hier ist eine praktische Checkliste und wie FollowNet dazu passt — ohne zu behaupten, für alle die Nummer 1 zu sein.',
    sections: [
      {
        title: 'Checkliste für iPhone-VPN-Apps',
        body:
          'Bevorzugen Sie Apps aus dem App Store, ein echtes VPN über die Network Extension (kein reines Browser-„VPN“), eine klare Datenschutzerklärung, moderne Protokolle (WireGuard/IKEv2 und Optionen für gefilterte Netze), automatisches Verbinden und einen erreichbaren Support. Meiden Sie Apps ohne nachprüfbares Unternehmen oder ohne Datenschutzerklärung.',
      },
      {
        title: 'Wie FollowNet bei dieser Checkliste abschneidet',
        body:
          'FollowNet ist eine native iOS-App mit WireGuard, IKEv2, AmneziaWG, Hysteria2, Smart Connect, automatischem Verbinden, eigenem DNS, Speed Test, Widgets und Kurzbefehlen. Free enthält ein Wochenvolumen; Premium ist optional über Apple. Die Standorte stehen in der App.',
      },
      {
        title: 'Vor dem Abo testen',
        body:
          'Installieren Sie Free, bestätigen Sie die VPN-Konfiguration, starten Sie den Speed Test mit und ohne VPN im Heim-WLAN und im Mobilfunk und probieren Sie dann ein Café-WLAN mit Smart Connect. Passen Tempo und Zuverlässigkeit, hebt Premium das wöchentliche Free-Limit auf.',
      },
      {
        title: 'Was „das Beste“ nicht heißen sollte',
        body:
          'Vorsicht bei garantiert freigeschalteten Streaming-Katalogen, „Servern in jedem Land“, absoluten No-Logs-Slogans ohne Datenschutzerklärung und erfundenen Server-Zahlen. FollowNet verspricht nichts davon. Die Verfügbarkeit hängt von Ihrem Netz und lokalen Regeln ab.',
      },
      {
        title: 'Free oder Premium — die Entscheidung',
        body:
          'Wählen Sie Free für gelegentlichen Schutz im öffentlichen WLAN und zum Testen. Wählen Sie Premium für unbegrenztes Datenvolumen und die Premium-Standorte Ihres Tarifs. Die Qualität der Verschlüsselung steht nicht hinter einer Bezahlschranke — Kapazität und Standorte schon.',
      },
    ],
    bullets: [
      'Native Network Extension aus dem App Store — kein nachgeladenes Profil',
      'WireGuard + IKEv2 + Smart Connect + AmneziaWG + Hysteria2',
      'Automatisches Verbinden, DNS, Speed Test und Widgets für den Alltag',
      'Free-Wochenvolumen zum Testen — Premium optional',
      'Datenschutzerklärung statt Werbeslogans',
    ],
    cta: CTA,
    faq: [
      { q: 'Ist FollowNet für alle das beste VPN?', a: 'Kein VPN passt zu allen. FollowNet konzentriert sich auf iOS, moderne Protokolle und Smart Connect — testen Sie mit dem kostenlosen Wochenvolumen, ob Tempo und Server für Sie passen.' },
      { q: 'Warum der Fokus auf iOS?', a: 'FollowNet setzt auf ein ausgereiftes Erlebnis auf iPhone und iPad und ergänzt es mit einer Chrome-Erweiterung für den Desktop, statt sich auf allen Plattformen zu verzetteln.' },
      { q: 'Wie vergleiche ich die Geschwindigkeit?', a: 'Nutzen Sie den eingebauten Speed Test mit und ohne VPN in Ihren üblichen WLAN- und Mobilfunknetzen.' },
      { q: 'Schaltet es jeden Streaming-Katalog frei?', a: 'Nein. FollowNet verschlüsselt Ihre Verbindung und bietet die in der App gelisteten regionalen Ausgänge; Kataloge können VPN-Nutzer trotzdem einschränken.' },
    ],
  },
  'auto-connect-vpn-ios': {
    h1: 'VPN automatisch verbinden auf iOS — beim Netzwechsel',
    lead:
      'Das automatische Verbinden von FollowNet startet das VPN selbstständig im WLAN, im Mobilfunk oder in jedem Netz — Sie müssen nicht jedes Mal auf Verbinden tippen, wenn Sie einen Hotspot betreten oder von WLAN auf LTE wechseln.',
    sections: [
      { title: 'Warum automatisch verbinden auf dem iPhone?', body: 'Gerade im öffentlichen WLAN und auf Reisen braucht man ein VPN am meisten — und vergisst es am häufigsten. Das automatische Verbinden beobachtet Ihr Netz und startet FollowNet, sobald Ihre Regel greift.' },
      { title: 'Modi für automatisches Verbinden in FollowNet', body: 'Wählen Sie unter Einstellungen → Automatisch verbinden zwischen Aus, Nur WLAN, Nur LTE und Immer. Kombinieren Sie das mit Smart Connect, damit nach dem Start das passende Protokoll und der passende Server gewählt werden.' },
    ],
    bullets: ['Nur WLAN, Nur LTE oder Immer', 'Funktioniert mit WireGuard, IKEv2 und Smart Connect', 'In Free und Premium verfügbar', 'Einrichtung unter Einstellungen → Automatisch verbinden'],
    cta: CTA,
    faq: [
      { q: 'Wie aktiviere ich das automatische Verbinden?', a: 'Öffnen Sie FollowNet → Einstellungen → Automatisch verbinden und wählen Sie Nur WLAN, Nur LTE, Immer oder Aus.' },
      { q: 'Startet es auch im Heim-WLAN?', a: 'Nur wenn Sie „Nur WLAN“ oder „Immer“ wählen. Viele nutzen „Nur WLAN“ für Cafés und Hotels.' },
      { q: 'Ist das dasselbe wie Smart Connect?', a: 'Nein. Das automatische Verbinden entscheidet, wann das VPN startet; Smart Connect wählt danach Protokoll und Server.' },
    ],
  },
  'dns-vpn-ios': {
    h1: 'Eigenes DNS mit VPN auf dem iPhone — Quad9, Cloudflare und mehr',
    lead:
      'Mit FollowNet wählen Sie DNS-Profile auf iOS: beim System-DNS bleiben oder bei aktivem VPN-Tunnel zu Quad9, Cloudflare, AdGuard und weiteren Vorlagen wechseln.',
    sections: [
      { title: 'Warum DNS beim VPN wichtig ist', body: 'DNS übersetzt Domainnamen in IP-Adressen. Manche Nutzer möchten zusätzlich zur VPN-Verschlüsselung einen Resolver, der Schadsoftware blockiert (Quad9), ein schnelles öffentliches DNS (Cloudflare) oder ein DNS mit Werbefilter (AdGuard).' },
      { title: 'DNS-Profile in FollowNet', body: 'Wählen Sie eine DNS-Vorlage in den Einstellungen, ohne die App zu verlassen. Je nach Konfiguration laufen DNS-Anfragen durch den VPN-Tunnel — Details zur Verarbeitung stehen in der Datenschutzerklärung.' },
    ],
    bullets: ['Mehrere DNS-Vorlagen eingebaut', 'Funktioniert zusammen mit WireGuard und IKEv2', 'Hilfreich für Datenschutz- und Filterziele', 'Keine separate DNS-App nötig'],
    cta: CTA,
    faq: [
      { q: 'Welches DNS sollte ich nutzen?', a: 'Quad9 mit Fokus auf Sicherheit, Cloudflare für Tempo, AdGuard DNS gegen Werbung — oder den Systemstandard.' },
      { q: 'Ersetzt eigenes DNS die VPN-Verschlüsselung?', a: 'Nein. DNS ändert nur den Resolver; das VPN verschlüsselt weiterhin den Weg zum VPN-Server.' },
      { q: 'Kann ich DNS-Profile in Free nutzen?', a: 'Die DNS-Einstellungen stehen gemäß Ihrem aktuellen Tarif in der App zur Verfügung.' },
    ],
  },
  'vpn-for-travel': {
    h1: 'VPN für Reisen auf dem iPhone — Roaming, Hotels und Flughäfen',
    lead:
      'Reisen bedeutet unbekannte WLANs, ausländische SIM-Karten und manchmal gefilterte Netze. FollowNet behält denselben iOS-Ablauf bei, während Smart Connect ein passendes Protokoll für das aktuelle Netz wählt.',
    sections: [
      { title: 'Typische Reiseszenarien', body: 'Lounge-WLAN am Flughafen, Captive Portals im Hotel und lokale Prepaid-SIMs verhalten sich alle unterschiedlich. Das VPN hilft beim Datenschutz; Smart Connect hilft bei der Verbindung, wenn Protokolle im Ausland eingeschränkt sind.' },
      { title: 'Tipps für Reisende', body: 'Laden Sie FollowNet vor der Abreise, melden Sie sich per E-Mail an, testen Sie den Speed Test im WLAN und im Mobilfunk und aktivieren Sie automatisches Verbinden in nicht vertrauenswürdigen Netzen. Welche Standorte Ihr Tarif enthält, sehen Sie in der App.' },
    ],
    bullets: ['Mehrere Standorte in der App gelistet', 'Smart Connect für unbekannte Netze', 'Automatisch verbinden im Hotel- und Flughafen-WLAN', 'Vor der Reise installieren und testen'],
    cta: CTA,
    faq: [
      { q: 'Funktioniert das VPN in jedem Land?', a: 'Das hängt von lokalen Gesetzen und Netzrichtlinien ab. Nutzer sind selbst dafür verantwortlich, lokale Vorschriften einzuhalten.' },
      { q: 'Vor oder nach der Anmeldung im Hotel-WLAN verbinden?', a: 'In der Regel nach dem Captive Portal; danach das VPN für den Rest der Sitzung aktiv lassen.' },
      { q: 'Kostet Roaming mit VPN mehr?', a: 'Ein VPN erzeugt etwas zusätzlichen Datenverkehr; Roaminggebühren hängen von Ihrem Mobilfunktarif ab, nicht von FollowNet.' },
    ],
  },
  'vpn-speed-test-ios': {
    h1: 'VPN-Speed-Test fürs iPhone — erst messen, dann entscheiden',
    lead:
      'FollowNet enthält einen Speed Test, mit dem Sie auf iOS Download-Tempo und Latenz mit und ohne VPN sowie zwischen Standorten vergleichen — bevor Sie auf Premium wechseln.',
    sections: [
      { title: 'Warum das VPN-Tempo auf iOS testen?', body: 'Das Tempo hängt von Ihrem Grundnetz, der Entfernung zum Server und dem Protokoll ab. Ein Test in Ihrem echten WLAN und LTE sorgt für realistische Erwartungen — besonders für Streaming und Videoanrufe auf dem iPad.' },
      { title: 'So nutzen Sie den Speed Test in FollowNet', body: 'Öffnen Sie den Speed Test in der App, messen Sie zuerst ohne VPN, verbinden Sie dann und testen Sie erneut. Weichen die Werte bei Ihrem Anbieter ab, vergleichen Sie Smart Connect mit manuellem WireGuard oder IKEv2.' },
    ],
    bullets: ['In FollowNet eingebaut — keine Drittanbieter-App', 'Server und Protokolle vergleichen', 'Nützlich in Free und Premium', 'Läuft auf iPhone und iPad'],
    cta: CTA,
    faq: [
      { q: 'Ist ein VPN immer langsamer?', a: 'Etwas Overhead durch Verschlüsselung und Serverentfernung ist normal. Ein naher Server hält den Unterschied meist klein.' },
      { q: 'Welches Protokoll ist am schnellsten?', a: 'In guten Netzen oft WireGuard — das variiert jedoch, also messen Sie lokal mit dem Speed Test.' },
      { q: 'Verbraucht der Speed Test mein Datenvolumen?', a: 'Ja. Tests verbrauchen Daten wie jeder Download — denken Sie daran beim kostenlosen Wochenlimit.' },
    ],
  },
  'secure-vpn-iphone': {
    h1: 'Sicheres VPN fürs iPhone — Verschlüsselung, automatisches Verbinden und DNS',
    lead:
      'Sicherheit auf iOS ist mehr als ein Schloss-Symbol. FollowNet kombiniert Verschlüsselung per WireGuard oder IKEv2, optionales automatisches Verbinden, eigenes DNS und eine veröffentlichte Datenschutzerklärung.',
    sections: [
      { title: 'Schutz in mehreren Schichten', body: 'Das VPN verschlüsselt den Datenverkehr bis zum VPN-Server. Das automatische Verbinden startet das VPN im öffentlichen WLAN oder Mobilfunk ohne manuelles Tippen. DNS-Profile können Resolver mit Filtern oder Datenschutzfokus ergänzen. Zusammen machen sie die tägliche iPhone-Nutzung in fremden Netzen robuster.' },
      { title: 'Bewährte Sicherheitspraxis', body: 'Halten Sie iOS aktuell, nutzen Sie einen starken Code oder Face ID, aktivieren Sie automatisches Verbinden im öffentlichen WLAN und lesen Sie die Datenschutzerklärung von FollowNet. Premium bedeutet nicht „mehr Verschlüsselung“ — es schaltet Kapazität und Server frei.' },
    ],
    bullets: ['Moderne Protokolle: WireGuard, IKEv2, AmneziaWG', 'Automatisch verbinden im WLAN oder LTE', 'Eigene DNS-Vorlagen', 'App-Store-Prüfung und VPN-Erweiterung in der Sandbox'],
    cta: CTA,
    faq: [
      { q: 'Ist FollowNet sicher fürs Onlinebanking auf dem iPhone?', a: 'Das VPN ergänzt die Transportverschlüsselung, nutzen Sie aber offizielle Banking-Apps und HTTPS-Seiten. FollowNet ersetzt keine Gerätesicherheit.' },
      { q: 'Heißt sicheres VPN „Militärstandard“?', a: 'Werbebegriffe sind unterschiedlich. FollowNet nutzt gängige moderne VPN-Protokolle — Einzelheiten stehen in unseren Unterlagen und der Datenschutzerklärung.' },
      { q: 'Schützt ein VPN vor Phishing?', a: 'Nein. Das VPN verschlüsselt den Datenverkehr; bösartige Links oder gefälschte Anmeldeseiten blockiert es nicht.' },
    ],
  },
  'hysteria2-vpn-ios': {
    h1: 'Hysteria2 VPN für iOS — ein weiterer Weg, wenn Netze Tunnel ausbremsen',
    lead:
      'FollowNet enthält Hysteria2 auf iPhone und iPad neben WireGuard, IKEv2 und AmneziaWG. Nutzen Sie es manuell oder lassen Sie Smart Connect ein Protokoll wählen, wenn Ihr Netz verlustbehaftet ist oder klassischen VPN-Verkehr behindert.',
    sections: [
      { title: 'Wann Hysteria2 auf iOS hilft', body: 'Manche Hotel-Uplinks, Reise-SIMs und gefilterten Anbieter verschlechtern WireGuard oder lassen den Verbindungsaufbau hängen. Hysteria2 ist ein praktischer alternativer Weg im klassischen VPN-Stack von FollowNet — kein Mixnet und keine Garantie für Zugang überall.' },
      { title: 'So aktivieren Sie Hysteria2', body: 'Öffnen Sie Einstellungen → Protokoll und wählen Sie Hysteria2 oder lassen Sie Smart Connect für die automatische Wahl an. Starten Sie nach dem Wechsel den Speed Test im selben WLAN oder LTE, um echte Werte statt Vermutungen zu vergleichen.' },
    ],
    bullets: ['Hysteria2 neben WireGuard, IKEv2 und AmneziaWG', 'Smart Connect kann es in schwierigen Netzen wählen', 'Manuelle Wahl jederzeit möglich', 'Funktioniert mit Free-Wochenlimit und Premium'],
    cta: CTA,
    faq: [
      { q: 'Ist Hysteria2 besser als WireGuard?', a: 'Nicht immer. In ruhigen Netzen ist WireGuard oft am schnellsten; Hysteria2 hilft, wenn diese Wege scheitern. Messen Sie lokal mit dem Speed Test.' },
      { q: 'Nutzt Smart Connect auch Hysteria2?', a: 'Smart Connect bewertet die Netzbedingungen und kann zwischen den von FollowNet unterstützten Protokollen wählen, einschließlich Hysteria2, wo es passt.' },
      { q: 'Ist Hysteria2 in Free enthalten?', a: 'Die verfügbaren Protokolle richten sich nach Ihrem Tarif in der App. Auch Free nutzt dieselben modernen Protokolle im Rahmen des Wochenvolumens.' },
    ],
  },
  'vpn-chrome-extension': {
    h1: 'FollowNet VPN-Erweiterung für Chrome — Surfen am Desktop, dasselbe Konto',
    lead:
      'Sie brauchen FollowNet auch abseits des iPhones? Die Chrome-Erweiterung schützt den Browserverkehr in Chrome am Desktop mit demselben Konto und ehrlichen Grenzen für Free und Premium — während die iOS-App das systemweite VPN fürs ganze Gerät bleibt.',
    sections: [
      {
        title: 'Wofür die Erweiterung da ist',
        body:
          'Die Chrome-Erweiterung schützt das Surfen in Chrome (oder unterstützten Chromium-Browsern) am Computer. Melden Sie sich mit Ihrem FollowNet-E-Mail-Code an, wählen Sie einen Standort Ihres Tarifs und halten Sie das Popup schlank. Es ist ein Proxy für den Browser — kein vollständiges System-VPN für alle Apps unter macOS oder Windows.',
      },
      {
        title: 'Was sie nicht abdeckt',
        body:
          'Datenverkehr außerhalb des unterstützten Browsers — Desktop-Apps, andere Browser, Systemupdates — schützt die Erweiterung nicht. Für den Schutz des ganzen Geräts auf Telefon oder Tablet nutzen Sie die FollowNet-App für iOS mit Network Extension.',
      },
      {
        title: 'Zusammenspiel mit dem iPhone',
        body:
          'Nutzen Sie die iOS-App für automatisches Verbinden, Widgets, Mobilfunk, Netzwerkprofile und das VPN für alle Apps. Nutzen Sie Chrome, wenn Sie am Computer arbeiten. Ein Konto verbindet beides; Free-Wochenvolumen, Premium und Geräteplätze hängen am Konto.',
      },
      {
        title: 'Kill Switch, Werbefilter und Routing',
        body:
          'Der Kill Switch soll verhindern, dass Chrome bei einem Proxy-Ausfall Daten am Tunnel vorbei sendet (nur im Browser, nicht im ganzen Betriebssystem). Optionale Listen im Stil von EasyList / AdGuard reduzieren Werbung und Tracker. Das Website-Routing kann ausgewählte Hosts über den Proxy leiten, während andere Tabs direkt bleiben — weiterhin nur in Chrome.',
      },
      {
        title: 'Einrichtung in wenigen Schritten',
        body:
          'Installieren Sie die FollowNet-Erweiterung aus dem Chrome Web Store, melden Sie sich mit demselben E-Mail-Code wie auf iOS an, wählen Sie einen Server aus den Standorten Ihres Tarifs und verbinden Sie. Klappt etwas nicht, prüfen Sie, ob Sie angemeldet sind und noch Free-Wochenvolumen übrig ist.',
      },
      {
        title: 'Free-Wochenvolumen oder Premium',
        body:
          'Free enthält ein wöchentliches Datenvolumen, damit Sie das Surfen am Desktop vor dem Bezahlen testen können. Premium hebt die Begrenzung gemäß Ihrem Abo auf. Kein Tarif macht die Erweiterung zu einem systemweiten Desktop-VPN.',
      },
    ],
    bullets: [
      'Dasselbe FollowNet-Konto wie auf iOS',
      'Browser-Proxy + Kill Switch — kein VPN fürs ganze Desktop-Gerät',
      'Optionaler Werbefilter im Stil von EasyList / AdGuard',
      'Free-Wochenvolumen zum Testen',
      'Premium optional für unbegrenzten Traffic zu den aktuellen Bedingungen',
    ],
    cta: 'Chrome-Erweiterung installieren',
    faq: [
      { q: 'Ersetzt die Chrome-Erweiterung die iPhone-App?', a: 'Nein. Das iOS-VPN schützt das ganze Telefon; Chrome schützt den Browserverkehr am Desktop.' },
      { q: 'Kann ich Free in Chrome nutzen?', a: 'Ja. Free enthält ein Wochenvolumen zum Testen; Premium hebt die Begrenzung gemäß Ihrem Abo auf.' },
      { q: 'Schützt die Erweiterung Slack, Zoom oder andere Desktop-Apps?', a: 'Nein. Sie deckt nur den Verkehr im unterstützten Browser ab. Für jede App brauchen Sie ein System-VPN — auf dem Telefon ist das die FollowNet-App für iOS.' },
      { q: 'Gibt es eine VPN-App für macOS?', a: 'Ja. Dieselbe FollowNet-App aus dem App Store läuft auf dem Mac als systemweites VPN für alle Apps, mit demselben Konto und Premium. Die Chrome-Erweiterung gibt es weiterhin, wenn nur der Browser geschützt werden soll.' },
    ],
  },
  'vpn-widgets-ios': {
    h1: 'VPN-Widgets für iOS — FollowNet-Status auf dem Home-Bildschirm',
    lead:
      'FollowNet-Widgets zeigen den Verbindungsstatus auf iPhone und iPad auf einen Blick, sodass Sie wissen, ob der Tunnel steht, ohne jedes Mal die App zu öffnen.',
    sections: [
      { title: 'Warum VPN-Widgets helfen', body: 'Öffentliches WLAN und automatisches Verbinden nützen nur, wenn Sie merken, dass das VPN nicht gestartet ist. Widgets zeigen den Status neben Ihren anderen Kacheln — Status zuerst, kein Mini-Dashboard mit Werbekennzahlen.' },
      { title: 'Widgets mit automatischem Verbinden kombinieren', body: 'Stellen Sie das automatische Verbinden in den Einstellungen auf Nur WLAN, Nur LTE oder Immer und prüfen Sie dann per Widget, ob der Tunnel nach dem Netzbeitritt steht. Das Protokoll wählen Sie weiterhin in den Einstellungen oder per Smart Connect.' },
    ],
    bullets: ['Status auf dem Home-Bildschirm, ohne die App zu öffnen', 'Passt zu Gewohnheiten mit automatischem Verbinden', 'Native iOS-App aus dem App Store', 'Kostenlos testen — Premium optional'],
    cta: CTA,
    faq: [
      { q: 'Welche iOS-Versionen unterstützen die FollowNet-Widgets?', a: 'Die Widget-Unterstützung folgt den Anforderungen der aktuellen App-Store-Version — halten Sie FollowNet und iOS aktuell.' },
      { q: 'Kann ich direkt aus dem Widget verbinden?', a: 'Widgets stehen für Status und einen schnellen Weg in die App. Die vollständige Steuerung bleibt in FollowNet und in den VPN-Dialogen des Systems.' },
      { q: 'Verbrauchen Widgets zusätzlich Akku?', a: 'Widgets sind leichte Statusanzeigen; den Akkuverbrauch des VPN verursacht der aktive Tunnel, nicht die Kachel.' },
    ],
  },
  'how-to-setup-vpn-iphone': {
    h1: 'VPN auf dem iPhone einrichten: App oder manuell',
    lead:
      'VPN auf dem iPhone einrichten: App laden, auf „Verbinden“ tippen, VPN-Konfiguration erlauben. Manuell brauchen Sie Serveradresse und Zugangsdaten.',
    sections: [
      {
        title: 'App oder manuell: Was brauchen Sie?',
        body:
          'Für mehr Privatsphäre in fremden WLANs und unterwegs nehmen Sie eine App. Sie legt die VPN-Konfiguration selbst an, und den Server wechseln Sie mit einem Tippen. Manuell richten Sie ein VPN ein, zu dem Sie schon Zugang haben: das Netz von Firma oder Uni oder einen eigenen Server. Hat Ihnen niemand Serveradresse und Zugangsdaten gegeben, können Sie in die Felder nichts eintragen. Dann ist die App der richtige Weg.',
        image: 'connect',
        imageCaption: 'Ein Tippen auf „Verbinden“ schaltet das VPN ein.',
      },
      {
        title: 'VPN manuell einrichten: Was kommt in welches Feld?',
        body:
          'Öffnen Sie Einstellungen → Allgemein → VPN und Geräteverwaltung → VPN und fügen Sie eine VPN-Konfiguration hinzu. Wählen Sie den Typ, den Ihre IT nennt: IKEv2, IPSec oder L2TP. Die Beschreibung ist frei wählbar. Als Server tragen Sie eine Adresse wie vpn.example.com ein. IKEv2 verlangt außerdem eine entfernte ID, oft identisch mit der Serveradresse, und Benutzername und Passwort oder ein Zertifikat. Bei L2TP kommt ein Shared Secret dazu. WireGuard und OpenVPN fehlen in der Liste, dafür brauchen Sie eine App.',
      },
      {
        title: 'Vorsicht bei „kostenlosen VPN-Einstellungen“ aus dem Netz',
        body:
          'Manche Websites veröffentlichen Serveradressen und Passwörter zum Abtippen. Lassen Sie die Finger davon. Wer den Server betreibt, sieht, mit welchen Websites Sie sich verbinden, und Sie wissen nicht, wer das ist. Dasselbe gilt für Konfigurationsprofile von unbekannten Seiten: Ein Profil kann mehr ändern als nur das VPN. Wenn das VPN kostenlos sein soll, nehmen Sie eine App aus dem App Store, deren Entwickler klar benannt ist.',
      },
      {
        title: 'Warum iOS nach der VPN-Konfiguration fragt',
        body:
          'Diese Abfrage erscheint beim ersten Verbinden mit jeder VPN-App. iOS warnt, dass Netzwerkaktivitäten gefiltert oder überwacht werden können, denn über ein VPN läuft Ihr gesamter Datenverkehr. Erlauben Sie es deshalb nur einer App, der Sie vertrauen. Aus Versehen abgelehnt? Tippen Sie noch einmal auf „Verbinden“, dann fragt iOS erneut.',
      },
      {
        title: 'VPN automatisch einschalten',
        body:
          'Öffnen Sie in FollowNet Einstellungen → Automatisch verbinden und wählen Sie „Nur WLAN“, nur mobile Daten oder immer. Für die meisten passt „Nur WLAN“. So reicht auch der Gratis-Tarif länger: Free hat ein wöchentliches Datenlimit, das jeden Montag neu startet. Soll das Internet gesperrt bleiben, wenn das VPN unerwartet abbricht, schalten Sie Einstellungen → Kill Switch ein.',
        image: 'autoconnect',
        imageCaption: '„Automatisch verbinden“ legt fest, wann sich das VPN einschaltet.',
      },
      {
        title: 'VPN eingerichtet, aber keine Verbindung',
        body:
          'Mit der App: Prüfen Sie, ob das Internet ohne VPN funktioniert, und schließen Sie die Anmeldeseite des WLANs ab, falls es eine gibt. Stellen Sie dann Einstellungen → VPN-Protokoll auf Smart und probieren Sie einen anderen Server. Beim manuellen VPN liegt es meist an einem Tippfehler bei Server, entfernter ID oder Passwort oder am falschen Typ. Vergleichen Sie jedes Feld mit Ihren Zugangsdaten. Das iPhone nutzt immer nur ein VPN dieser Art, trennen Sie also zuerst das andere.',
        image: 'protocol',
        imageCaption: 'Smart wählt ein Protokoll, das im aktuellen Netz funktioniert.',
      },
    ],
    steps: {
      title: 'VPN auf dem iPhone per App einrichten: Schritt für Schritt',
      items: [
        'Laden Sie FollowNet im App Store.',
        'Öffnen Sie die App und starten Sie als Gast oder melden Sie sich mit Apple, Google oder einem Einmalcode per E-Mail an.',
        'Tippen Sie auf „Verbinden“. Der Server ist schon gewählt: „Optimaler Standort“ nimmt den mit dem niedrigsten Ping.',
        'Tippen Sie auf „Erlauben“, wenn iOS VPN-Konfigurationen hinzufügen möchte, und bestätigen Sie mit Code, Face ID oder Touch ID.',
        'Achten Sie auf das VPN-Symbol in der Statusleiste oder im Kontrollzentrum.',
        'Stellen Sie Einstellungen → Automatisch verbinden auf „Nur WLAN“, wenn Sie oft in öffentlichen Netzen sind.',
      ],
    },
    table: {
      title: 'VPN auf dem iPhone: App und manuelle Einrichtung im Vergleich',
      head: ['Vergleich', 'VPN-App', 'Manuell in den Einstellungen'],
      rows: [
        ['Was Sie brauchen', 'Die App aus dem App Store', 'Serveradresse, Zugangsdaten, teils Shared Secret oder Zertifikat'],
        ['Geeignet für', 'Öffentliches WLAN, Reisen, Alltag', 'Firma, Uni, eigener Server'],
        ['Server wechseln', 'In der Liste antippen', 'Konfiguration ändern oder neue anlegen'],
        ['Protokolle', 'Je nach App; FollowNet hat IKEv2, WireGuard und weitere', 'IKEv2, IPSec, L2TP'],
        ['Wenn es nicht klappt', 'Protokoll oder Server in der App wechseln', 'Alle Felder prüfen oder die IT fragen'],
      ],
    },
    bullets: [
      'Die App richtet das VPN für Sie ein',
      'Manuell geht es nur mit Server und Zugangsdaten',
      'Keine VPN-Einstellungen von fremden Websites übernehmen',
      'Einmal erlauben, danach genügt ein Tippen',
      'Gratis-Tarif mit Wochenlimit, das montags neu startet',
    ],
    cta: CTA,
    faq: [
      { q: 'Wo finde ich die VPN-Einstellungen auf dem iPhone?', a: 'Unter Einstellungen → Allgemein → VPN und Geräteverwaltung. Dort stehen VPN-Apps und manuell angelegte Konfigurationen.' },
      { q: 'Kann ich ein VPN auf dem iPhone kostenlos einrichten?', a: 'Ja. FollowNet Free bietet Basis-Server und ein wöchentliches Datenlimit, das jeden Montag neu startet. Sie können als Gast ohne Konto beginnen.' },
      { q: 'Geht es auch ohne App?', a: 'Ja, wenn Sie Serveradresse und Zugangsdaten haben, zum Beispiel von Ihrer Firma. iOS bringt den VPN-Client mit, aber keinen eigenen Server.' },
      { q: 'Was trage ich bei Server und entfernter ID ein?', a: 'Das, was Ihnen IT-Abteilung oder VPN-Anbieter genannt hat. Die entfernte ID entspricht oft der Serveradresse, aber nicht immer. Raten hilft hier nicht.' },
      { q: 'Wie schalte ich das VPN ein und aus?', a: 'Tippen Sie in der App auf „Verbinden“ oder „Trennen“, oder nutzen Sie den VPN-Schalter in den iPhone-Einstellungen. Nach dem Trennen von Hand funktioniert das Internet ganz normal.' },
      { q: 'Wie entferne ich ein VPN vom iPhone?', a: 'Löschen Sie die App. Ein manuelles VPN entfernen Sie unter Einstellungen → Allgemein → VPN und Geräteverwaltung → VPN: auf die Info-Taste daneben tippen und die Konfiguration löschen.' },
      { q: 'VPN auf dem iPhone aktivieren oder nicht?', a: 'In fremden WLANs ja, zu Hause nach Wunsch. Gegen Phishing, Schadsoftware oder Tracking durch angemeldete Konten hilft ein VPN nicht.' },
    ],
  },
  'vpn-for-gaming-iphone': {
    h1: 'VPN fürs Gaming auf dem iPhone — Latenz, Protokolle und wann man es lässt',
    lead:
      'Nutzen Sie FollowNet auf dem iPhone, wenn Sie in fremden Netzen verschlüsselt mobil spielen möchten — und messen Sie die Latenz mit dem Speed Test, um zu sehen, ob WireGuard oder ein anderes Protokoll sich lohnt.',
    sections: [
      { title: 'Wann ein Gaming-VPN hilft', body: 'Öffentliches WLAN, Reise-SIMs und datenschutzsensible Sitzungen sind gute Gründe, Spieldaten zu tunneln. WireGuard ist wegen des geringen Overheads meist der erste Versuch; IKEv2 hilft, wenn Sie mitten im Match zwischen LTE und WLAN wechseln.' },
      { title: 'Wann Sie das VPN ausschalten sollten', body: 'Zeigt der Speed Test einen großen Latenzsprung zu einem fernen Server, fühlt sich Gaming mit VPN eventuell schlechter an. Wählen Sie einen näheren Ausgang, probieren Sie Smart Connect oder trennen Sie im vertrauten Heimnetz. FollowNet erfindet keine bessere Route als Ihre zugrunde liegende Verbindung.' },
    ],
    bullets: ['WireGuard zuerst für geringen Overhead', 'Smart Connect, wenn Netze VPN filtern', 'Speed Test als Realitätscheck für die Latenz', 'Dasselbe Free- und Premium-Modell wie im Alltag'],
    cta: CTA,
    faq: [
      { q: 'Senkt FollowNet den Ping?', a: 'Manchmal hilft ein besserer Ausgang; oft erzeugt das VPN Overhead. Messen Sie mit dem Speed Test, statt es anzunehmen.' },
      { q: 'Ist AmneziaWG gut für Spiele?', a: 'Nutzen Sie es, wenn normales WireGuard blockiert ist. Die Tarnung kann etwas Leistung gegen Erreichbarkeit tauschen.' },
      { q: 'Kann ich mit Free spielen?', a: 'Ja, im Rahmen des Wochenlimits. Für ganztägiges kompetitives Spielen braucht man meist Premium.' },
    ],
  },
};
