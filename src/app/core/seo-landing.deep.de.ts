import type { DeepGuides } from './seo-landing.deep';

const CTA = 'Im App Store laden';

export const DEEP: DeepGuides = {
  'what-is-a-vpn': {
    h1: 'Was ist ein VPN? Bedeutung auf iPhone und Handy',
    lead:
      'Ein VPN verschlüsselt die Verbindung vom Handy zu einem VPN-Server. WLAN-Betreiber und Anbieter sehen nicht, welche Seiten Sie öffnen.',
    sections: [
      {
        title: 'VPN einfach erklärt',
        body:
          'Ohne VPN spricht Ihr Handy direkt mit den Websites, und zwar über das Netz, in dem Sie gerade sind: WLAN zu Hause, Hotspot im Café, Mobilfunk. HTTPS verbirgt zwar den Inhalt der meisten Seiten, das Netz sieht aber, mit welchen Websites Sie sich verbinden. Mit VPN läuft alles zuerst verschlüsselt zu einem VPN-Server und erst von dort zur Website. Das Netz sieht nur eine verschlüsselte Verbindung. Die Website sieht die IP-Adresse des Servers statt Ihrer eigenen.',
        image: 'connect',
        imageCaption: 'Ein Tippen auf „Verbinden“ schaltet das VPN ein.',
      },
      {
        title: 'Was bedeutet „VPN“ in den iPhone-Einstellungen?',
        body:
          'iPhone und Android haben in den Einstellungen einen Punkt „VPN“, aber kein fertiges VPN dahinter. Dort steht erst etwas, wenn Sie eine VPN-App installieren oder Firma oder Schule ein Profil einrichten. Das VPN-Symbol auf dem iPhone oder der kleine Schlüssel bei Android heißt: Gerade ist ein VPN verbunden. Sie kennen das VPN nicht? Sehen Sie nach, welche App oder welches Profil es angelegt hat: auf dem iPhone unter Einstellungen → Allgemein → VPN und Geräteverwaltung, bei Android meist unter Netzwerk und Internet → VPN. Stammt es von niemandem, dem Sie vertrauen, entfernen Sie es.',
      },
      {
        title: 'VPN ein- oder ausschalten?',
        body:
          'Schalten Sie es in Netzen ein, die Ihnen nicht gehören: Café, Hotel, Flughafen, Gäste-WLAN. Zu Hause ist es Geschmackssache: Ihr Internetanbieter sieht dann nicht, welche Seiten Sie öffnen, nötig ist es aber nicht. Schalten Sie es aus, wenn eine App oder Website damit nicht funktioniert oder Sie das volle Tempo brauchen. Dauerhaft eingeschaltet kostet es nur etwas Akku und Geschwindigkeit.',
        image: 'autoconnect',
        imageCaption: '„Automatisch verbinden“ legt fest, wann sich das VPN einschaltet.',
      },
      {
        title: 'Was ein VPN nicht kann',
        body:
          'Es macht Sie nicht anonym. Google, Instagram oder Ihre Bank wissen nach der Anmeldung weiterhin, wer Sie sind, und Cookies funktionieren wie immer. Gegen Phishing, Betrug und Schadsoftware hilft es nicht. Außerdem verlagert es Vertrauen: Statt Ihres Internetanbieters kann nun der VPN-Anbieter sehen, mit welchen Websites Sie sich verbinden. Wählen Sie also einen, der sagt, wer er ist, und dessen Datenschutzerklärung Sie nachlesen können.',
      },
      {
        title: 'VPN-App, Firmen-VPN, Browser-Erweiterung: die Unterschiede',
        body:
          'Eine VPN-App gilt für das ganze Gerät und schützt Ihre Privatsphäre in fremden Netzen. Ein VPN von Firma oder Uni verbindet Sie mit dem internen Netz, und die IT-Abteilung legt die Regeln fest. Eine Browser-Erweiterung wirkt nur im Browser: Die FollowNet-Erweiterung für Chrome schützt zum Beispiel nur Chrome und sonst nichts auf dem Computer. Für alle Programme auf dem Mac gibt es die Mac-App.',
      },
      {
        title: 'Was kostet ein VPN, und was heißt „kostenlos“?',
        body:
          'Server kosten Geld, deshalb hat jedes kostenlose VPN einen Haken. Gute begrenzen Datenmenge oder Server, schlechte verdienen an Ihren Daten. FollowNet Free bietet Basis-Server und ein wöchentliches Datenlimit, das jeden Montag neu startet. Das passt für Nachrichten, E-Mails und Surfen im öffentlichen WLAN, nicht für stundenlange Videos. Premium öffnet alle Server, hebt das Wochenlimit auf und läuft auf bis zu 5 Geräten.',
      },
    ],
    steps: {
      title: 'VPN auf dem Handy ausprobieren',
      items: [
        'Laden Sie FollowNet im App Store oder bei Google Play.',
        'Öffnen Sie die App und starten Sie als Gast oder melden Sie sich mit Apple, Google oder einem Einmalcode per E-Mail an.',
        'Tippen Sie auf „Verbinden“. „Optimaler Standort“ hat den Server mit dem niedrigsten Ping schon gewählt.',
        'Erlauben Sie das VPN, wenn das Handy fragt. Das passiert nur beim ersten Mal.',
        'Achten Sie auf das VPN-Symbol beim iPhone oder den Schlüssel bei Android und öffnen Sie ein paar Seiten.',
        'Zum Ausschalten tippen Sie auf „Trennen“. Das Internet läuft danach wie vorher.',
      ],
    },
    table: {
      title: 'Wer sieht was: ohne und mit VPN',
      head: ['Wer', 'Ohne VPN', 'Mit VPN'],
      rows: [
        ['WLAN-Betreiber', 'Mit welchen Websites Sie sich verbinden', 'Eine verschlüsselte Verbindung zu einem Server'],
        ['Internet- oder Mobilfunkanbieter', 'Mit welchen Websites Sie sich verbinden', 'Dass Sie ein VPN nutzen und wie viele Daten'],
        ['Website', 'Ihre IP-Adresse', 'Die IP-Adresse des VPN-Servers'],
        ['Dienste, bei denen Sie angemeldet sind', 'Wer Sie sind', 'Weiterhin, wer Sie sind'],
        ['VPN-Anbieter', 'Nichts', 'Mit welchen Websites Sie sich verbinden'],
      ],
    },
    bullets: [
      'Verschlüsselt den Weg vom Gerät zum VPN-Server',
      'Websites sehen die IP-Adresse des Servers, nicht Ihre',
      'Am nützlichsten in fremden WLANs',
      'Kein Virenschutz und keine Anonymität',
      'Gratis-Tarif mit Wochenlimit, das montags neu startet',
    ],
    cta: CTA,
    faq: [
      { q: 'Wofür steht die Abkürzung VPN?', a: 'Für „Virtual Private Network“, auf Deutsch virtuelles privates Netzwerk. Virtuell, weil Software die private Verbindung über das normale Internet herstellt, ohne eigenes Kabel.' },
      { q: 'Hat das iPhone ein eingebautes VPN?', a: 'Es hat VPN-Einstellungen, aber keinen VPN-Dienst. Sie brauchen eine App oder Zugangsdaten von Firma oder Uni. iCloud Privat-Relay gehört zu iCloud+, gilt vor allem für Safari und ist kein VPN.' },
      { q: 'Ist ein VPN dasselbe wie der Inkognito-Modus?', a: 'Nein. Inkognito speichert nur Verlauf und Cookies nicht auf dem Gerät. Das Netz sieht weiterhin, mit welchen Websites Sie sich verbinden. Ein VPN verbirgt genau das, löscht aber keinen Verlauf.' },
      { q: 'Macht ein VPN das Internet langsamer?', a: 'Etwas, denn die Daten nehmen den Umweg über den Server. Mit einem nahen Server bleibt der Unterschied klein. Der Speed Test in FollowNet zeigt Ihre echten Werte.' },
      { q: 'Verbraucht ein VPN mobile Daten?', a: 'Zusätzliches Datenvolumen bekommen Sie dadurch nicht. Alles zählt weiter zu Ihrem Tarif, dazu kommt ein kleiner Aufschlag für die Verschlüsselung.' },
      { q: 'Ist ein VPN legal?', a: 'In Deutschland, Österreich und der Schweiz ja. Manche Länder schränken VPNs ein, prüfen Sie das vor einer Reise. Was ohne VPN verboten ist, bleibt es auch mit VPN.' },
      { q: 'Wie entferne ich ein VPN vom Handy?', a: 'Löschen Sie die VPN-App. Ein manuell angelegtes VPN entfernen Sie auf dem iPhone unter Einstellungen → Allgemein → VPN und Geräteverwaltung → VPN: auf die Info-Taste daneben tippen und die Konfiguration löschen.' },
    ],
  },

  'how-vpn-works': {
    h1: 'Wie ein VPN auf dem iPhone funktioniert: Tunnel, Protokolle, Server und DNS',
    lead:
      'Ein VPN sieht aus wie ein einzelner Schalter, doch dahinter arbeiten vier Dinge zusammen: ein verschlüsselter Tunnel, das Protokoll, das ihn aufbaut, der Server, über den Ihr Verkehr ins Internet geht, und der DNS-Resolver, der Namen in Adressen übersetzt. Wir gehen sie am Beispiel von FollowNet auf dem iPhone durch.',
    sections: [
      {
        title: '1. Der Tunnel',
        body:
          'Wenn Sie auf Verbinden tippen, bittet FollowNet iOS, eine Network Extension zu starten. Sie öffnet eine verschlüsselte Verbindung zu einem VPN-Server, und iOS leitet den Geräteverkehr hinein. Jedes Paket wird auf dem iPhone verschlüsselt, zum Server geschickt, dort entschlüsselt und weitergeleitet. Antworten nehmen denselben Weg zurück. Für das Café- oder Hotelnetz sieht das wie ein einziger verschlüsselter Datenstrom zu einer Adresse aus.',
      },
      {
        title: '2. Das Protokoll',
        body:
          'Das Protokoll bestimmt, wie der Tunnel ausgehandelt und wie Pakete verpackt werden. WireGuard ist schlank und in ruhigen Netzen schnell. IKEv2 setzt den Tunnel beim Wechsel zwischen WLAN und LTE gut fort. AmneziaWG behält den WireGuard-Kern, verändert aber das Erscheinungsbild des Verkehrs; Hysteria2 läuft über QUIC und kommt mit Paketverlust zurecht; VLESS Reality tarnt die Verbindung als gewöhnliches HTTPS. Smart Connect wählt für Sie.',
        image: 'protocol',
        imageCaption: 'Protokolle in FollowNet. Smart wählt eines und weicht automatisch aus.',
      },
      {
        title: '3. Der Server (Ausgangspunkt)',
        body:
          'Am Server verlässt Ihr Verkehr den Tunnel und geht ins offene Internet. Websites sehen die IP-Adresse dieses Servers und seinen ungefähren Standort. Ein näherer Server bedeutet meist weniger Latenz; ein anderes Land ändert, welche regionale Version mancher Dienste Sie sehen. In FollowNet zeigt die Serverliste den Ping jedes Standorts, und „Optimaler Standort“ wählt automatisch einen schnellen.',
        image: 'servers',
        imageCaption: 'Die Serverliste mit Ping, Free- und Premium-Standorten und Favoriten.',
      },
      {
        title: '4. DNS',
        body:
          'Bevor Ihr iPhone eine Website öffnen kann, muss es den Namen (example.com) in eine IP-Adresse übersetzen. Das ist DNS. Während FollowNet verbunden ist, wählen Sie, wer antwortet: der Standard-Resolver oder Vorlagen wie Cloudflare, Google, Quad9 oder AdGuard (das zusätzlich Werbe- und Tracker-Domains blockiert). DNS ist von der Verschlüsselung getrennt – es entscheidet, wer Namen auflöst, nicht ob der Tunnel verschlüsselt ist.',
        image: 'dns',
        imageCaption: 'Einstellungen → DNS: Resolver für Datenschutz, Tempo oder Filter wählen.',
      },
      {
        title: 'Zusammenspiel: Smart Connect und Profile',
        body:
          'Smart Connect kümmert sich um die Protokollebene: Es startet mit der Option, die in Ihrem Netz am wahrscheinlichsten funktioniert, und steigt eine Ausweichkette hinauf, wenn der Verbindungsaufbau scheitert oder kein Verkehr durchkommt. Netzwerkprofile bündeln Protokoll, DNS, automatisches Verbinden und Servermodus in einem Tipp – etwa Public Wi‑Fi (WireGuard, Quad9, nur WLAN, schnellster Server) oder Travel (IKEv2, Cloudflare, immer).',
      },
      {
        title: 'Wo der Schutz endet',
        body:
          'Die Verschlüsselung endet am VPN-Server. Ab dort reist Ihr Verkehr wie jeder andere Internetverkehr, deshalb bleibt HTTPS auf den Websites selbst wichtig. Das VPN funktioniert auch nicht, bevor Sie die Anmeldeseite im Hotel- oder Flughafen-WLAN erledigt haben – solche Captive Portals brauchen zuerst eine direkte Verbindung. Und am Computer ist die Chrome-Erweiterung von FollowNet ein Browser-Proxy: Sie schützt Chrome-Tabs, nicht jede App.',
      },
    ],
    steps: {
      title: 'Jede Ebene selbst ausprobieren',
      items: [
        'Verbinden Sie sich mit dem Protokoll Smart und merken Sie sich, welches Protokoll FollowNet anzeigt.',
        'Öffnen Sie den Speed Test und messen Sie Latenz, Download und Upload auf dem aktuellen Server.',
        'Wechseln Sie zu einem Server in einem anderen Land und testen Sie erneut – die Latenz hängt von der Entfernung ab.',
        'Stellen Sie DNS in den Einstellungen auf Quad9 oder AdGuard und laden Sie einige Websites neu.',
        'Probieren Sie das Profil Public Wi‑Fi oder Travel, um alle Ebenen auf einmal zu setzen.',
      ],
    },
    table: {
      title: 'Die vier Ebenen im Überblick',
      head: ['Ebene', 'Was sie bestimmt', 'Wo in FollowNet ändern'],
      rows: [
        ['Tunnel', 'Verkehr ist zwischen iPhone und Server verschlüsselt', 'Verbinden-Taste'],
        ['Protokoll', 'Wie der Tunnel aufgebaut wird und im Netz aussieht', 'Einstellungen → VPN-Protokoll'],
        ['Server', 'Wo der Verkehr austritt und welche IP Websites sehen', 'Serverliste / Optimaler Standort'],
        ['DNS', 'Wer Website-Namen in Adressen übersetzt', 'Einstellungen → DNS'],
      ],
    },
    bullets: [
      'Tunnel, Protokoll, Server und DNS sind getrennte Ebenen',
      'Smart Connect wählt das Protokoll und weicht automatisch aus',
      'Die Serverwahl bestimmt Latenz und die IP, die Websites sehen',
      'DNS-Vorlagen ändern den Resolver, nicht die Verschlüsselung',
      'Netzwerkprofile setzen alle Ebenen mit einem Tipp',
    ],
    cta: CTA,
    faq: [
      { q: 'Sieht mein Internetanbieter, dass ich ein VPN nutze?', a: 'Meist sieht er, dass Sie mit einem VPN-Server verbunden sind, aber nicht, was im Tunnel steckt. Protokolle wie VLESS Reality lassen die Verbindung eher wie gewöhnliches HTTPS aussehen.' },
      { q: 'Verschlüsselt das VPN auch Verkehr, der schon HTTPS ist?', a: 'Ja, mit einer zweiten Schicht. HTTPS schützt den Inhalt; das VPN verbirgt zusätzlich vor dem lokalen Netz, welche Websites Sie aufrufen.' },
      { q: 'Warum verhalten sich manche Apps mit VPN anders?', a: 'Manche Dienste passen Inhalte oder Sicherheitsprüfungen an IP und Standort des Servers an. Ein näherer Server hilft meistens.' },
      { q: 'Läuft der gesamte Verkehr meines iPhones durch den Tunnel?', a: 'Solange das VPN verbunden ist, leitet iOS den Geräteverkehr hindurch. Einige Systemdienste und lokaler Netzwerkverkehr folgen Apples eigenen Regeln.' },
    ],
  },

  'do-i-need-a-vpn': {
    h1: 'Brauche ich ein VPN auf dem iPhone? Eine ehrliche Checkliste',
    lead:
      'Sie brauchen ein VPN nicht für alles – aber in einigen typischen Situationen ist es der einfachste zusätzliche Schutz. Diese Checkliste hilft bei der Entscheidung anhand Ihrer echten Nutzung, ganz ohne Angstmache.',
    sections: [
      {
        title: 'Wann ein VPN klar hilft',
        body:
          'Der klassische Fall ist öffentliches und Gäste-WLAN: Cafés, Flughäfen, Hotels, Coworking-Spaces und Konferenznetze teilen Sie mit Fremden, betrieben von Leuten, die Sie nicht kennen. Ein VPN verschlüsselt alles zwischen iPhone und VPN-Server, sodass der Hotspot nicht sieht, welche Dienste Sie nutzen. Es hilft auch mit Reise-SIMs und in Netzen, die bestimmte Dienste drosseln oder filtern.',
      },
      {
        title: 'Wann es ein wenig hilft',
        body:
          'Zu Hause am eigenen Router bringt ein VPN vor allem Privatsphäre gegenüber Ihrem Internetanbieter, der sonst die besuchten Domains sieht. Teilen Sie Ihr Heimnetz mit Gästen oder Mitbewohnern, ist das ein weiterer Grund. Remote-Arbeitende, die am Tag mehrere Netze nutzen, profitieren von einem gleichbleibend verschlüsselten Weg.',
      },
      {
        title: 'Wann ein VPN das Problem nicht löst',
        body:
          'Ein VPN stoppt keine Phishing-Mails, Betrugsseiten, schwachen Passwörter oder Schadsoftware. Es macht Sie nicht anonym gegenüber Diensten, bei denen Sie angemeldet sind. Es garantiert keinen Zugang zu jedem Streaming-Katalog und ersetzt kein Firmen-VPN, wenn Ihr Arbeitgeber eines verlangt. Wenn Sie das beschäftigt, beginnen Sie mit Updates, einem Passwortmanager und Zwei-Faktor-Authentifizierung.',
      },
      {
        title: 'Ein einfacher Entscheidungsweg',
        body:
          'Denken Sie an die letzte Woche. Waren Sie mindestens einmal in einem Netz, das Sie nicht kontrollieren, lohnt es sich, ein VPN bereitzuhalten. Richten Sie es so ein, dass Sie nicht daran denken müssen: Das automatische Verbinden von FollowNet startet das VPN bei jedem WLAN, ohne die mobilen Daten zu berühren – oder immer, in jedem Netz.',
        image: 'autoconnect',
        imageCaption: 'Automatisch verbinden: Aus, nur WLAN, nur LTE oder immer.',
      },
      {
        title: 'Gratis oder kostenpflichtig?',
        body:
          'Erst testen, dann zahlen. FollowNet Free ist ein echtes VPN mit wöchentlichem Datenvolumen, denselben Protokollen und Smart Connect, ohne Kreditkarte. Premium hebt das Wochenlimit auf, öffnet Premium-Standorte und deckt bis zu fünf Geräte ab. Reicht Free für Ihre Café- und Reisesitzungen, brauchen Sie vielleicht nie mehr.',
      },
    ],
    steps: {
      title: 'Ein VPN einrichten, an das Sie nicht denken müssen',
      items: [
        'Installieren Sie FollowNet und melden Sie sich mit einem E-Mail-Code an.',
        'Verbinden Sie sich einmal und erlauben Sie die iOS-VPN-Konfiguration.',
        'Öffnen Sie Einstellungen → Automatisch verbinden und wählen Sie „Nur WLAN“ (oder „Immer“).',
        'Lassen Sie das Protokoll auf Smart, damit schwierige Netze automatisch behandelt werden.',
        'Schauen Sie nach einer Woche in die Statistik, wie viel Volumen Sie wirklich brauchen.',
      ],
    },
    table: {
      title: 'Ihre Situation und ob ein VPN hilft',
      head: ['Situation', 'Hilft ein VPN?', 'Warum'],
      rows: [
        ['WLAN in Café, Flughafen oder Hotel', 'Ja, deutlich', 'Geteiltes Netz, von Fremden betrieben'],
        ['Reise-SIM oder Roaming', 'Ja', 'Unbekanntes Netz, manchmal gefiltert'],
        ['Eigenes Heim-WLAN', 'Etwas', 'Privatsphäre gegenüber dem Anbieter'],
        ['Phishing- oder Betrugslinks', 'Nein', 'Braucht Vorsicht und Sicherheitstools, keinen Tunnel'],
        ['Arbeitgeber verlangt sein VPN', 'Dessen VPN nutzen', 'Firmenrichtlinie geht vor'],
      ],
    },
    bullets: [
      'Am wertvollsten in fremdem WLAN und auf Reisen',
      'Zu Hause mehr Privatsphäre gegenüber dem Anbieter',
      'Ersetzt keine Updates, Passwörter oder Vorsicht bei Links',
      'Automatisches Verbinden macht den Schutz im WLAN automatisch',
      'Mit dem Free-Wochenvolumen vor dem Bezahlen entscheiden',
    ],
    cta: CTA,
    faq: [
      { q: 'Brauche ich ein VPN bei mobilen Daten?', a: 'Mobilfunknetze sind meist sicherer als offenes WLAN. Ein VPN über LTE bringt vor allem Privatsphäre gegenüber dem Anbieter und hilft in gefilterten oder Roaming-Netzen.' },
      { q: 'Sollte das VPN immer an sein?', a: 'Das geht. „Immer“ hält es überall aktiv; „Nur WLAN“ ist ein guter Kompromiss, wenn es Ihnen vor allem um Hotspots geht.' },
      { q: 'Ersetzt iCloud Privat-Relay ein VPN?', a: 'Privat-Relay deckt nur Safari und einen Teil des Verkehrs ab. Ein VPN schützt alle Apps des Geräts und lässt Sie den Serverstandort wählen.' },
      { q: 'Schützt ein VPN meine Banking-App?', a: 'Es verschlüsselt den Weg in unsicheren Netzen, was nützlich ist. Die Sicherheit des Bankings selbst hängt weiterhin von der App der Bank, HTTPS und Ihrer Gerätesicherheit ab.' },
    ],
  },

  'vpn-for-beginners': {
    h1: 'VPN für Einsteiger: FollowNet auf dem iPhone in fünf Minuten einrichten',
    lead:
      'Noch nie ein VPN benutzt? Um geschützt zu sein, müssen Sie keine Protokolle verstehen. Dieser Einsteiger-Ratgeber zeigt die Installation, die eine iOS-Abfrage, die Sie sehen werden, was der Hauptbildschirm bedeutet und die drei Einstellungen, die man kennen sollte.',
    sections: [
      {
        title: 'Was Sie brauchen',
        body:
          'Ein iPhone oder iPad mit aktuellem iOS, eine E-Mail-Adresse und etwa fünf Minuten. FollowNet Free fragt nicht nach einer Kreditkarte. Sie melden sich mit einem Einmalcode per E-Mail an – kein Passwort zum Ausdenken oder Vergessen.',
      },
      {
        title: 'Die Berechtigungsabfrage von iOS',
        body:
          'Beim ersten Tippen auf Verbinden meldet iOS, dass FollowNet eine VPN-Konfiguration hinzufügen möchte. Das ist bei jedem VPN aus dem App Store so – auf diese Weise erlaubt Apple einer App einen systemweiten Tunnel. Tippen Sie auf „Erlauben“ und bestätigen Sie mit Face ID oder Code. Das passiert nur einmal; danach verbinden Sie sich mit einem Tipp.',
      },
      {
        title: 'Den Hauptbildschirm verstehen',
        body:
          'Wird die große Taste grün und läuft der Timer, sind Sie verbunden. Unter dem Timer zeigt FollowNet das verwendete Protokoll, unten den aktuellen Standort mit Ping. Das VPN-Symbol in der Statusleiste bestätigt den aktiven Tunnel. Zum Trennen tippen Sie erneut auf die Taste.',
        image: 'connect',
        imageCaption: 'Verbunden: Timer, Protokoll und aktueller Standort auf einen Blick.',
      },
      {
        title: 'Drei Einstellungen, die man kennen sollte',
        body:
          'Protokoll: auf Smart lassen – FollowNet wählt, was im jeweiligen Netz funktioniert. Automatisch verbinden: „Nur WLAN“, damit das VPN bei jedem Hotspot startet. Standort: „Optimaler Standort“ für Tempo oder ein Land aus der Liste. Alles andere – DNS, Netzwerkprofile, Kurzbefehle – kann warten, bis Sie neugierig werden.',
        image: 'settings',
        imageCaption: 'Einstellungen: Protokoll, DNS, automatisch verbinden, Netzwerkprofile und weitere Geräte.',
      },
      {
        title: 'Wenn etwas nicht funktioniert',
        body:
          'Die meisten Probleme haben einfache Ursachen. Im Hotel- oder Flughafen-WLAN erst die Anmeldeseite in Safari erledigen, dann verbinden. Hängt die Verbindung, Smart anlassen oder einen anderen Standort wählen. Im Free-Tarif in der Statistik prüfen, ob noch Wochenvolumen übrig ist. WLAN aus- und wieder einschalten behebt viele einmalige Aussetzer.',
      },
      {
        title: 'Auf anderen Geräten',
        body:
          'Dasselbe Konto funktioniert auf dem iPad und in der FollowNet-Erweiterung für Chrome am Computer. Melden Sie sich auf einem neuen Gerät mit derselben E-Mail an oder scannen Sie einen QR-Code unter Einstellungen → Weitere Geräte auf Ihrem Telefon. Die Chrome-Erweiterung schützt nur Browser-Tabs, die Apps für iPhone und iPad das ganze Gerät.',
      },
    ],
    steps: {
      title: 'Ihre erste Verbindung Schritt für Schritt',
      items: [
        'Laden Sie FollowNet aus dem App Store und öffnen Sie die App.',
        'Geben Sie Ihre E-Mail ein und den Code, den Sie erhalten.',
        'Tippen Sie auf die große Verbinden-Taste.',
        'Tippen Sie bei der iOS-Abfrage auf „Erlauben“ und bestätigen Sie mit Face ID oder Code.',
        'Warten Sie, bis der Timer läuft und das VPN-Symbol in der Statusleiste erscheint.',
        'Optional: Einstellungen → Automatisch verbinden → Nur WLAN.',
      ],
    },
    bullets: [
      'Keine Kreditkarte und kein Passwort: Anmeldung per E-Mail-Code',
      'iOS-Abfrage einmal erlauben, dann mit einem Tipp verbinden',
      'Protokoll auf Smart lassen – keine technischen Entscheidungen nötig',
      '„Nur WLAN“ schützt Sie automatisch in Hotspots',
      'Dasselbe Konto funktioniert auf iPad und in Chrome',
    ],
    cta: CTA,
    faq: [
      { q: 'Ist es sicher, die VPN-Konfiguration zu erlauben?', a: 'Ja, bei einem App-Store-VPN ist das Apples Standardweg. Sie können sie jederzeit in den iOS-Einstellungen → VPN oder durch Löschen der App entfernen.' },
      { q: 'Muss ich technische Einstellungen ändern?', a: 'Nein. Die Voreinstellungen – Protokoll Smart und Optimaler Standort – passen für die meisten. Nur das automatische Verbinden lohnt sich für Einsteiger zu ändern.' },
      { q: 'Woran erkenne ich, dass das VPN an ist?', a: 'Die FollowNet-Taste ist grün, der Timer läuft und in der Statusleiste erscheint das VPN-Symbol.' },
      { q: 'Was passiert, wenn das Free-Volumen aufgebraucht ist?', a: 'Neue Verbindungen pausieren bis zur wöchentlichen Erneuerung, oder Sie wechseln zu Premium mit unbegrenztem Datenvolumen.' },
    ],
  },

  'free-vpn-vs-paid': {
    h1: 'Kostenloses VPN oder Bezahl-VPN: was Sie wirklich bekommen (und hergeben)',
    lead:
      '„Kostenlose“ VPNs reichen von ehrlichen Tarifen mit Limit bis zu Apps, die Ihre Daten verkaufen. Bezahlte Tarife sind auch nicht automatisch besser. Hier steht, worin sie sich wirklich unterscheiden, was Sie vor dem Vertrauen prüfen sollten und wie sich Free und Premium bei FollowNet vergleichen.',
    sections: [
      {
        title: 'Wie sich kostenlose VPNs finanzieren',
        body:
          'Server kosten Geld, also wird jedes Gratis-VPN irgendwie finanziert. Ehrliche Modelle sind ein begrenzter Gratistarif, der zum Upgrade einlädt, oder Werbung in der App. Problematische Modelle verkaufen Surfdaten, schleusen Werbung in den Verkehr oder bauen Tracking-SDKs ein. Datenschutzerklärung und das Datenschutzetikett im App Store zeigen meist, womit Sie es zu tun haben.',
      },
      {
        title: 'Typische Grenzen von Gratistarifen',
        body:
          'Rechnen Sie mit einem Datenlimit (täglich, wöchentlich oder monatlich), weniger Standorten, langsameren oder volleren Servern, Werbung oder einem Zeitlimit pro Sitzung. Das allein ist kein Problem – zum Problem wird es, wenn es versteckt ist. Ein guter Gratistarif zeigt sein Limit offen, damit Sie sehen, wann Sie sich ihm nähern.',
      },
      {
        title: 'FollowNet Free in der Praxis',
        body:
          'FollowNet Free ist dieselbe App mit denselben Protokollen, Smart Connect, DNS-Vorlagen und automatischem Verbinden. Der Unterschied ist ein wöchentliches Datenvolumen und die Free-Standorte. Die Statistik zeigt, wie viel Sie verbraucht haben und wie viel diese Woche übrig ist; das Volumen erneuert sich wöchentlich statt täglich.',
        image: 'stats',
        imageCaption: 'Statistik: Sitzungen, Zeit, verbrauchte Daten und Wochenlimit.',
      },
      {
        title: 'Was Premium hinzufügt',
        body:
          'Premium hebt das Wochenlimit auf, schaltet Premium-Standorte frei, gilt für bis zu fünf Geräte und entfernt Werbung. Es wird über den App Store als Monats- oder Jahresabo gekauft; das Jahresabo enthält eine kurze Gratis-Testphase, die im Zahlungsfenster von Apple angezeigt wird. Die Verschlüsselung ist in beiden Tarifen gleich – Sie zahlen für Kapazität und Auswahl, nicht für „mehr Sicherheit“.',
        image: 'premium',
        imageCaption: 'Premium: unbegrenztes Volumen, alle Premium-Server, Smart Connect und bis zu fünf Geräte.',
      },
      {
        title: 'Warnsignale bei jedem VPN',
        body:
          'Vorsicht bei Apps ohne erkennbares Unternehmen oder Datenschutzerklärung, mit Versprechen wie „100 % Anonymität“, gefälschten Countdown-Timern oder Behauptungen über Tausende Server in jedem Land. Prüfen Sie auch die Kündigung: Über den App Store gekaufte Abos lassen sich jederzeit in den Apple-ID-Einstellungen verwalten und kündigen.',
      },
    ],
    table: {
      title: 'FollowNet Free und Premium',
      head: ['', 'Free', 'Premium'],
      rows: [
        ['Datenvolumen', 'Wöchentliches Volumen, in der App angezeigt', 'Unbegrenzt'],
        ['Standorte', 'Free-Standorte', 'Free- und Premium-Standorte'],
        ['Protokolle und Smart Connect', 'Enthalten', 'Enthalten'],
        ['DNS-Vorlagen, automatisch verbinden, Speed Test', 'Enthalten', 'Enthalten'],
        ['Geräte', 'Ihre Geräte im Rahmen des Free-Volumens', 'Bis zu 5 Geräte'],
        ['Werbung', 'In manchen Regionen möglich', 'Keine'],
      ],
    },
    steps: {
      title: 'In einer Woche entscheiden',
      items: [
        'Nutzen Sie FollowNet Free in Ihren echten Netzen – Café, Büro, Reisen.',
        'Schauen Sie am Ende der Woche in die Statistik.',
        'Sind Sie im Limit geblieben und haben die Free-Standorte gepasst, bleiben Sie bei Free.',
        'Haben Sie das Limit erreicht oder brauchen einen bestimmten Premium-Standort, erwägen Sie Premium.',
        'Im Zweifel mit dem Monatsabo starten und später zum Jahresabo wechseln.',
      ],
    },
    bullets: [
      'Jedes Gratis-VPN finanziert sich irgendwie – prüfen Sie wie',
      'Ein guter Gratistarif zeigt seine Grenzen offen',
      'FollowNet Free: dieselben Protokolle, wöchentliches Volumen',
      'Premium: unbegrenzt, mehr Standorte, bis zu fünf Geräte',
      'Die Verschlüsselung hängt nicht vom Tarif ab',
    ],
    cta: CTA,
    faq: [
      { q: 'Ist FollowNet Free wirklich kostenlos?', a: 'Ja. Keine Kreditkarte nötig. Sie erhalten ein wöchentliches Datenvolumen; Premium ist optional.' },
      { q: 'Ist ein bezahltes VPN sicherer als ein kostenloses?', a: 'Nicht automatisch. Sicherheit hängt von Protokollen und der Praxis des Anbieters ab. Bei FollowNet nutzen beide Tarife dieselbe Verschlüsselung.' },
      { q: 'Kann ich Premium jederzeit kündigen?', a: 'Ja. Abos werden über Ihre Apple-ID verwaltet; kündigen Sie vor der Verlängerung, bleibt der Zugang bis zum Ende des bezahlten Zeitraums.' },
      { q: 'Gilt ein Premium-Abo auch für mein iPad?', a: 'Ja, Premium deckt bis zu fünf Geräte mit demselben Konto ab, einschließlich der Chrome-Erweiterung.' },
    ],
  },

  'vpn-vs-proxy': {
    h1: 'VPN oder Proxy: Was ist der Unterschied und was brauchen Sie?',
    lead:
      'Ein VPN und ein Proxy leiten Ihren Verkehr beide über einen anderen Server, daher werden sie oft verwechselt. Der eigentliche Unterschied ist der Umfang: Ein VPN deckt das ganze Gerät ab, ein Proxy meist eine App – typischerweise den Browser. Hier sehen Sie, wann was sinnvoll ist, am Beispiel der FollowNet-App fürs iPhone und der Chrome-Erweiterung.',
    sections: [
      {
        title: 'Was ein Proxy macht',
        body:
          'Ein Proxy ist ein Server, der Anfragen einer einzelnen Anwendung weiterleitet. Sie richten ihn in dieser App ein – meist im Browser –, und nur deren Verkehr geht hindurch. Viele Proxys verschlüsseln selbst nichts; sichere nutzen verschlüsselte Verbindungen, doch der Umfang bleibt auf die eingerichtete App beschränkt.',
      },
      {
        title: 'Was ein VPN macht',
        body:
          'Ein VPN baut einen verschlüsselten Tunnel auf Systemebene auf. Auf dem iPhone nutzt FollowNet Apples Network Extension, sodass Safari, Messenger, Mail, Spiele und Systemdienste alle durch den Tunnel gehen, solange er aktiv ist. Sie müssen nicht jede App einzeln einrichten, und auch Apps, die Proxy-Einstellungen ignorieren, sind geschützt.',
      },
      {
        title: 'FollowNet nutzt beides – auf verschiedenen Geräten',
        body:
          'Auf iPhone und iPad ist FollowNet ein vollwertiges VPN fürs ganze Gerät. Am Computer arbeitet die FollowNet-Erweiterung für Chrome als Browser-Proxy: Sie schützt Chrome-Tabs mit demselben Konto und bietet einen optionalen Browser-Kill-Switch, Werbe- und Trackerlisten sowie Routing pro Website. Slack, Zoom und andere Desktop-Apps deckt sie nicht ab.',
      },
      {
        title: 'Wann ein Proxy genügt',
        body:
          'Wenn Sie am Laptop nur das Surfen schützen wollen – etwa im Café oder im Gemeinschaftsbüro –, ist ein Browser-Proxy leicht, schnell eingeschaltet und berührt den Rest des Systems nicht. Mit dem Routing pro Website schicken Sie nur ausgewählte Seiten hindurch, andere bleiben direkt.',
      },
      {
        title: 'Wann Sie ein VPN wollen',
        body:
          'Sobald Apps außerhalb des Browsers zählen – Messenger, Mail, Banking-Apps, Spiele, Anrufe –, brauchen Sie ein System-VPN. Auf dem Telefon ist das fast immer so, deshalb ist FollowNet auf iOS ein VPN und kein Proxy.',
      },
    ],
    table: {
      title: 'VPN und Proxy im Vergleich',
      head: ['', 'VPN (FollowNet iOS)', 'Proxy (FollowNet Chrome)'],
      rows: [
        ['Umfang', 'Alle Apps des Geräts', 'Nur Browser-Tabs'],
        ['Einrichtung', 'Eine iOS-Erlaubnis, dann ein Tipp', 'Erweiterung installieren, anmelden'],
        ['Verschlüsselung', 'Ganzer Tunnel zum VPN-Server', 'Browserverkehr zum Proxy'],
        ['Kill Switch', 'Regeln für automatisches Verbinden in iOS', 'Kill Switch im Browser'],
        ['Am besten für', 'Telefone, Schutz aller Apps', 'Surfen am Laptop an öffentlichen Orten'],
      ],
    },
    steps: {
      title: 'In der Praxis wählen',
      items: [
        'Auf iPhone oder iPad: die FollowNet-App installieren – sie schützt jede App.',
        'Auf einem Laptop, an dem Sie nur surfen: die FollowNet-Erweiterung für Chrome hinzufügen.',
        'Bei beiden mit derselben E-Mail anmelden – Konto und Tarif sind gemeinsam.',
        'Routing pro Website in Chrome nutzen, wenn nur einige Seiten über den Proxy laufen sollen.',
      ],
    },
    bullets: [
      'Proxy: eine App (meist der Browser); VPN: das ganze Gerät',
      'FollowNet auf dem iPhone ist ein System-VPN über Network Extension',
      'FollowNet für Chrome ist ein Browser-Proxy mit Kill Switch und Routing',
      'Ein Konto und ein Tarif für beides',
      'Messenger, Anrufe und Banking brauchen ein VPN, keinen Browser-Proxy',
    ],
    cta: CTA,
    faq: [
      { q: 'Ist ein Proxy unsicherer als ein VPN?', a: 'Für den abgedeckten Verkehr nicht unbedingt, aber er deckt weniger ab. Alles außerhalb der eingerichteten App bleibt ungeschützt.' },
      { q: 'Gibt es eine FollowNet-VPN-App für Mac oder Windows?', a: 'Derzeit konzentriert sich FollowNet auf iPhone/iPad und die Chrome-Erweiterung fürs Surfen am Computer.' },
      { q: 'Kann ich die iPhone-App und die Chrome-Erweiterung zusammen nutzen?', a: 'Ja, mit demselben Konto. Premium deckt bis zu fünf Geräte ab.' },
      { q: 'Verbirgt die Chrome-Erweiterung meine IP vor Websites?', a: 'Für Seiten, die in Chrome über den Proxy geöffnet werden, sehen Websites die Adresse des Proxy-Servers.' },
    ],
  },

  'what-is-dns-leak': {
    h1: 'DNS-Leak-Test: Was ein DNS-Leak ist und wie Sie ihn beheben',
    lead:
      'Bei einem DNS-Leak fragt Ihr Gerät Webadressen am VPN vorbei ab, und Ihr Anbieter sieht weiter jede Seite, die Sie öffnen. So testen und beheben Sie das.',
    sections: [
      {
        title: 'Was ein DNS-Leak ist',
        body:
          'Bevor Ihr Smartphone eine Seite öffnet, fragt es einen DNS-Server nach deren Adresse. Mit VPN sollten diese Anfragen durch den Tunnel zum Resolver des VPN laufen. Ein Leak liegt vor, wenn sie stattdessen beim Internetanbieter, beim Mobilfunkanbieter oder beim WLAN-Betreiber landen. Die Seiten bleiben verschlüsselt, die Liste der besuchten Domains nicht.',
      },
      {
        title: 'Was ein Leak verrät und was nicht',
        body:
          'Wer die geleakten Anfragen erhält, sieht jede Domain und Ihre echte IP-Adresse und kann Ihr Surfen so Ihnen zuordnen. Seiteninhalte, Nachrichten und Passwörter sieht er nicht, die schützt weiterhin HTTPS. Ein Leak ist ein Datenschutzproblem, kein Zeichen dafür, dass jemand in Ihr Gerät eingedrungen ist.',
      },
      {
        title: 'Warum DNS-Leaks entstehen',
        body:
          'Meist hat eine Einstellung Vorrang vor dem VPN: ein von Hand eingetragener DNS-Server im WLAN oder Router, „Privates DNS“ unter Android, „Sicheres DNS“ im Browser oder ein altes VPN-Konfigurationsprofil. Andere Leaks entstehen, wenn das VPN kurz abbricht und Anfragen für einige Sekunden ins lokale Netz fallen, oder wenn das Netz IPv6 nutzt, das VPN aber nur IPv4 abdeckt. Seiten, die Sie per Split Tunneling am VPN vorbeischicken, tauchen erwartungsgemäß außerhalb auf.',
      },
      {
        title: 'DNS-Leak beheben: iPhone, Android und Mac',
        body:
          'iPhone und iPad: Einstellungen → WLAN → ⓘ → DNS konfigurieren auf „Automatisch“ stellen und unbekannte Profile unter Einstellungen → Allgemein → VPN und Geräteverwaltung entfernen. Android: „Privates DNS“ bei aktivem VPN auf „Aus“ oder „Automatisch“ stellen und in den VPN-Einstellungen „Durchgehend aktives VPN“ und „Verbindungen ohne VPN blockieren“ einschalten. Mac: manuelle Server unter Systemeinstellungen → WLAN → Details → DNS löschen. In Chrome oder Firefox sicheres DNS ausschalten oder auf denselben Resolver wie im VPN stellen. Danach neu verbinden und erneut testen.',
      },
      {
        title: 'So geht FollowNet mit DNS um',
        body:
          'Während FollowNet verbunden ist, wählen Sie unter Einstellungen → DNS, wer Anfragen beantwortet: Default, Cloudflare, Google, Quad9, AdGuard oder AdGuard Family. Einstellungen → Kill Switch blockiert das Internet, wenn das VPN unerwartet abbricht, damit beim Neuverbinden keine Anfragen ins lokale Netz rutschen. FollowNet läuft auf iPhone, iPad, Mac und Android mit einem Konto. Der Free-Tarif hat ein wöchentliches Datenlimit, das jeden Montag zurückgesetzt wird.',
        image: 'dns',
        imageCaption: 'DNS-Voreinstellungen in FollowNet: Default, Cloudflare, Google, AdGuard, AdGuard Family und Quad9.',
      },
      {
        title: 'Was ein Test nicht beweist',
        body:
          'Ein sauberes Ergebnis gilt für dieses Netz und diesen Moment. Testen Sie erneut, wenn Sie das Netz, die DNS-Voreinstellung oder Browser-Einstellungen ändern. Kein VPN kann null Leaks in jedem Sonderfall des Betriebssystems versprechen, halten Sie iOS, Android und macOS also aktuell. WebRTC- und IPv6-Leaks prüfen Sie auf unserer IP-Check-Seite: Sie läuft im Browser und speichert nichts.',
      },
    ],
    steps: {
      title: 'DNS-Leak-Test in zwei Minuten',
      items: [
        'VPN ausschalten und auf einer IP-Check-Seite den Namen Ihres Internetanbieters notieren.',
        'FollowNet verbinden oder das VPN, das Sie testen möchten.',
        'Eine DNS-Leak-Test-Seite wie dnsleaktest.com öffnen und den erweiterten Test starten.',
        'Serverliste lesen: Dort sollten nur Server Ihres VPN oder des gewählten DNS-Anbieters stehen, nie Ihr Internetanbieter.',
        'Im Mobilfunknetz und in einem anderen WLAN wiederholen.',
      ],
    },
    table: {
      title: 'Was Ihr DNS-Leak-Test bedeutet',
      head: ['Ergebnis', 'Bedeutung', 'Was tun'],
      rows: [
        ['Nur Server Ihres VPN oder gewählten DNS', 'Kein DNS-Leak', 'Nichts'],
        ['Ihr Internet- oder Mobilfunkanbieter', 'DNS-Leak', 'Manuelles DNS entfernen, neu verbinden, erneut testen'],
        ['Der DNS-Anbieter Ihres Browsers', 'Sicheres DNS im Browser übergeht das VPN', 'Ausschalten oder auf den VPN-Resolver stellen'],
        ['Server von Hotel, Büro oder Schule', 'Anfragen laufen über das lokale Netz', 'Login-Seite abschließen, neu verbinden, erneut testen'],
        ['Unbekannte Firma im Land des VPN-Servers', 'Meist Hosting- oder DNS-Partner des VPN', 'In Ordnung, solange es nicht Ihr Anbieter ist'],
        ['Leak nur nach einem Netzwechsel', 'Anfragen entwischen beim Neuverbinden', 'Kill Switch einschalten'],
      ],
    },
    bullets: [
      'Ein DNS-Leak zeigt Ihrem Anbieter trotz VPN, welche Seiten Sie besuchen',
      'Starten Sie den erweiterten Test, nicht nur den Standardtest',
      'Steht Ihr Anbieter in der Ergebnisliste, liegt ein Leak vor',
      'Manuelles, privates und sicheres DNS im Browser verursachen die meisten Leaks',
      'Ein Kill Switch verhindert Leaks, wenn das VPN abbricht',
    ],
    cta: CTA,
    faq: [
      { q: 'Ist ein DNS-Leak gefährlich?', a: 'Er verrät die besuchten Domains und Ihre echte IP an den Betreiber des Resolvers, meist Ihren Anbieter oder den WLAN-Betreiber. Seiteninhalte und Passwörter schützt weiterhin HTTPS.' },
      { q: 'Verrät ein DNS-Leak meine IP-Adresse?', a: 'Dem Resolver ja: Er sieht, von welcher Adresse jede Anfrage kommt. Die Websites selbst sehen weiterhin die Adresse des VPN-Servers.' },
      { q: 'Ist ein DNS-Leak-Test sicher?', a: 'Ja. Die Testseite lässt Ihr Gerät einige zufällige Namen abfragen und zeigt, welche Server gefragt haben. Sie installieren nichts und geben nicht mehr preis als bei jeder anderen Website.' },
      { q: 'Kann mein iPhone trotz VPN DNS leaken?', a: 'Ja, meist wegen eines alten Konfigurationsprofils, eines von Hand eingetragenen DNS-Servers für ein WLAN oder einer abgebrochenen Verbindung. Testen Sie nach jeder Änderung erneut.' },
      { q: 'Was ist DNS-Leak-Schutz?', a: 'Die VPN-App übernimmt Ihre DNS-Anfragen selbst und blockiert den Verkehr, wenn der Tunnel abbricht. In FollowNet wählen Sie den Resolver unter Einstellungen → DNS und schalten Einstellungen → Kill Switch ein.' },
      { q: 'Verhindert der Inkognito-Modus DNS-Leaks?', a: 'Nein. Inkognito speichert nur keinen Verlauf auf dem Gerät. Die Anfragen gehen genauso raus wie im normalen Fenster.' },
    ],
  },

  'vpn-hotel-wifi': {
    h1: 'VPN im Hotel-WLAN mit dem iPhone nutzen',
    lead:
      'Hotel-WLAN ist geteilt, oft veraltet und steckt fast immer hinter einer Anmeldeseite. Damit ist es einer der besten Orte für ein VPN – und einer der nervigsten, wenn man in der falschen Reihenfolge verbindet. So klappt es.',
    sections: [
      {
        title: 'Warum Hotelnetze ein VPN verdienen',
        body:
          'Alle Gäste teilen dasselbe Netz, die Technik wird selten aktualisiert, und Sie wissen nicht, wer es betreibt. Manche Hotels protokollieren Verkehr oder blenden eigene Seiten ein. Ein VPN verschlüsselt alles zwischen iPhone und VPN-Server, sodass weder andere Gäste noch der Betreiber sehen, welche Dienste Sie nutzen.',
      },
      {
        title: 'Erst die Anmeldeseite, dann das VPN',
        body:
          'Die meisten Hotels nutzen ein Captive Portal – die Seite, auf der Sie Zimmernummer eingeben oder Bedingungen akzeptieren. Sie braucht eine direkte Verbindung. Läuft das VPN schon, lädt die Seite womöglich nicht und der Tunnel erreicht das Internet nicht. Verbinden Sie sich mit dem WLAN, erledigen Sie das Portal in Safari, prüfen Sie, ob eine normale Seite lädt, und verbinden Sie dann FollowNet.',
      },
      {
        title: 'Die richtigen Einstellungen wählen',
        body:
          'In ruhigen Hotelnetzen ist das Profil Public Wi‑Fi ideal: WireGuard für Tempo, Quad9-DNS und automatisches Verbinden im WLAN. Manche Hotels drosseln oder blockieren VPN-Verkehr; dann wechseln Sie zum Profil Restricted, das Smart Connect aktiv lässt und auf AmneziaWG, Hysteria2 oder VLESS Reality ausweichen kann.',
        image: 'autoconnect',
        imageCaption: '„Nur WLAN“ startet das VPN automatisch in jedem Hotspot.',
      },
      {
        title: 'Das Tempo ehrlich prüfen',
        body:
          'Abends, wenn alle streamen, sind Hotelleitungen oft langsam. Starten Sie den Speed Test ohne und mit VPN im selben Netz. Ist der Unterschied groß, wählen Sie einen näheren Server oder lassen „Optimaler Standort“ entscheiden. Ein VPN kann keine Bandbreite hinzufügen, die das Hotel nicht hat.',
        image: 'speedtest',
        imageCaption: 'Der Speed Test zeigt Download, Upload, Latenz, Jitter und Paketverlust.',
      },
      {
        title: 'Speichern, was funktioniert',
        body:
          'Hotelketten nutzen oft in jedem Haus dieselbe Netztechnik. Haben Sie eine funktionierende Kombination aus Protokoll, DNS und Server gefunden, speichern Sie sie als eigenes Netzwerkprofil, benannt nach der Kette. Beim nächsten Mal genügt ein Tipp.',
      },
      {
        title: 'Wenn die Verbindung ständig abbricht',
        body:
          'Manche Portale melden Sie alle paar Stunden oder jeden Tag ab. Leitet das VPN plötzlich keinen Verkehr mehr, trennen Sie es, öffnen Safari und prüfen, ob die Anmeldeseite zurück ist, melden sich erneut an und verbinden wieder. Das ist die Hotelregel, kein VPN-Fehler.',
      },
    ],
    steps: {
      title: 'Ablauf im Hotel-WLAN',
      items: [
        'Mit dem Hotel-WLAN verbinden und die Anmeldeseite in Safari erledigen.',
        'Eine normale Website öffnen, um zu prüfen, dass das Internet geht.',
        'FollowNet mit dem Profil Public Wi‑Fi oder Smart verbinden.',
        'Verbindet es nicht oder hängen Seiten, zum Profil Restricted wechseln.',
        'Speed Test starten und bei Bedarf einen näheren Server wählen.',
        'Die funktionierende Einstellung als eigenes Profil für diese Hotelkette speichern.',
      ],
    },
    bullets: [
      'Geteilte Hotelnetze sind ein Paradefall fürs VPN',
      'Immer zuerst die Anmeldeseite erledigen',
      'Public Wi‑Fi für ruhige Netze, Restricted für schwierige',
      'Der Speed Test zeigt, ob Hotel oder Server bremst',
      'Pro Hotelkette ein funktionierendes Profil speichern',
    ],
    cta: CTA,
    faq: [
      { q: 'Warum öffnet sich die Hotel-Anmeldeseite mit VPN nicht?', a: 'Das Portal braucht eine direkte Verbindung. Trennen, Anmeldung erledigen, neu verbinden.' },
      { q: 'Ist Hotel-WLAN mit Passwort sicher?', a: 'Ein gemeinsames Passwort schützt vor Außenstehenden, nicht vor anderen Gästen oder dem Betreiber. Ein VPN ergänzt diese fehlende Ebene.' },
      { q: 'Macht ein VPN langsames Hotel-WLAN schneller?', a: 'Nein. Es kann helfen, wenn das Hotel bestimmte Dienste drosselt, aber keine Bandbreite hinzufügen.' },
      { q: 'Reicht Free für einen Hotelaufenthalt?', a: 'Für Surfen, Messenger und Mail meist ja. Abendliches Streaming verbraucht das Wochenvolumen schnell; Premium ist unbegrenzt.' },
    ],
  },

  'vpn-airport-wifi': {
    h1: 'Flughafen-WLAN und VPN: privat bleiben auf Reisen',
    lead:
      'Flughafen-WLAN ist kostenlos, überfüllt und voller ähnlich klingender Netze. Ein VPN hält Ihren Verkehr verschlüsselt, während Sie auf den Flug warten. So verbinden Sie sich sicher, das können Sie vom Tempo erwarten, und so reicht ein begrenztes Free-Volumen länger.',
    sections: [
      {
        title: 'Typische Risiken am Flughafen',
        body:
          'Tausende Menschen teilen dieselben Hotspots, und ein gefälschtes Netz mit offiziell klingendem Namen ist leicht erstellt. Prüfen Sie vor dem Verbinden den offiziellen Netznamen auf den Schildern im Flughafen. Danach verschlüsselt ein VPN Ihren Verkehr, sodass weder das Netz noch andere Reisende sehen, was Sie tun.',
      },
      {
        title: 'In der richtigen Reihenfolge verbinden',
        body:
          'Flughafennetze haben fast immer eine Anmeldeseite. Verbinden Sie sich mit dem Netz, erledigen Sie die Seite (manchmal mit E-Mail oder Werbung), prüfen Sie, ob eine normale Website lädt, und tippen Sie erst dann in FollowNet auf Verbinden. Mit „Nur WLAN“ startet das VPN nach dem Portal von selbst.',
      },
      {
        title: 'Mit Überlastung rechnen',
        body:
          'Zu Stoßzeiten kann Flughafen-WLAN sehr langsam sein. Wählen Sie einen nahen Server oder „Optimaler Standort“ und starten Sie vor großen Downloads den Speed Test. Ist das WLAN unbrauchbar, wechseln Sie zu mobilen Daten – FollowNet funktioniert auch über LTE, und „Immer“ hält es in beiden Netzen aktiv.',
        image: 'servers',
        imageCaption: 'Einen nahen Standort wählen oder „Optimaler Standort“ entscheiden lassen.',
      },
      {
        title: 'Das Free-Volumen strecken',
        body:
          'Video-Streaming verbraucht das Wochenvolumen am schnellsten. Laden Sie Filme und Musik vor der Reise zu Hause herunter, nutzen Sie das VPN am Gate für Messenger, Mail, Banking und Surfen und verzichten Sie auf unnötige Speed Tests. Das verbleibende Volumen sehen Sie in der Statistik; wer oft fliegt, hebt das Limit mit Premium auf.',
        image: 'stats',
        imageCaption: 'Die Statistik zeigt, wie viel vom Wochenvolumen übrig ist.',
      },
      {
        title: 'Roaming und Ankunft',
        body:
          'Nach der Landung sind Sie vielleicht mit einer ausländischen SIM oder im Roaming unterwegs. Lassen Sie Smart Connect an: Manche Netze im Ausland behandeln VPN-Verkehr anders, und Smart Connect weicht auf ein funktionierendes Protokoll aus. Das Profil Travel nutzt IKEv2, das den Wechsel zwischen Flughafen-WLAN und Mobilfunk gut verkraftet.',
      },
    ],
    steps: {
      title: 'Vor der Reise und am Flughafen',
      items: [
        'Zu Hause: FollowNet installieren, anmelden und Inhalte offline herunterladen.',
        '„Nur WLAN“ einstellen oder das Profil Travel anwenden.',
        'Am Flughafen den offiziellen WLAN-Namen auf den Schildern prüfen.',
        'Verbinden und die Anmeldeseite erledigen.',
        'FollowNet verbinden lassen und wie gewohnt surfen, schreiben und arbeiten.',
      ],
    },
    bullets: [
      'Offiziellen Netznamen prüfen – gefälschte Hotspots gibt es',
      'Erst die Anmeldeseite, dann das VPN',
      'Einen nahen Server wählen – Flughäfen sind überlastet',
      'Videos vorher laden, um Free-Volumen zu sparen',
      'Profil Travel und Smart Connect helfen in ausländischen Netzen',
    ],
    cta: CTA,
    faq: [
      { q: 'Ist Flughafen-WLAN gefährlich?', a: 'Es wird mit vielen Fremden geteilt und ist leicht nachzuahmen. Das offizielle Netz plus VPN beseitigt im Alltag die meisten Risiken.' },
      { q: 'Flughafen-WLAN oder mobile Daten?', a: 'Mobile Daten sind meist sicherer und manchmal schneller. Wenn Sie WLAN nutzen, lassen Sie das VPN an.' },
      { q: 'Warum ist das VPN am Flughafen langsam?', a: 'Meist ist das WLAN selbst überlastet. Ein naher Server hilft; Bandbreite hinzufügen kann das VPN nicht.' },
      { q: 'Funktioniert FollowNet im Ausland?', a: 'Ja, im Rahmen der lokalen Gesetze. Smart Connect passt sich an unterschiedliche Netzbedingungen an.' },
    ],
  },

  'vpn-for-remote-work': {
    h1: 'VPN für Remote-Arbeit: das iPhone im Café, Coworking und unterwegs schützen',
    lead:
      'Remote-Arbeit heißt E-Mail, Dokumente und Anrufe über Netze, die Sie nicht kontrollieren. Ein persönliches VPN hält diesen Verkehr verschlüsselt. Hier ist eine praktische Einrichtung für Remote-Arbeitende – und wo die Regeln Ihres Arbeitgebers Vorrang haben.',
    sections: [
      {
        title: 'Warum Remote-Arbeit Verschlüsselung braucht',
        body:
          'Ihr Tag beginnt vielleicht im Heim-WLAN, geht im Café weiter und endet im Coworking-Space oder im Zug. Jedes Netz betreibt jemand anderes. Ein VPN verschlüsselt den Weg für Mail, Chat, Cloud-Dokumente und Videoanrufe, sodass der Netzbetreiber weder sieht, welche Dienste Sie nutzen, noch unverschlüsselten Verkehr manipulieren kann.',
      },
      {
        title: 'Persönliches VPN und Firmen-VPN',
        body:
          'Stellt Ihr Unternehmen ein eigenes VPN für interne Systeme bereit, nutzen Sie es – die Firmenrichtlinie hat Vorrang, und FollowNet ist kein Ersatz dafür. FollowNet ist ein persönliches VPN: Es schützt Ihr Gerät in öffentlichen Netzen und ist ideal für Freiberufler, Auftragnehmer und alle ohne Firmen-VPN.',
      },
      {
        title: 'Empfohlene Einrichtung',
        body:
          'Stellen Sie „Nur WLAN“ ein, damit das VPN bei jedem Hotspot startet. Lassen Sie das Protokoll auf Smart für Zuverlässigkeit in wechselnden Netzen. Wählen Sie für wichtige Anrufe einen Server nahe bei Ihnen oder Ihren Gesprächspartnern – bei Video zählt die Latenz mehr als der Download.',
        image: 'autoconnect',
        imageCaption: '„Nur WLAN“ schützt Sie in jedem Café automatisch.',
      },
      {
        title: 'Anrufqualität vorher prüfen',
        body:
          'Starten Sie den Speed Test zehn Minuten vor einem Meeting. Achten Sie auf Latenz und Jitter, nicht nur auf den Download: Hoher Jitter sorgt selbst bei schneller Leitung für abgehackten Ton. Sieht es schlecht aus, versuchen Sie einen anderen nahen Server oder führen den Anruf über mobile Daten.',
        image: 'speedtest',
        imageCaption: 'Für Videoanrufe zählen Jitter und Paketverlust am meisten.',
      },
      {
        title: 'Telefon und Laptop mit einem Konto',
        body:
          'Nutzen Sie FollowNet auf dem iPhone für alle Apps und die FollowNet-Erweiterung für Chrome am Laptop für browserbasierte Arbeit – Webmail, Google Docs, Notion, CRM. Ein Premium-Abo deckt bis zu fünf Geräte ab. Denken Sie daran: Die Chrome-Erweiterung schützt nur Chrome-Tabs, keine Desktop-Apps wie Slack oder Zoom.',
      },
      {
        title: 'Wenn Free nicht reicht',
        body:
          'Tägliche Videoanrufe und große Uploads verbrauchen viel Volumen. Arbeiten Sie täglich remote, ist das unbegrenzte Premium die praktische Wahl; Free passt gut für gelegentliche Café-Sitzungen.',
      },
    ],
    steps: {
      title: 'Checkliste für Remote-Arbeit',
      items: [
        'FollowNet auf dem iPhone installieren und anmelden.',
        'Einstellungen → Automatisch verbinden → Nur WLAN.',
        'Die FollowNet-Erweiterung für Chrome am Laptop mit derselben E-Mail hinzufügen.',
        'Vor Anrufen den Speed Test starten und bei hohem Jitter einen nahen Server wählen.',
        'Für interne Systeme die VPN-Richtlinie des Arbeitgebers befolgen.',
      ],
    },
    bullets: [
      'Verschlüsselt Mail, Chat, Dokumente und Anrufe in öffentlichen Netzen',
      'Das Firmen-VPN nutzen, wenn die Richtlinie es verlangt',
      '„Nur WLAN“ erspart das Dran-Denken',
      'Vor wichtigen Anrufen auf Latenz und Jitter achten',
      'Ein Konto für iPhone und Chrome; Premium deckt fünf Geräte ab',
    ],
    cta: CTA,
    faq: [
      { q: 'Kann ich FollowNet zusammen mit dem Firmen-VPN nutzen?', a: 'iOS betreibt jeweils ein VPN. Nutzen Sie das Firmen-VPN für interne Systeme und sonst FollowNet.' },
      { q: 'Verschlechtert ein VPN Videoanrufe?', a: 'Es fügt etwas Latenz hinzu. Ein naher Server hält sie minimal; der Speed Test zeigt den echten Effekt.' },
      { q: 'Schützt FollowNet Slack oder Zoom am Laptop?', a: 'Die Chrome-Erweiterung deckt nur Browser-Tabs ab. Auf dem iPhone schützt die App jede App, auch Slack und Zoom.' },
      { q: 'Sieht FollowNet meine Arbeitsdaten?', a: 'Verkehr in HTTPS bleibt Ende-zu-Ende verschlüsselt. Was FollowNet verarbeitet, steht in der Datenschutzerklärung.' },
    ],
  },

  'wireguard-vs-ikev2': {
    h1: 'WireGuard oder IKEv2 auf dem iPhone: welches VPN-Protokoll nehmen?',
    lead:
      'WireGuard und IKEv2 sind die zwei verbreitetsten VPN-Protokolle unter iOS, und FollowNet unterstützt beide. Praktisch sind sie gleich sicher; der Unterschied liegt im Tempo, im Verhalten beim Netzwechsel und darin, wie leicht Netze sie erkennen.',
    sections: [
      {
        title: 'WireGuard kurz erklärt',
        body:
          'WireGuard ist ein modernes Protokoll mit kleiner, prüfbarer Codebasis und aktueller Kryptografie. Es verbindet sich schnell, hat wenig Overhead und ist in stabilen Heim- und Büronetzen meist die schnellste Option. Weil sein Verkehr ein erkennbares Muster hat, drosseln oder blockieren manche Netze es.',
      },
      {
        title: 'IKEv2 kurz erklärt',
        body:
          'IKEv2 ist ein etablierter Standard mit nativer Unterstützung in iOS. Seine Stärke ist Mobilität: Wenn Sie vom WLAN ins LTE wechseln oder durch Gebiete mit lückenhafter Abdeckung fahren, setzt es den Tunnel sanft fort. Es ist etwas schwerer als WireGuard und kann in restriktiven Netzen ebenfalls blockiert werden.',
      },
      {
        title: 'Tempo',
        body:
          'In einem ruhigen Netz ist WireGuard meist etwas schneller und hat weniger Latenz. Der Unterschied ist oft klein im Vergleich zur Serverentfernung. Messen Sie selbst: Verbinden Sie sich mit jedem Protokoll zum selben Server und starten Sie zweimal den Speed Test.',
        image: 'speedtest',
        imageCaption: 'Protokolle auf demselben Server mit dem Speed Test vergleichen.',
      },
      {
        title: 'Netzwechsel',
        body:
          'Wenn Sie pendeln, reisen oder viel unterwegs sind, merkt man das Wiederverbindungsverhalten von IKEv2 – weniger Hänger, wenn das Telefon zwischen Netzen wechselt. Deshalb nutzt das Profil Travel in FollowNet standardmäßig IKEv2.',
      },
      {
        title: 'Wenn keines funktioniert',
        body:
          'Manche Netze stören beide. Dann nutzen Sie Smart Connect: Es weicht auf AmneziaWG (eine WireGuard-Variante mit verändertem Verkehrsmuster), Hysteria2 (über QUIC, gut bei Paketverlust) oder VLESS Reality (sieht wie gewöhnliches HTTPS aus) aus. Das Profil Restricted hält diese Kette standardmäßig aktiv.',
        image: 'protocol',
        imageCaption: 'WireGuard oder IKEv2 manuell wählen oder Smart anlassen.',
      },
    ],
    table: {
      title: 'WireGuard und IKEv2',
      head: ['', 'WireGuard', 'IKEv2'],
      rows: [
        ['Tempo in stabilen Netzen', 'Meist am schnellsten', 'Schnell, etwas mehr Overhead'],
        ['Wechsel WLAN ↔ LTE', 'Gut', 'Sehr gut, setzt sanft fort'],
        ['Verbindungsaufbau', 'Sehr schnell', 'Schnell'],
        ['Blockiert in restriktiven Netzen', 'Manchmal', 'Manchmal'],
        ['FollowNet-Profil', 'Public Wi‑Fi', 'Travel'],
      ],
    },
    steps: {
      title: 'In zwei Minuten das passende finden',
      items: [
        'Mit WireGuard zu einem nahen Server verbinden und den Speed Test starten.',
        'Auf IKEv2 am selben Server wechseln und erneut testen.',
        'Sind Sie meist am selben Ort, das schnellere behalten.',
        'Sind Sie viel unterwegs, IKEv2 oder das Profil Travel bevorzugen.',
        'Verbindet keines, zurück zu Smart und ausweichen lassen.',
      ],
    },
    bullets: [
      'Beide sind sicher; der Unterschied ist Tempo und Mobilität',
      'WireGuard: am schnellsten in stabilen Netzen',
      'IKEv2: am besten beim Wechsel zwischen WLAN und LTE',
      'Smart Connect weicht auf AmneziaWG, Hysteria2 oder VLESS Reality aus',
      'Im eigenen Netz mit dem Speed Test messen',
    ],
    cta: CTA,
    faq: [
      { q: 'Welches ist sicherer?', a: 'Beide nutzen bei korrekter Umsetzung starke moderne Kryptografie. Wählen Sie nach Tempo und Mobilität, nicht nach Sicherheit.' },
      { q: 'Welches verbraucht weniger Akku?', a: 'WireGuard ist meist etwas sparsamer, im Alltag ist der Unterschied aber gering.' },
      { q: 'Kann FollowNet für mich wählen?', a: 'Ja. Smart Connect wählt das Protokoll je Netz und wechselt, wenn eines ausfällt.' },
      { q: 'Sind beide in Free verfügbar?', a: 'Die Verfügbarkeit richtet sich nach Ihrem Tarif in der App; die Kernprotokolle gibt es in Free im Rahmen des Wochenvolumens.' },
    ],
  },

  'what-is-kill-switch-vpn': {
    h1: 'Was ist ein VPN-Kill-Switch und wie funktioniert er auf iPhone und in Chrome?',
    lead:
      'Ein Kill Switch ist ein Sicherheitsnetz: Bricht die VPN-Verbindung ab, verhindert er, dass Verkehr ungeschützt weiterfließt. Wie das funktioniert, hängt von der Plattform ab. Hier steht, was das auf dem iPhone und in der FollowNet-Erweiterung für Chrome bedeutet und wie Sie alles so einrichten, dass ein Abbruch Sie nicht bloßstellt.',
    sections: [
      {
        title: 'Welches Problem ein Kill Switch löst',
        body:
          'VPN-Verbindungen können abbrechen – schwaches Signal, Netzwechsel, Serverneustart. Für einige Sekunden senden Apps dann womöglich Verkehr außerhalb des Tunnels über das lokale Netz. In einem Hotspot, dem Sie nicht trauen, ist genau das zu vermeiden. Ein Kill Switch blockiert den Verkehr, bis der Tunnel wieder steht.',
      },
      {
        title: 'Am Computer: der Kill Switch in Chrome',
        body:
          'Die FollowNet-Erweiterung für Chrome enthält einen Browser-Kill-Switch. Ist er aktiv, lädt Chrome keine Seiten mehr, wenn die Proxy-Verbindung ausfällt, statt still auf eine direkte Verbindung zurückzufallen. Er gilt nur für Chrome: Andere Browser und Desktop-Apps sind nicht betroffen.',
      },
      {
        title: 'Auf dem iPhone: wie iOS damit umgeht',
        body:
          'iOS verwaltet VPN-Tunnel auf Systemebene über Network Extension. FollowNet stützt sich auf dieses Systemverhalten und Regeln für automatisches Verbinden, um den Tunnel schnell zurückzuholen: Mit „Immer“ startet das VPN in jedem Netz automatisch neu. Einen Zauberschalter, der in jedem iOS-Sonderfall null Pakete garantiert, versprechen wir nicht – das kann kein ehrliches iOS-VPN.',
        image: 'autoconnect',
        imageCaption: '„Immer“ startet das VPN in jedem Netz neu.',
      },
      {
        title: 'Einstellungen gegen Leaks auf dem iPhone',
        body:
          'Nutzen Sie in unsicheren Netzen „Immer“. Lassen Sie das Protokoll auf Smart, damit ein ausfallendes Protokoll ersetzt wird, statt Sie ungeschützt zu lassen. In schwierigen Netzen wenden Sie das Profil Restricted an, das Smart Connect mit „Immer“ und dem schnellsten Server kombiniert. Ein Widget auf dem Home-Bildschirm zeigt auf einen Blick, ob Sie geschützt sind.',
      },
      {
        title: 'Was ein Kill Switch nicht kann',
        body:
          'Er verhindert keine Leaks, die Sie selbst verursachen – Anmeldungen, geteilter Standort, installierte Tracking-Apps. Er hält Sie auch nicht in einem kaputten Netz online; er verhindert nur, dass Verkehr ungeschützt rausgeht, während das VPN neu verbindet.',
      },
    ],
    table: {
      title: 'Kill-Switch-Verhalten je Plattform',
      head: ['', 'FollowNet iOS', 'FollowNet Chrome'],
      rows: [
        ['Umfang', 'Ganzes Gerät, solange verbunden', 'Chrome-Tabs'],
        ['Mechanismus', 'iOS Network Extension + automatisches Verbinden', 'Kill-Switch-Einstellung im Browser'],
        ['Wenn die Verbindung abbricht', 'Automatisches Verbinden baut den Tunnel neu auf', 'Chrome lädt keine Seiten mehr'],
        ['Empfohlene Einstellung', '„Immer“ oder Profil Restricted', 'Kill Switch an'],
      ],
    },
    steps: {
      title: 'Den Schutz aktivieren',
      items: [
        'iPhone: Einstellungen → Automatisch verbinden → Immer.',
        'iPhone: Protokoll auf Smart lassen oder Profil Restricted anwenden.',
        'Chrome: Einstellungen der FollowNet-Erweiterung öffnen und Kill Switch aktivieren.',
        'Das FollowNet-Widget zum Home-Bildschirm hinzufügen, um den Status zu sehen.',
      ],
    },
    bullets: [
      'Ein Kill Switch blockiert Verkehr, wenn das VPN abbricht',
      'Chrome-Erweiterung: eigener Browser-Kill-Switch',
      'iPhone: iOS Network Extension plus „Immer“',
      'Smart Connect ersetzt ein ausfallendes Protokoll automatisch',
      'Kein Kill Switch schützt vor eigenen Anmeldungen und Apps',
    ],
    cta: CTA,
    faq: [
      { q: 'Hat FollowNet einen Kill Switch auf dem iPhone?', a: 'FollowNet nutzt die VPN-Verwaltung von iOS mit automatischem Verbinden, um den Tunnel wiederherzustellen; den ausdrücklichen Kill-Switch-Schalter gibt es in der Chrome-Erweiterung.' },
      { q: 'Blockiert ein Kill Switch mein Internet komplett?', a: 'Nur solange das VPN neu verbindet. Ist das Netz selbst ausgefallen, sind Sie ohnehin offline.' },
      { q: 'Sollte ich immer einen Kill Switch nutzen?', a: 'In unsicheren Netzen ja. Zu Hause ist er optional.' },
      { q: 'Wirkt der Chrome-Kill-Switch auf andere Browser?', a: 'Nein, nur auf Chrome mit der FollowNet-Erweiterung.' },
    ],
  },

  'vpn-not-connecting-iphone': {
    h1: 'VPN verbindet sich nicht auf dem iPhone? Lösung Schritt für Schritt',
    lead:
      'Wenn ein VPN nicht verbindet, ist die Ursache fast immer eine von fünf: die iOS-Berechtigung, eine WLAN-Anmeldeseite, das Datenlimit, ein Netz, das das Protokoll blockiert, oder ein vorübergehender Fehler. Gehen Sie die Liste der Reihe nach durch – die meisten Probleme sind nach den ersten drei Schritten gelöst.',
    sections: [
      {
        title: '1. Die iOS-VPN-Berechtigung prüfen',
        body:
          'Haben Sie bei der iOS-Abfrage „Nicht erlauben“ getippt oder wurde die VPN-Konfiguration entfernt, kann FollowNet den Tunnel nicht starten. Öffnen Sie FollowNet und tippen Sie erneut auf Verbinden – iOS fragt noch einmal. In den iOS-Einstellungen → VPN sehen Sie, ob die FollowNet-Konfiguration vorhanden ist.',
      },
      {
        title: '2. Eine WLAN-Anmeldeseite erledigen',
        body:
          'Hotels, Flughäfen, Züge und manche Cafés verlangen eine Anmeldung im Captive Portal, bevor das Internet funktioniert. Trennen Sie das VPN, öffnen Sie Safari, erledigen Sie die Seite, prüfen Sie, ob eine normale Website lädt, und verbinden Sie erneut.',
      },
      {
        title: '3. Das Datenvolumen prüfen',
        body:
          'Im Free-Tarif pausieren neue Verbindungen, wenn das Wochenvolumen aufgebraucht ist. Öffnen Sie die Statistik, um den Rest zu sehen. Warten Sie auf die wöchentliche Erneuerung oder wechseln Sie zu Premium mit unbegrenztem Volumen.',
        image: 'stats',
        imageCaption: 'Die Statistik zeigt Wochenlimit und Verbrauch.',
      },
      {
        title: '4. Smart Connect das Netz überlassen',
        body:
          'Manche Netze blockieren oder bremsen bestimmte Protokolle. Stellen Sie das Protokoll auf Smart, damit FollowNet automatisch ausweichen kann. Klappt es weiterhin nicht, wenden Sie das Profil Restricted an oder versuchen manuell AmneziaWG, Hysteria2 oder VLESS Reality. Probieren Sie auch einen anderen Server – ein Standort kann ausgelastet oder kurz nicht erreichbar sein.',
        image: 'protocol',
        imageCaption: 'Einstellungen → VPN-Protokoll: Smart ist die robusteste Wahl.',
      },
      {
        title: '5. Einen Aussetzer ausschließen',
        body:
          'Flugmodus ein- und ausschalten, das WLAN vergessen und neu verbinden oder auf mobile Daten wechseln, um zu sehen, ob das Netz das Problem ist. Prüfen Sie, ob FollowNet und iOS aktuell sind. Als letzter Schritt die VPN-Konfiguration in den iOS-Einstellungen → VPN entfernen und in FollowNet erneut verbinden, um sie neu anzulegen.',
      },
      {
        title: 'Verbunden, aber nichts lädt',
        body:
          'Zeigt FollowNet „Verbunden“, aber Seiten laden nicht, stört das Netz vermutlich das Protokoll. Wechseln Sie Protokoll oder Server und starten Sie den Speed Test, um zu prüfen, ob Verkehr durchgeht. FollowNet prüft echten Verkehr, bevor eine Sitzung als gesund gilt, doch Netze können sich mitten in der Sitzung ändern.',
      },
    ],
    steps: {
      title: 'Schnelle Checkliste',
      items: [
        'Auf Verbinden tippen und die VPN-Konfiguration erlauben, wenn iOS fragt.',
        'Trennen, die WLAN-Anmeldeseite in Safari erledigen, neu verbinden.',
        'Restvolumen in der Statistik prüfen (Free-Tarif).',
        'Protokoll auf Smart stellen oder Profil Restricted anwenden.',
        'Einen anderen Server wählen.',
        'Flugmodus umschalten oder auf mobile Daten wechseln, um das Netz zu testen.',
        'FollowNet und iOS aktualisieren; die VPN-Konfiguration bei Bedarf neu anlegen.',
      ],
    },
    table: {
      title: 'Symptom und wahrscheinliche Ursache',
      head: ['Symptom', 'Wahrscheinliche Ursache', 'Lösung'],
      rows: [
        ['Verbinden tut nichts', 'VPN-Berechtigung fehlt', 'iOS-Abfrage erlauben'],
        ['Geht über LTE, nicht im WLAN', 'Captive Portal oder blockiertes Protokoll', 'Anmelden; Smart oder Restricted nutzen'],
        ['Mitten in der Woche ausgefallen', 'Free-Volumen verbraucht', 'Erneuerung abwarten oder upgraden'],
        ['Verbunden, aber keine Seiten', 'Protokoll wird gestört', 'Protokoll oder Server wechseln'],
        ['Geht nirgends', 'Vorübergehender Fehler', 'Flugmodus, Update, Konfiguration neu anlegen'],
      ],
    },
    bullets: [
      'Meist: Berechtigung, Anmeldeseite oder Datenlimit',
      'Smart Connect und Profil Restricted meistern schwierige Netze',
      'Einen anderen Server versuchen, bevor man die App für kaputt hält',
      'Mit mobilen Daten testen, um Netz- von App-Problemen zu trennen',
      'Die VPN-Konfiguration neu anzulegen behebt seltene iOS-Fehler',
    ],
    cta: CTA,
    faq: [
      { q: 'Warum geht das VPN über LTE, aber nicht im WLAN?', a: 'Das WLAN braucht vermutlich eine Anmeldung oder blockiert das Protokoll. Anmelden und Smart Connect nutzen.' },
      { q: 'Ich habe versehentlich „Nicht erlauben“ getippt. Was nun?', a: 'Tippen Sie in FollowNet erneut auf Verbinden; iOS zeigt die Abfrage nochmals.' },
      { q: 'Hilft eine Neuinstallation?', a: 'Selten nötig. Die VPN-Konfiguration über iOS-Einstellungen → VPN neu anzulegen erledigt meist dasselbe.' },
      { q: 'An wen wende ich mich, wenn nichts hilft?', a: 'Schreiben Sie an support@follow-net.com mit Netztyp, Protokoll und Uhrzeit des Problems.' },
    ],
  },

  'vpn-slow-iphone': {
    h1: 'VPN langsam auf dem iPhone? Ursache finden und beschleunigen',
    lead:
      'Etwas langsamer mit VPN ist normal, viel langsamer nicht. Der Trick: erst messen, dann ändern. Dieser Ratgeber zeigt, wie Sie herausfinden, ob Netz, Server oder Protokoll bremst – und was jeweils hilft.',
    sections: [
      {
        title: 'Zuerst messen',
        body:
          'Trennen Sie das VPN und machen Sie einen Geschwindigkeitstest als Ausgangswert. Verbinden Sie dann FollowNet und starten Sie den eingebauten Speed Test im selben Netz. Vergleichen Sie Download, Upload, Latenz und Jitter. Ist schon der Ausgangswert langsam, liegt es am Netz, nicht am VPN.',
        image: 'speedtest',
        imageCaption: 'FollowNet Speed Test: Download, Upload, Latenz, Jitter und Verlust.',
      },
      {
        title: 'Die Serverentfernung zählt am meisten',
        body:
          'Jede zusätzliche tausend Kilometer bringen Latenz. Ein Server auf einem anderen Kontinent macht aus einer schnellen Leitung eine träge. Nutzen Sie „Optimaler Standort“ oder wählen Sie den nächsten Server mit dem niedrigsten Ping. Ferne Server nur, wenn Sie genau diese Region brauchen.',
        image: 'servers',
        imageCaption: 'Der Ping neben jedem Standort hilft, einen nahen, schnellen Server zu wählen.',
      },
      {
        title: 'Ein anderes Protokoll versuchen',
        body:
          'In stabilen Netzen ist WireGuard meist am schnellsten. Drosselt das Netz VPN-Verkehr, kann WireGuard kriechen, während AmneziaWG, Hysteria2 oder VLESS Reality besser laufen. Smart Connect erledigt das automatisch; zum manuellen Vergleich das Protokoll in den Einstellungen wechseln und am selben Server erneut testen.',
      },
      {
        title: 'Stoßzeiten und volle Netze',
        body:
          'Abends in Hotels, Zügen und Flughäfen teilen sich alle die Bandbreite. Schwaches Mobilfunksignal begrenzt das Tempo auch ohne VPN. Zeigt der Test hohen Paketverlust, liegt es an der Funkverbindung – näher an den Router oder ans Fenster gehen oder zwischen WLAN und LTE wechseln.',
      },
      {
        title: 'Anrufe und Spiele: auf Jitter achten',
        body:
          'Für Videoanrufe und Online-Spiele zählen Latenz und Jitter mehr als der Download. Eine 200-Mbit/s-Leitung mit hohem Jitter ruckelt trotzdem. Wählen Sie den nächsten Server und in stabilen Netzen WireGuard.',
      },
      {
        title: 'Wenn Ausschalten die Antwort ist',
        body:
          'Bei schwachem LTE oder in einem vertrauenswürdigen Heimnetz ist manchmal kein VPN am schnellsten. Das ist Physik: Verschlüsselung und der Umweg über einen Server kosten immer etwas. „Nur WLAN“ gibt Ihnen Schutz in Hotspots, ohne die mobilen Daten zu beeinflussen.',
      },
    ],
    steps: {
      title: 'Fehlersuche in der richtigen Reihenfolge',
      items: [
        'Geschwindigkeitstest ohne VPN als Ausgangswert.',
        'Verbinden und den FollowNet Speed Test im selben Netz starten.',
        'Auf „Optimaler Standort“ oder den nächsten Server mit niedrigem Ping wechseln.',
        'WireGuard und Smart Connect am selben Server vergleichen.',
        'Bei hohem Verlust das Signal verbessern oder zwischen WLAN und LTE wechseln.',
        'Bei überlastetem Netz zu einer ruhigeren Zeit erneut testen.',
      ],
    },
    table: {
      title: 'Was die Werte bedeuten',
      head: ['Ergebnis', 'Bedeutung', 'Maßnahme'],
      rows: [
        ['Schon ohne VPN langsam', 'Das Netz bremst', 'Netz wechseln oder warten'],
        ['Hohe Latenz nur mit VPN', 'Server zu weit weg', 'Näheren Server wählen'],
        ['Download fällt mit VPN stark ab', 'Protokoll wird gedrosselt', 'Smart oder anderes Protokoll'],
        ['Hoher Jitter oder Verlust', 'Instabile Funkverbindung', 'Signal verbessern, WLAN/LTE wechseln'],
      ],
    },
    bullets: [
      'Immer mit einem Ausgangswert ohne VPN vergleichen',
      'Die Serverentfernung ist der größte Faktor',
      'Gedrosselte Netze bevorzugen AmneziaWG, Hysteria2 oder VLESS Reality',
      'Für Anrufe und Spiele zählt Jitter mehr als Mbit/s',
      'Etwas Overhead ist normal und unvermeidlich',
    ],
    cta: CTA,
    faq: [
      { q: 'Wie viel langsamer sollte ein VPN sein?', a: 'Mit nahem Server oft nur wenig. Ferne Server und überlastete Netze vergrößern den Unterschied.' },
      { q: 'Ist Premium schneller als Free?', a: 'Die Verschlüsselung ist gleich. Premium bietet mehr Standorte und damit eher einen näheren oder weniger ausgelasteten Server.' },
      { q: 'Verbraucht der Speed Test Volumen?', a: 'Ja, er lädt Daten herunter und hoch. In Free nicht wiederholt starten.' },
      { q: 'Warum ist das VPN zu Hause schnell, im Café langsam?', a: 'Das Café-Netz ist langsamer oder drosselt VPN-Verkehr. Smart Connect und einen nahen Server versuchen.' },
    ],
  },

  'captive-portal-vpn-iphone': {
    h1: 'Captive Portals und VPN auf dem iPhone: WLAN in Hotel, Flughafen und Zug',
    lead:
      'Ein Captive Portal ist die Anmeldeseite, die manche WLANs zeigen, bevor sie Sie ins Internet lassen. Es ist der häufigste Grund, warum ein VPN im öffentlichen WLAN „nicht funktioniert“. Hier steht, warum – und die einfache Reihenfolge, die das Problem vermeidet.',
    sections: [
      {
        title: 'Was ein Captive Portal ist',
        body:
          'Hotels, Flughäfen, Züge, Cafés und Veranstaltungsorte fangen oft Ihre erste Webanfrage ab und zeigen eine Seite: Zimmernummer eingeben, Bedingungen akzeptieren, Werbung ansehen oder E-Mail angeben. Bis Sie sie erledigt haben, blockiert das Netz normalen Internetzugang. iOS erkennt das meist und öffnet automatisch ein kleines Anmeldefenster.',
      },
      {
        title: 'Warum es mit dem VPN kollidiert',
        body:
          'Ein VPN will alles durch einen verschlüsselten Tunnel zu seinem Server schicken. Doch bevor das Portal erledigt ist, blockiert das Netz genau diese Verbindung. Ergebnis: Das VPN scheint nicht zu verbinden oder verbindet, lädt aber nichts. Nichts ist kaputt – das Netz hat Sie nur noch nicht hereingelassen.',
      },
      {
        title: 'Die richtige Reihenfolge',
        body:
          'Mit ausgeschaltetem VPN dem Netz beitreten, das Portal im iOS-Fenster oder in Safari erledigen, prüfen, ob eine normale Website lädt, und erst dann FollowNet verbinden. Mit automatischem Verbinden im WLAN startet das VPN, sobald das Netz nutzbar ist.',
        image: 'autoconnect',
        imageCaption: 'Automatisch verbinden startet das VPN im WLAN, sobald das Netz nutzbar ist.',
      },
      {
        title: 'Wenn das Portal nicht erscheint',
        body:
          'Manchmal öffnet iOS das Anmeldefenster nicht. Öffnen Sie Safari und rufen Sie eine einfache http-Adresse auf (zum Beispiel neverssl.com) – das Netz leitet Sie zum Portal um. Lief das VPN schon, trennen Sie es zuerst.',
      },
      {
        title: 'Portale, die Sie abmelden',
        body:
          'Viele Netze verlangen nach einigen Stunden oder jeden Tag eine neue Anmeldung. Leitet das VPN im Hotel plötzlich keinen Verkehr mehr, prüfen Sie, ob das Portal zurück ist. Erneut anmelden und neu verbinden. Das ist die Regel des Netzes, kein VPN-Ausfall.',
      },
      {
        title: 'Zeit sparen in bekannten Netzen',
        body:
          'Für ein Hotel oder eine Bahngesellschaft, die Sie oft nutzen, speichern Sie ein eigenes Netzwerkprofil mit Protokoll, DNS und Server, die dort funktionieren. Nach dem Portal genügt ein Tipp.',
      },
    ],
    steps: {
      title: 'Ablauf mit Captive Portal',
      items: [
        'Sicherstellen, dass FollowNet getrennt ist.',
        'Dem WLAN beitreten.',
        'Die Anmeldeseite erledigen (iOS-Fenster oder Safari).',
        'Eine normale Website öffnen, um den Zugang zu prüfen.',
        'FollowNet verbinden oder das automatische Verbinden machen lassen.',
        'Stoppt der Verkehr später, prüfen, ob das Portal eine neue Anmeldung will.',
      ],
    },
    bullets: [
      'Portale müssen vor dem VPN erledigt werden',
      'Das VPN erst verbinden, wenn eine normale Seite lädt',
      'neverssl.com hilft, ein verstecktes Portal aufzurufen',
      'Manche Netze verlangen täglich eine neue Anmeldung',
      'Für häufig genutzte Netze ein Profil speichern',
    ],
    cta: CTA,
    faq: [
      { q: 'Warum erscheint die Anmeldeseite nicht?', a: 'Das VPN oder eine gespeicherte Verbindung blockiert sie womöglich. VPN trennen und in Safari eine einfache http-Seite öffnen.' },
      { q: 'Ist die Portalseite selbst sicher?', a: 'Sie läuft, bevor das VPN aktiv ist; geben Sie dort nichts Sensibles ein außer dem, was das Netz verlangt.' },
      { q: 'Kann FollowNet nach dem Portal automatisch verbinden?', a: 'Ja, mit „Nur WLAN“ oder „Immer“ startet es, sobald das Netz Verkehr erlaubt.' },
      { q: 'Gestern ging das VPN im Hotel, heute nicht – warum?', a: 'Vermutlich ist die Portal-Anmeldung abgelaufen. Erneut anmelden, dann neu verbinden.' },
    ],
  },

  'vless-reality-ios': {
    h1: 'VLESS Reality auf dem iPhone: was es ist und wann FollowNet es nutzt',
    lead:
      'VLESS Reality ist ein neuerer VPN-Transport, der wie gewöhnlicher verschlüsselter Webverkehr aussieht. FollowNet bietet ihn neben WireGuard, IKEv2, AmneziaWG und Hysteria2. Dieser Ratgeber erklärt, was er anders macht, wann er hilft und warum er nicht immer die schnellste Wahl ist.',
    sections: [
      {
        title: 'Was VLESS Reality ist',
        body:
          'VLESS ist ein schlankes Transportprotokoll; Reality ist eine Technik, durch die die Verbindung einer normalen TLS-Sitzung (HTTPS) mit einer echten Website ähnelt. Für ein Netz, das Verkehrsmuster untersucht, sieht die Verbindung eher nach gewöhnlichem Surfen aus als nach einem typischen VPN-Tunnel.',
      },
      {
        title: 'Warum es das gibt',
        body:
          'Manche Netze erkennen und bremsen klassische VPN-Protokolle wie WireGuard oder IKEv2 – manchmal sogar modifizierte. Dann zeigt ein Tunnel womöglich „Verbunden“, lässt aber kaum Verkehr durch. Ein Transport, der sich in normalen Webverkehr einfügt, bietet einen weiteren Weg, wenn die üblichen stocken.',
      },
      {
        title: 'Wie FollowNet es nutzt',
        body:
          'Mit dem Protokoll Smart entscheidet FollowNet anhand von Netzkontext und Ausweichstufen, wann sich VLESS Reality lohnt. Sie können es auch manuell unter Einstellungen → VPN-Protokoll wählen oder das Profil Restricted anwenden, das die volle Ausweichkette von Smart Connect aktiv hält. FollowNet prüft, ob echter Verkehr durchgeht, bevor eine Sitzung als gesund gilt.',
        image: 'protocol',
        imageCaption: 'Einstellungen → VPN-Protokoll: Smart kann VLESS Reality bei Bedarf nutzen.',
      },
      {
        title: 'Wann man es nicht nutzt',
        body:
          'In einem ruhigen Heimnetz ist VLESS Reality selten am schnellsten – bei Tempo und Latenz gewinnt meist WireGuard. Nutzen Sie VLESS Reality, wenn andere Protokolle scheitern oder schlecht laufen, nicht als Standard überall. Die Verfügbarkeit hängt außerdem von den Servern ab, die es in Ihrem Tarif unterstützen.',
      },
      {
        title: 'Prüfen, ob es wirklich hilft',
        body:
          'Laden Sie nach dem Wechsel einige echte Seiten und starten Sie den Speed Test, statt nur der Statusfarbe zu trauen. Vergleichen Sie mit Smart und WireGuard am selben Server. Ist VLESS Reality in einem bestimmten Netz klar besser, speichern Sie es in einem eigenen Netzwerkprofil für diesen Ort.',
        image: 'speedtest',
        imageCaption: 'Mit dem Speed Test prüfen, dass wirklich Verkehr durchgeht.',
      },
    ],
    table: {
      title: 'Wo VLESS Reality hinpasst',
      head: ['Protokoll', 'Stärke', 'Am besten für'],
      rows: [
        ['WireGuard', 'Tempo, niedrige Latenz', 'Stabile Heim- und Büronetze'],
        ['IKEv2', 'Sanftes Wiederverbinden', 'Wechsel zwischen WLAN und LTE'],
        ['AmneziaWG', 'WireGuard mit verändertem Muster', 'Netze, die WireGuard bremsen'],
        ['Hysteria2', 'Kommt mit Paketverlust zurecht', 'Verlustreiche oder volle Leitungen'],
        ['VLESS Reality', 'Ähnelt gewöhnlichem HTTPS', 'Wenn andere Protokolle stocken'],
      ],
    },
    steps: {
      title: 'VLESS Reality nutzen',
      items: [
        'Protokoll auf Smart lassen und FollowNet entscheiden lassen, oder',
        'das Netzwerkprofil Restricted für schwierige Netze anwenden, oder',
        'VLESS Reality manuell unter Einstellungen → VPN-Protokoll wählen.',
        'Echte Seiten laden und den Speed Test starten, um den Nutzen zu prüfen.',
        'Für Netze, in denen es am besten läuft, ein eigenes Profil speichern.',
      ],
    },
    bullets: [
      'Ähnelt gewöhnlichem verschlüsseltem Webverkehr',
      'Nützlich, wenn klassische Protokolle gebremst werden oder stocken',
      'Smart Connect und Profil Restricted nutzen es automatisch',
      'In ruhigen Netzen nicht am schnellsten – meist gewinnt WireGuard',
      'Immer mit echten Seiten und Speed Test prüfen',
    ],
    cta: CTA,
    faq: [
      { q: 'Ist VLESS Reality sicherer als WireGuard?', a: 'Beide verschlüsseln Ihren Verkehr. VLESS Reality unterscheidet sich darin, wie die Verbindung im Netz aussieht, nicht darin, „sicherer“ zu sein.' },
      { q: 'Sollte ich es immer nutzen?', a: 'Nein. Nutzen Sie Smart und lassen Sie VLESS Reality einspringen, wenn andere Protokolle Mühe haben.' },
      { q: 'Ist VLESS Reality in Free verfügbar?', a: 'Die Verfügbarkeit hängt von den Servern und Ihrem Tarif ab, wie in der App angezeigt.' },
      { q: 'Garantiert es überall Zugang?', a: 'Das kann kein Protokoll. Es verbessert die Chancen in schwierigen Netzen und ist im Einklang mit lokalen Gesetzen zu nutzen.' },
    ],
  },

  'vpn-free-weekly-limit': {
    h1: 'FollowNet Free: So funktioniert das wöchentliche Datenvolumen',
    lead:
      'FollowNet Free ist ein vollwertiges VPN mit einer ehrlichen Grenze: einem wöchentlichen Datenvolumen, das in der App angezeigt wird. Hier steht, was zählt, wann es sich erneuert, wie es länger reicht und was passiert, wenn es aufgebraucht ist.',
    sections: [
      {
        title: 'Wöchentlich, nicht täglich',
        body:
          'Das Free-Volumen wird pro Woche gezählt – das passt besser zum Alltag als ein Tageslimit: Ein Reisetag darf mehr verbrauchen, ein ruhiger Tag weniger. Das aktuelle Volumen und Ihr Verbrauch stehen in der App. Genaue Werte können sich mit den Tarifeinstellungen ändern, maßgeblich ist deshalb immer der Zähler in der App.',
        image: 'stats',
        imageCaption: 'Statistik: Verbrauch dieser Woche und Wochenlimit.',
      },
      {
        title: 'Was zählt',
        body:
          'Aller Verkehr durch den VPN-Tunnel zählt – Surfen, Video, Musik, App-Updates, Cloud-Backups und der eingebaute Speed Test. Verkehr bei ausgeschaltetem VPN zählt nicht. Die Verbindungsprüfungen von Smart Connect sind winzig, aber echt.',
      },
      {
        title: 'Damit es länger reicht',
        body:
          'Video verbraucht am meisten, also laden Sie Filme und Serien vor Reisen über ein vertrauenswürdiges Netz herunter. Nutzen Sie „Nur WLAN“, damit das VPN in Hotspots läuft, wo es am wichtigsten ist, aber nicht bei mobilen Daten zu Hause. Pausieren Sie iCloud-Fotos-Uploads und große App-Updates bei aktivem VPN und starten Sie den Speed Test nur bei Bedarf.',
        image: 'autoconnect',
        imageCaption: '„Nur WLAN“ setzt das Free-Volumen gezielt in öffentlichen Hotspots ein.',
      },
      {
        title: 'Was Free enthält',
        body:
          'Free ist keine abgespeckte Demo. Sie erhalten dieselben Protokolle, Smart Connect, DNS-Vorlagen, Netzwerkprofile, automatisches Verbinden, Widgets und den Speed Test wie in Premium, dazu die Free-Standorte. Der Wochenzähler ist der Hauptunterschied.',
      },
      {
        title: 'Wenn das Limit erreicht ist',
        body:
          'Neue Verbindungen pausieren bis zur wöchentlichen Erneuerung, und Widgets zeigen das verbrauchte Volumen statt eines irreführenden „Verbunden“. Sie können die Erneuerung abwarten oder zu Premium wechseln – unbegrenztes Volumen, mehr Standorte und bis zu fünf Geräte.',
      },
    ],
    table: {
      title: 'Was am meisten Volumen braucht',
      head: ['Aktivität', 'Verbrauch', 'Tipp'],
      rows: [
        ['HD-Video-Streaming', 'Sehr hoch', 'Vorher herunterladen'],
        ['Videoanrufe', 'Hoch', 'Wenn möglich nur Audio'],
        ['App-Updates und Backups', 'Hoch, stoßweise', 'Im vertrauenswürdigen WLAN ohne VPN laufen lassen'],
        ['Musik-Streaming', 'Mittel', 'Playlists herunterladen'],
        ['Surfen, Mail, Messenger', 'Gering', 'Ideal für Free'],
      ],
    },
    steps: {
      title: 'Das Volumen im Blick behalten',
      items: [
        'In der Statistik verbrauchtes und verbleibendes Volumen ansehen.',
        '„Nur WLAN“ einstellen.',
        'Videos und große Dateien vor Reisen herunterladen.',
        'Wiederholte Speed Tests vermeiden.',
        'Bei regelmäßigem Erreichen des Limits zu Premium wechseln.',
      ],
    },
    bullets: [
      'Ein wöchentliches Volumen, in der App angezeigt',
      'Aller Tunnelverkehr zählt, auch der Speed Test',
      'Dieselben Funktionen wie Premium außer Zähler und Standorten',
      'Video braucht am meisten, Surfen und Messenger sehr wenig',
      'Premium hebt das Limit auf und bringt Standorte und Geräte',
    ],
    cta: CTA,
    faq: [
      { q: 'Wie viel Volumen enthält Free?', a: 'Das aktuelle Wochenvolumen steht in der App. Es kann sich mit den Tarifeinstellungen ändern, prüfen Sie daher die Statistik.' },
      { q: 'Wann erneuert sich das Volumen?', a: 'Wöchentlich. Die App zeigt Ihren Verbrauch der laufenden Woche.' },
      { q: 'Zählt Verkehr ohne VPN?', a: 'Nein. Nur Verkehr durch den FollowNet-Tunnel zählt.' },
      { q: 'Kann ich ohne Abo Volumen nachkaufen?', a: 'Das Limit hebt Premium auf – monatlich oder jährlich.' },
    ],
  },

  'vpn-premium-unlimited': {
    h1: 'FollowNet Premium: unbegrenztes Volumen, mehr Standorte, fünf Geräte',
    lead:
      'Premium ist für Menschen, die täglich ein VPN nutzen. Es hebt das wöchentliche Free-Limit auf, schaltet Premium-Standorte frei, deckt bis zu fünf Geräte ab und entfernt Werbung. Hier steht genau, was sich ändert, was gleich bleibt und wie die Abrechnung funktioniert.',
    sections: [
      {
        title: 'Was Premium hinzufügt',
        body:
          'Unbegrenztes Datenvolumen ohne Wochenlimit, Zugang zu allen Premium-Standorten, ein Abo für bis zu fünf Geräte – iPhone, iPad und die Chrome-Erweiterung – und keine Werbung. Alles, was Sie von Free kennen, bleibt genau gleich.',
        image: 'premium',
        imageCaption: 'Premium: unbegrenztes Volumen, alle Premium-Server, Smart Connect und bis zu fünf Geräte.',
      },
      {
        title: 'Was sich nicht ändert',
        body:
          'Verschlüsselung, Protokolle und Smart Connect sind in Free und Premium identisch. Premium dreht sich um Kapazität und Auswahl, nicht um „mehr Sicherheit“. Erzählt Ihnen jemand, ein Bezahltarif nutze „doppelte Militärverschlüsselung“, ist das Werbung.',
      },
      {
        title: 'Tarife und Abrechnung',
        body:
          'Premium wird über den App Store als Monats- oder Jahresabo verkauft; das Jahresabo ist pro Monat günstiger und enthält eine kurze Gratis-Testphase, die im Zahlungsfenster von Apple angezeigt wird. Apple wickelt die Zahlung ab, und Sie können das Abo jederzeit in Ihren Apple-ID-Einstellungen verwalten oder kündigen.',
      },
      {
        title: 'Premium auf mehreren Geräten',
        body:
          'Melden Sie sich mit derselben E-Mail auf dem iPad und in der Chrome-Erweiterung an oder verknüpfen Sie ein Gerät per QR-Code unter Einstellungen → Weitere Geräte. Bis zu fünf Geräte teilen sich ein Abo. Auf einem neuen iPhone aktivieren Sie Premium über „Käufe wiederherstellen“.',
        image: 'settings',
        imageCaption: 'Einstellungen → Weitere Geräte: ein anderes Telefon oder Chrome per QR-Code verknüpfen.',
      },
      {
        title: 'Wer upgraden sollte',
        body:
          'Upgraden Sie, wenn Sie regelmäßig das Wochenlimit erreichen, unterwegs streamen, remote über öffentliches WLAN arbeiten, einen bestimmten Premium-Standort brauchen oder einen Tarif für die Geräte der ganzen Familie wollen. Reicht Free für gelegentliche Café-Sitzungen, müssen Sie nicht zahlen.',
      },
      {
        title: 'Was Premium nicht versprechen kann',
        body:
          'Kein VPN kann Zugang zu jedem Streaming-Katalog garantieren oder lokale Gesetze aushebeln. Premium bringt mehr Kapazität und Standorte; wie sich einzelne Dienste verhalten, entscheiden diese selbst.',
      },
    ],
    table: {
      title: 'Free und Premium',
      head: ['', 'Free', 'Premium'],
      rows: [
        ['Datenvolumen', 'Wöchentliches Volumen', 'Unbegrenzt'],
        ['Standorte', 'Free-Standorte', 'Free- und Premium-Standorte'],
        ['Geräte', 'Im Rahmen des Free-Volumens', 'Bis zu 5 mit einem Abo'],
        ['Protokolle, Smart Connect, DNS', 'Enthalten', 'Enthalten'],
        ['Werbung', 'In manchen Regionen möglich', 'Keine'],
        ['Abrechnung', '—', 'Monatlich oder jährlich über den App Store'],
      ],
    },
    steps: {
      title: 'Upgraden und Geräte wechseln',
      items: [
        'In der FollowNet-App für iOS den Premium-Bildschirm öffnen.',
        'Monats- oder Jahresabo wählen und mit der Apple-ID bestätigen.',
        'Auf iPad oder in Chrome mit derselben E-Mail anmelden oder den QR-Code scannen.',
        'Auf einem neuen iPhone „Käufe wiederherstellen“ tippen.',
        'Das Abo jederzeit in den Apple-ID-Abonnements verwalten oder kündigen.',
      ],
    },
    bullets: [
      'Unbegrenztes Volumen und alle Premium-Standorte',
      'Bis zu fünf Geräte mit einem Abo',
      'Keine Werbung',
      'Dieselbe Verschlüsselung und dieselben Protokolle wie Free',
      'Abrechnung und Kündigung über den App Store',
    ],
    cta: CTA,
    faq: [
      { q: 'Kann ich Premium vor dem Bezahlen testen?', a: 'Das Jahresabo enthält eine kurze Gratis-Testphase, die im Zahlungsfenster von Apple vor der Bestätigung angezeigt wird.' },
      { q: 'Wie kündige ich?', a: 'In den iOS-Einstellungen → Ihr Name → Abonnements. Premium bleibt bis zum Ende des bezahlten Zeitraums aktiv.' },
      { q: 'Funktioniert Premium in der Chrome-Erweiterung?', a: 'Ja, mit demselben Konto. Chrome zählt als eines der fünf Geräte.' },
      { q: 'Macht Premium mein VPN schneller?', a: 'Die Verschlüsselung ist gleich, doch mehr Standorte bedeuten eher einen näheren oder weniger ausgelasteten Server.' },
    ],
  },

  'vpn-battery-iphone': {
    h1: 'VPN und iPhone-Akku — was wirklich Strom kostet und wie Sie ihn sparen',
    lead:
      'Ein VPN kostet etwas Akku, meist aber deutlich weniger als vermutet. Den größten Verbrauch verursachen Funkmodul, schwaches Signal und Netze, die den Tunnel ständig abreißen lassen. Dieser Guide zeigt, wie Sie den Einfluss auf Ihrem iPhone messen und FollowNet so einrichten, dass Schutz möglichst wenig Energie kostet.',
    sections: [
      {
        title: 'Wohin die Energie tatsächlich geht',
        body:
          'Verschlüsselung ist auf modernen iPhone-Chips günstig. Strom kosten das aktive WLAN- oder Mobilfunkmodul, der Neuaufbau des Tunnels nach Abbrüchen und Wiederholungen in verlustbehafteten Netzen. Eine stabile WireGuard-Sitzung im guten Heim-WLAN fällt in der Akkustatistik kaum auf; dasselbe Telefon mit schwachem LTE im Zug entlädt sich schneller — mit oder ohne VPN.',
      },
      {
        title: 'Erst die Batterie-Einstellungen prüfen',
        body:
          'Öffnen Sie Einstellungen → Batterie und vergleichen Sie die letzten 24 Stunden und 10 Tage. iOS ordnet VPN-Nutzung oft dem System oder der App zu, die den Verkehr ausgelöst hat. Vergleichen Sie einen Tag mit VPN mit einem ähnlichen Tag ohne, auf denselben Wegen. Ein ungewöhnlicher Tag mit schlechtem Empfang sagt mehr über das Netz als über den Tunnel.',
      },
      {
        title: 'Automatisch verbinden: Hotspots schützen, nicht jede Minute',
        body:
          'Wenn Sie Schutz vor allem in Cafés, Hotels und Flughäfen brauchen, stellen Sie Automatisch verbinden auf „Nur WLAN“. Das VPN startet dann in unbekannten Hotspots und bleibt im Mobilfunk aus, wo das Funkmodul ohnehin der größte Verbraucher ist. „Immer“ lohnt sich, wenn Sie den Tunnel wirklich überall brauchen.',
        image: 'autoconnect',
        imageCaption: 'Automatisch verbinden in FollowNet: „Nur WLAN“ oder „Immer“.',
      },
      {
        title: 'Das Protokoll passend zum Netz wählen',
        body:
          'In ruhigen Netzen ist WireGuard die leichteste Wahl: kurze Handshakes, wenig Overhead und schnelle Erholung nach dem Ruhezustand. In Netzen, die VPN-Verkehr stören, verbraucht ein Tunnel, der sich ständig neu verbindet, weit mehr Energie als ein etwas schwereres Protokoll, das stabil bleibt. Smart Connect wählt für das aktuelle Netz eine funktionierende Option, damit das iPhone keinen Strom mit endlosen Wiederholungen verschwendet.',
        image: 'protocol',
        imageCaption: 'Protokoll-Einstellungen: Smart, WireGuard, IKEv2, AmneziaWG und weitere.',
      },
      {
        title: 'Entfernung und Signal wiegen schwerer als Verschlüsselung',
        body:
          'Mit einem weit entfernten Server dauert derselbe Download länger, und das Funkmodul bleibt länger aktiv. Nutzen Sie „Optimaler Standort“ oder den nächsten Server mit niedrigem Ping. Bei schwachem Mobilfunk kostet jedes Paket mehr Energie; in einem vertrauenswürdigen Netz mit schlechtem Empfang ist es ein vernünftiger Kompromiss, das VPN auszuschalten.',
      },
      {
        title: 'Stromsparmodus und Hintergrundregeln',
        body:
          'Der Stromsparmodus begrenzt Hintergrundaktivität, iOS hält einen aktiven VPN-Tunnel aber aufrecht. Wenn Sie die letzten 10–20 % strecken müssen, trennen Sie in vertrauenswürdigen Netzen und verbinden Sie im öffentlichen WLAN wieder. FollowNet hält keine zusätzlichen Hintergrundaufgaben am Leben, um Statistiken aufzublähen.',
      },
    ],
    steps: {
      title: 'Akkufreundlich in fünf Minuten',
      items: [
        'Prüfen Sie Einstellungen → Batterie für Ihren echten Ausgangswert.',
        'Stellen Sie Automatisch verbinden auf „Nur WLAN“, wenn Sie vor allem Hotspot-Schutz brauchen.',
        'Lassen Sie das Protokoll auf Smart oder fixieren Sie WireGuard im Heim-WLAN.',
        'Nutzen Sie „Optimaler Standort“ oder den nächsten Server mit niedrigem Ping.',
        'Bei schwachem Signal in vertrauenswürdigen Netzen lieber trennen, statt gegen das Funkmodul anzukämpfen.',
      ],
    },
    table: {
      title: 'Typische Szenarien und ihr Akkuverbrauch',
      head: ['Szenario', 'Akku-Einfluss', 'Empfehlung'],
      rows: [
        ['Heim-WLAN, WireGuard, naher Server', 'Minimal', 'So lassen'],
        ['Café-WLAN mit „Nur WLAN“', 'Gering', 'Empfohlene Standardeinstellung'],
        ['„Immer“ über schwaches LTE', 'Spürbar', '„Nur WLAN“ oder in vertrauten Netzen trennen'],
        ['Netz, das den Tunnel ständig trennt', 'Hoch', 'Smart Connect oder anderes Protokoll'],
      ],
    },
    bullets: [
      'Verschlüsselung ist günstig; Funkmodul und schwaches Signal sind teuer',
      '„Nur WLAN“ schützt Hotspots, ohne den Mobilfunk zu belasten',
      'WireGuard ist in stabilen Netzen das leichteste Protokoll',
      'Verbindungsschleifen kosten mehr als jede Protokollwahl',
      'Vergleichen Sie die Akkustatistik über mehrere ähnliche Tage',
    ],
    cta: CTA,
    faq: [
      { q: 'Leert ein VPN den iPhone-Akku?', a: 'Ein wenig. Im stabilen WLAN mit nahem Server ist der Unterschied meist klein; schwaches Signal und ständige Neuverbindungen vergrößern ihn.' },
      { q: 'Welches Protokoll braucht am wenigsten Akku?', a: 'In stabilen Netzen WireGuard. In Netzen, die VPNs stören, ist das Protokoll am sparsamsten, das verbunden bleibt — genau das sucht Smart Connect.' },
      { q: 'Soll das VPN immer an sein?', a: 'Nur wenn Sie es überall brauchen. Für Cafés und Hotels ist „Nur WLAN“ ein guter Kompromiss.' },
      { q: 'Funktioniert das VPN im Stromsparmodus?', a: 'Ja. iOS hält den Tunnel aufrecht; der Stromsparmodus begrenzt nur andere Hintergrundaktivität.' },
    ],
  },

  'vpn-iphone-shortcuts': {
    h1: 'VPN in Apple Kurzbefehlen — FollowNet per Tipp, Siri oder Automation verbinden',
    lead:
      'FollowNet arbeitet mit der Kurzbefehle-App zusammen: Sie können verbinden, trennen oder ein Netzwerkprofil anwenden, ohne die App zu öffnen. Dieser Guide zeigt praktische Kurzbefehle für Arbeit, Reisen und Feierabend — und wie sie mit Automatisch verbinden zusammenspielen.',
    sections: [
      {
        title: 'Was FollowNet in Kurzbefehlen kann',
        body:
          'Die App bringt drei Aktionen mit: Verbinden, Trennen und Profil anwenden. Profil anwenden wechselt zu einer Vorgabe — Smart, Public Wi‑Fi, Travel, Restricted — oder zu einem eigenen Profil. Die Aktionen laufen aus der Kurzbefehle-App, über ein Symbol auf dem Home-Bildschirm, per Siri, über die Aktionstaste neuerer iPhones oder als persönliche Automation.',
      },
      {
        title: 'Kurzbefehle und Automatisch verbinden',
        body:
          'Automatisch verbinden folgt Netzwerkregeln, etwa „in unbekannten WLANs einschalten“. Kurzbefehle sind bewusste Aktionen oder Automationen nach Zeit, Ort oder Fokus. Beides ergänzt sich: Automatisch verbinden deckt Hotspots allein ab, ein Kurzbefehl übernimmt Fälle, die Regeln nicht erraten — etwa Arbeitsbeginn oder die Ankunft am Flughafen.',
        image: 'autoconnect',
        imageCaption: 'Automatisch verbinden regelt Netze, Kurzbefehle alles Übrige.',
      },
      {
        title: 'Rezept: Fokus „Arbeit“',
        body:
          'Erstellen Sie eine persönliche Automation: Wenn der Fokus „Arbeit“ startet, Profil anwenden → Ihr Arbeitsprofil, dann Verbinden. Endet der Fokus, Trennen. So folgt der Tunnel Ihrem Kalender ohne einen einzigen Tipp.',
      },
      {
        title: 'Rezept: Ankunft am Flughafen oder Hotel',
        body:
          'Nutzen Sie eine Orts-Automation für Terminal oder Hoteladresse: Profil anwenden → Travel, dann Verbinden. Das Travel-Profil ist auf instabile öffentliche Netze und Anmeldeseiten abgestimmt — Sie müssen nicht mit dem Koffer in der Hand an Einstellungen denken.',
      },
      {
        title: 'Rezept: Aktionstaste und Siri',
        body:
          'Legen Sie einen Kurzbefehl „FollowNet verbinden“ auf die Aktionstaste oder bitten Sie Siri, ihn beim Namen auszuführen. Schneller lässt sich das VPN vor einer sensiblen App im öffentlichen WLAN nicht einschalten.',
      },
      {
        title: 'Berechtigungen und Grenzen',
        body:
          'Beim ersten Ausführen fragt iOS eventuell nach einer Erlaubnis — einmal bestätigen genügt. Kurzbefehle umgehen keine VPN-Konfiguration, die Sie in den Einstellungen entfernt oder abgelehnt haben. Bei Free startet Verbinden keinen Tunnel, wenn das Wochenvolumen aufgebraucht ist, bis die Woche zurückgesetzt wird oder Sie upgraden.',
      },
    ],
    steps: {
      title: 'Ihren ersten VPN-Kurzbefehl anlegen',
      items: [
        'Öffnen Sie die Kurzbefehle-App und tippen Sie auf +.',
        'Suchen Sie FollowNet und fügen Sie Profil anwenden, dann Verbinden hinzu.',
        'Benennen Sie den Kurzbefehl, etwa „Sicheres WLAN“.',
        'Führen Sie ihn einmal aus und bestätigen Sie die Abfrage.',
        'Optional: auf den Home-Bildschirm, die Aktionstaste oder in eine Automation legen.',
      ],
    },
    table: {
      title: 'Fertige Ideen',
      head: ['Auslöser', 'Aktionen', 'Warum'],
      rows: [
        ['Fokus „Arbeit“ an', 'Profil anwenden → Verbinden', 'Tunnel folgt dem Kalender'],
        ['Ankunft am Flughafen', 'Travel anwenden → Verbinden', 'Bereit für öffentliches WLAN'],
        ['Aktionstaste', 'Verbinden', 'Ein Druck vor einer sensiblen App'],
        ['Fokus „Schlafen“', 'Trennen', 'Kein Tunnel, wenn er nicht gebraucht wird'],
      ],
    },
    bullets: [
      'Drei Aktionen: Verbinden, Trennen und Profil anwenden',
      'Funktioniert mit Siri, Aktionstaste und Automationen',
      'Ergänzt Automatisch verbinden, ersetzt es aber nicht',
      'Profile: Smart, Public Wi‑Fi, Travel, Restricted und eigene',
      'Das Wochenvolumen von Free gilt weiterhin',
    ],
    cta: CTA,
    faq: [
      { q: 'Kann ich das VPN mit Siri einschalten?', a: 'Ja. Legen Sie einen Kurzbefehl mit der FollowNet-Aktion Verbinden an und rufen Sie ihn per Siri beim Namen auf.' },
      { q: 'Muss die App dafür geöffnet sein?', a: 'Nein. Die Aktionen laufen im Hintergrund; die App muss nur installiert und die VPN-Konfiguration erlaubt sein.' },
      { q: 'Kann ein Kurzbefehl den Server wählen?', a: 'Kurzbefehle wenden Profile an und verbinden. Server oder „Optimaler Standort“ wählen Sie in der App — der Kurzbefehl nutzt diese Wahl.' },
      { q: 'Laufen Automationen ohne Bestätigung?', a: 'Bei den meisten Auslösern lässt iOS „Vor Ausführen bestätigen“ abschalten. Manche Orts-Auslöser zeigen trotzdem eine Mitteilung.' },
    ],
  },

  'vpn-for-students': {
    h1: 'VPN für Studierende auf dem iPhone — Campus-WLAN, Wohnheim und kleines Budget',
    lead:
      'Studierende verbringen den Großteil des Tages in geteilten Netzen: Campus-WLAN, Wohnheim, Bibliothek und Café. Ein VPN verschlüsselt diesen Verkehr auf dem Weg zum Server. Dieser Guide zeigt, wann es sich lohnt, wie Sie mit Free starten und wie Sie die Regeln Ihrer Hochschule einhalten.',
    sections: [
      {
        title: 'Warum geteilte Netze das Hauptrisiko sind',
        body:
          'Campus- und Wohnheimnetze verbinden Hunderte fremder Geräte. Der meiste Verkehr läuft bereits über HTTPS, doch ein VPN ergänzt eine weitere Schicht: Das lokale Netz sieht nur eine verschlüsselte Verbindung zum VPN-Server, nicht welche Dienste Sie nutzen. Am wichtigsten ist das in offenen Bibliotheks- und Café-Hotspots ohne Passwort.',
      },
      {
        title: 'Mit Free starten',
        body:
          'FollowNet Free enthält ein wöchentliches Datenvolumen — genug für Messenger, E-Mail, Banking und gelegentliches Surfen im öffentlichen WLAN. Die Anzeige in der App zeigt, wie viel übrig ist und wann die Woche zurückgesetzt wird. Für Vorlesungen, große Downloads und Videos nutzen Sie vertrauenswürdige Netze oder ziehen Premium in Betracht.',
        image: 'stats',
        imageCaption: 'Die App zeigt das Wochenvolumen und den nächsten Reset.',
      },
      {
        title: 'Wenn das Campus-WLAN VPNs stört',
        body:
          'Manche Hochschulnetze filtern VPN-Protokolle. Lassen Sie das Protokoll auf Smart: Smart Connect probiert verschiedene Protokolle und behält das, das tatsächlich Daten überträgt. Blockiert das Netz den Tunnel trotzdem, respektieren Sie das — es ist die Richtlinie des Netzbetreibers, und mobile Daten bleiben eine Option.',
        image: 'protocol',
        imageCaption: 'Smart Connect wählt ein Protokoll, das im aktuellen Netz funktioniert.',
      },
      {
        title: 'Premium mit Bedacht teilen',
        body:
          'Ein Premium-Konto funktioniert auf bis zu fünf Geräten, darunter iPhone, iPad und die Chrome-Erweiterung. Mitbewohner teilen sich manchmal ein Abo, doch Geräte auf einem Konto nutzen es gemeinsam — teilen Sie nur mit Menschen, denen Sie vertrauen, und entfernen Sie Geräte, die Sie nicht mehr nutzen.',
        image: 'premium',
        imageCaption: 'Premium: mehr Standorte und bis zu fünf Geräte pro Konto.',
      },
      {
        title: 'Die Regeln gelten weiter',
        body:
          'Ein VPN ändert nichts an der Nutzungsordnung Ihrer Hochschule. Nutzen Sie es nicht, um auf Systeme zuzugreifen, für die Sie keine Berechtigung haben, und niemals in Prüfungen, in denen es verboten ist. Ein VPN schützt Ihre Verbindung; es ist kein Werkzeug, um akademische Regeln zu umgehen.',
      },
      {
        title: 'Vor der Heimreise oder dem Auslandssemester',
        body:
          'Installieren und testen Sie FollowNet vor der Abreise. Im Ausland sind Hotel- und Hostel-WLANs typische Orte, an denen das Travel-Profil und „Nur WLAN“ helfen. Stellen Sie sicher, dass Sie wissen, wie Sie das Protokoll wechseln, wenn sich ein Netz seltsam verhält.',
      },
    ],
    steps: {
      title: 'Einrichtung für Studierende',
      items: [
        'FollowNet installieren und mit dem E-Mail-Code anmelden.',
        'Automatisch verbinden auf „Nur WLAN“ für Campus und Cafés stellen.',
        'Das Protokoll auf Smart lassen.',
        'Bei Free die Wochenanzeige im Blick behalten.',
        'Einmal die Netzwerkregeln Ihrer Hochschule lesen.',
      ],
    },
    table: {
      title: 'Wo ein VPN auf dem Campus hilft',
      head: ['Ort', 'Risiko', 'Empfehlung'],
      rows: [
        ['Offenes Bibliotheks- oder Café-WLAN', 'Hoch', 'Immer verbinden'],
        ['Wohnheimnetz', 'Mittel', '„Nur WLAN“'],
        ['Campus-WLAN mit Anmeldung', 'Mittel', 'Nach dem Login verbinden'],
        ['Mobile Daten', 'Gering', 'Optional'],
      ],
    },
    bullets: [
      'Geteilte Netze sind der Hauptgrund für ein VPN auf dem Campus',
      'Das Wochenvolumen von Free reicht für Messenger und Surfen',
      'Smart Connect kommt mit Netzen zurecht, die VPNs stören',
      'Premium deckt bis zu fünf Geräte auf einem Konto ab',
      'Die Netzwerkregeln der Hochschule gelten weiterhin',
    ],
    cta: CTA,
    faq: [
      { q: 'Reicht Free für Studierende?', a: 'Für Messenger, E-Mail und Surfen im öffentlichen WLAN meist ja. Videos und große Downloads verbrauchen das Wochenvolumen schnell.' },
      { q: 'Ist ein VPN auf dem Campus erlaubt?', a: 'Ein VPN zu nutzen ist in der Regel legal, doch der Netzbetreiber legt Regeln für sein Netz fest. Halten Sie sich an die Richtlinien Ihrer Hochschule.' },
      { q: 'Kann ich Premium mit Mitbewohnern teilen?', a: 'Ein Konto funktioniert auf bis zu fünf Geräten. Teilen Sie nur mit Menschen, denen Sie vertrauen — es ist dasselbe Konto.' },
      { q: 'Warum verbindet sich das VPN im Campus-WLAN nicht?', a: 'Manche Netze filtern VPN-Protokolle. Versuchen Sie Smart Connect; bleibt es blockiert, ist das die Netzrichtlinie.' },
    ],
  },

  'vpn-for-banking-apps': {
    h1: 'VPN für Banking-Apps auf dem iPhone — sichereres öffentliches WLAN, kein Ersatz für Banksicherheit',
    lead:
      'Eine Banking-App im Café- oder Hotel-WLAN zu öffnen, ist genau die Situation, in der ein VPN hilft: Es verschlüsselt den Weg zwischen iPhone und VPN-Server. Face ID, Einmalcodes und die Betrugserkennung der Bank ersetzt es aber nicht. So nutzen Sie beides zusammen, ohne zusätzliche Prüfungen auszulösen.',
    sections: [
      {
        title: 'Was ein VPN beim Banking bringt',
        body:
          'Banking-Apps nutzen bereits HTTPS und Zertifikatsprüfung. Ein VPN ergänzt Schutz auf Netzwerkebene: Im öffentlichen WLAN sehen Hotspot-Betreiber und andere Nutzer nur einen verschlüsselten Tunnel, nicht welche Bank oder welchen Dienst Sie aufrufen. Es senkt auch das Risiko gefälschter Hotspots, die den Netznamen eines Cafés imitieren.',
      },
      {
        title: 'Was ein VPN nicht kann',
        body:
          'Ein VPN schützt nicht vor Phishing-Links, falschen Anrufen „von der Bank“ oder Personen, die Ihren Einmalcode kennen. Geben Sie Codes nie weiter und installieren Sie keine Apps auf Bitte eines Anrufers. Die Sicherheitsfunktionen Ihrer Bank und Ihre Vorsicht bleiben der wichtigste Schutz.',
      },
      {
        title: 'Warum die Bank zusätzliche Prüfungen verlangen kann',
        body:
          'Banken achten auf ungewöhnliche Anmeldungen. Ein Login aus einem fremden Land oder Rechenzentrum kann einen SMS-Code oder eine vorübergehende Sperre auslösen. Wählen Sie einen Server im eigenen Land oder den nächstgelegenen Standort — das wirkt wie normale Nutzung und hält die Latenz niedrig.',
        image: 'servers',
        imageCaption: 'Ein naher Server lässt Bank-Logins vertraut aussehen.',
      },
      {
        title: 'Wenn die Banking-App das VPN ablehnt',
        body:
          'Manche Banken schränken VPN-Verbindungen in ihren Apps ein. Folgen Sie dann der Richtlinie der Bank: FollowNet trennen, vom öffentlichen WLAN auf mobile Daten wechseln und den Vorgang abschließen. Wir helfen nicht dabei, Sicherheitsprüfungen von Banken zu umgehen.',
      },
      {
        title: 'Sichere Routine im öffentlichen WLAN',
        body:
          'Aktivieren Sie Automatisch verbinden mit „Nur WLAN“, damit der Tunnel bereits steht, wenn Sie einem Hotspot beitreten. Warten Sie auf „Verbunden“, öffnen Sie dann die Banking-App und entsperren Sie sie mit Face ID. Bestätigen Sie größere Zahlungen nicht in unbekannten Netzen, wenn mobile Daten verfügbar sind.',
        image: 'connect',
        imageCaption: 'Warten Sie auf „Verbunden“, bevor Sie die Bank-App öffnen.',
      },
    ],
    steps: {
      title: 'Banking im öffentlichen WLAN Schritt für Schritt',
      items: [
        'In FollowNet Automatisch verbinden auf „Nur WLAN“ stellen.',
        '„Optimaler Standort“ oder einen Server im eigenen Land wählen.',
        'Dem WLAN beitreten und auf „Verbunden“ warten.',
        'Banking-App öffnen und mit Face ID entsperren.',
        'Blockiert die Bank das VPN: trennen und mobile Daten nutzen.',
      ],
    },
    table: {
      title: 'Wer wovor schützt',
      head: ['Bedrohung', 'VPN', 'Bank / Sie'],
      rows: [
        ['Mitlesen im öffentlichen WLAN', 'Verschlüsselt den Tunnel', '—'],
        ['Gefälschter Hotspot', 'Senkt das Risiko', 'Netznamen prüfen'],
        ['Phishing-Link oder Anruf', 'Nein', 'Codes nie weitergeben'],
        ['Gestohlenes Passwort', 'Nein', 'Face ID, 2FA, Bank-Benachrichtigungen'],
      ],
    },
    bullets: [
      'Ein VPN schützt den Netzwerkweg im öffentlichen WLAN',
      'Ein Server im eigenen Land vermeidet zusätzliche Prüfungen',
      'Face ID und Einmalcodes bleiben unverzichtbar',
      'Schränkt die Bank VPNs ein, gilt ihre Richtlinie',
      'Größere Zahlungen in fremden Netzen lieber über mobile Daten',
    ],
    cta: CTA,
    faq: [
      { q: 'Ist Banking mit VPN sicher?', a: 'Ja, ein seriöses VPN ergänzt Schutz in öffentlichen Netzen. Wählen Sie einen Server im eigenen Land, um zusätzliche Prüfungen zu vermeiden.' },
      { q: 'Warum hat meine Bank den Login blockiert?', a: 'Ein ungewohnter Standort kann verdächtig wirken. Nutzen Sie einen nahen Server oder trennen Sie das VPN und melden Sie sich über mobile Daten an.' },
      { q: 'Schützt ein VPN vor Phishing?', a: 'Nein. Phishing täuscht Menschen, nicht das Netz. Geben Sie Einmalcodes nie weiter.' },
      { q: 'Brauche ich zu Hause ein VPN fürs Banking?', a: 'Im eigenen, gesicherten WLAN ist es optional. Am wichtigsten ist es in öffentlichen und geteilten Netzen.' },
    ],
  },

  'vpn-for-mac': {
    "h1": "VPN für Mac — FollowNet schützt jede App auf dem MacBook",
    "lead": "FollowNet ist ein systemweites VPN für den Mac: Safari, Chrome, Mail, Slack, Telegram und alle anderen Apps laufen durch den verschlüsselten Tunnel. Es ist dieselbe App Store-App wie auf iPhone und iPad, mit Menüleisten-Symbol, Kill Switch und kostenlosem Einstieg.",
    "sections": [
      {
        "title": "Warum ein VPN auf dem Mac",
        "body": "Ein MacBook wechselt viel häufiger das Netz als ein Desktop: Café, Coworking, Hotel, Flughafen, Konferenz-WLAN. In jedem dieser Netze sieht der Betreiber, welche Seiten und Dienste Sie aufrufen, und kann unverschlüsselten Verkehr manipulieren. Ein VPN verschlüsselt alles zwischen Mac und VPN-Server — der Hotspot sieht nur eine verschlüsselte Verbindung zu FollowNet. Zu Hause verhindert es, dass Ihr Provider ein Surfprofil erstellt."
      },
      {
        "title": "Der ganze Mac, nicht nur der Browser",
        "body": "Browser-Erweiterungen leiten nur einen Browser um. FollowNet für Mac nutzt Apples Network Extension — dieselbe System-VPN-Schicht wie Firmen-VPNs unter macOS — und schützt damit jede App: andere Browser, Mail-Clients, Messenger, Zoom, Musik, den App Store und Tools im Terminal. Wenn Sie nur Chrome schützen möchten, gibt es weiterhin die FollowNet-Erweiterung für Chrome; die Mac-App ist für den ganzen Rechner."
      },
      {
        "title": "Gemacht für macOS: Menüleiste, Kurzbefehle, Seitenleiste",
        "body": "Nach der ersten Verbindung brauchen Sie das Hauptfenster kaum noch. Ein Schild-Symbol in der Menüleiste zeigt den Zustand — gefüllt bei aktivem Schutz, durchgestrichen wenn aus. Sein Menü zeigt Server, Protokoll und Verbindungsdauer, verbindet und trennt (⌘K / ⌘D) und wechselt Server: optimaler Standort, Favoriten oder jedes Land. Das Hauptfenster nutzt eine Mac-Seitenleiste mit Start, Server, Speed Test und Einstellungen."
      },
      {
        "title": "Kill Switch und Auto-Connect auf dem Mac",
        "body": "Schalten Sie den Kill Switch in den Einstellungen ein, dann verwirft macOS Verkehr, statt ihn am VPN vorbei zu senden, während der Tunnel startet, nach dem Ruhezustand neu verbindet oder das Netz wechselt. Lokale Geräte bleiben erreichbar — AirDrop, AirPlay und Drucker im Netz funktionieren weiter. Auto-Connect startet das VPN nur im WLAN oder immer, damit Sie im Café nicht ans Verbinden denken müssen."
      },
      {
        "title": "Protokolle für schwierige Netze",
        "body": "Der Mac hat denselben Protokollsatz wie das iPhone: WireGuard für Tempo, IKEv2 für stabile Wiederverbindungen, AmneziaWG, Hysteria2 und VLESS Reality für Netze, die normales VPN blockieren oder drosseln. Lassen Sie das Protokoll auf Smart — die App wählt eines, das im aktuellen Netz wirklich Daten durchlässt, und wechselt automatisch, wenn der erste Versuch scheitert."
      },
      {
        "title": "Ein Konto und ein Abo auf allen Geräten",
        "body": "Melden Sie sich auf dem Mac mit derselben E-Mail wie auf dem iPhone an — ohne Passwort, die App schickt einen Einmalcode. Im App Store gekauftes Premium funktioniert mit derselben Apple-ID auch auf dem Mac und gilt für bis zu fünf Geräte. Free enthält ein wöchentliches Datenvolumen, damit Sie die Mac-App vor dem Kauf in echten Netzen testen können."
      }
    ],
    "bullets": [
      "Systemweites VPN für jede App ab macOS 14 Sonoma",
      "Menüleisten-Symbol mit Status, Verbinden und Serverwechsel",
      "Kill Switch, Auto-Connect, DNS-Profile und Speed Test",
      "WireGuard, IKEv2, AmneziaWG, Hysteria2, VLESS Reality + Smart Connect",
      "Dieselbe App Store-App und dasselbe Konto wie auf iPhone und iPad"
    ],
    "cta": "Für Mac laden",
    "faq": [
      {
        "q": "Gibt es FollowNet für den Mac?",
        "a": "Ja. FollowNet ist eine universelle App Store-App: derselbe Eintrag installiert sie auf iPhone, iPad und Mac. Auf dem Mac ist macOS 14 Sonoma oder neuer nötig."
      },
      {
        "q": "Schützt das Mac-VPN alle Apps oder nur den Browser?",
        "a": "Alle Apps. Die Mac-App baut über Apples Network Extension einen System-VPN-Tunnel auf, durch den jeder Browser und jede App läuft. Die separate Chrome-Erweiterung schützt nur Chrome."
      },
      {
        "q": "Muss ich für den Mac erneut zahlen, wenn ich Premium auf dem iPhone habe?",
        "a": "Nein. Im App Store gekauftes Premium funktioniert mit derselben Apple-ID auf dem Mac. Erscheint es nicht sofort, tippen Sie auf „Käufe wiederherstellen“."
      },
      {
        "q": "Hat FollowNet für Mac einen Kill Switch?",
        "a": "Ja. In den Einstellungen aktivieren, dann blockiert macOS Verkehr außerhalb des VPN, während der Tunnel startet oder neu verbindet. AirDrop, AirPlay und lokale Drucker funktionieren weiter."
      }
    ]
  },
  'free-vpn-mac': {
    "h1": "Kostenloses VPN für Mac — was FollowNet Free bietet",
    "lead": "FollowNet hat einen kostenlosen Tarif für den Mac: ein echtes systemweites VPN mit WireGuard und Smart Connect, wöchentlichem Datenvolumen und ohne Kreditkarte. Hier steht, was Free enthält, wo die Grenzen liegen und wann sich Premium lohnt.",
    "sections": [
      {
        "title": "Was der Free-Tarif enthält",
        "body": "Free ist dieselbe Mac-App wie Premium, keine Demo. Sie bekommen den System-VPN-Tunnel für alle Apps, das Menüleisten-Symbol, Smart Connect und alle Protokolle, Kill Switch, Auto-Connect, DNS-Profile und Speed Test. Der Unterschied liegt im Datenvolumen pro Woche und in den Standorten: Free nutzt die als Free markierten Server, Premium schaltet alle frei."
      },
      {
        "title": "So funktioniert das Wochenvolumen",
        "body": "Der Free-Traffic wird pro Woche gezählt und automatisch zurückgesetzt; die App zeigt den Rest an. Das reicht, um Mail, Messenger, Banking und Surfen im öffentlichen WLAN zu schützen. Für ganztägiges Video-Streaming oder große Downloads durch den Tunnel ist es nicht gedacht — ist das Volumen aufgebraucht, trennt das VPN bis zum Reset oder bis zum Upgrade."
      },
      {
        "title": "Warum viele Gratis-VPNs für Mac ein schlechter Deal sind",
        "body": "VPN-Server kosten Geld. Ein VPN, das für immer und unbegrenzt gratis ist, muss anders verdienen — mit Werbung, Datenverkauf oder gebündelter Software. FollowNet wird von Premium-Abonnenten bezahlt; Free gibt es, damit Sie Tempo und Zuverlässigkeit in Ihren eigenen Netzen testen können. Was der Dienst genau verarbeitet, steht in der Datenschutzerklärung."
      },
      {
        "title": "Kein Passwort, keine Kreditkarte",
        "body": "FollowNet aus dem App Store laden, mit E-Mail und dem Einmalcode anmelden und verbinden. Für Free geben Sie keine Zahlungsdaten ein. Kaufen Sie später Premium auf iPhone, iPad oder Mac, gilt es für dasselbe Konto und dieselbe Apple-ID auf allen Geräten."
      },
      {
        "title": "Wann sich Premium lohnt",
        "body": "Upgraden Sie, wenn das Wochenvolumen regelmäßig nicht reicht — etwa wenn der Mac täglich im Hotel- oder Coworking-WLAN ist, Sie stundenlang über das VPN arbeiten oder einen Standort brauchen, der nicht in der Free-Liste steht. Premium hebt das Limit auf, öffnet alle Standorte und gilt für bis zu fünf Geräte."
      }
    ],
    "bullets": [
      "Free mit wöchentlichem Datenvolumen — ohne Kreditkarte",
      "Echtes System-VPN für jede App, kein reiner Browser-Proxy",
      "Smart Connect, WireGuard und alle weiteren Protokolle",
      "Kill Switch, Auto-Connect und Menüleisten-Symbol auch in Free"
    ],
    "cta": "Für Mac laden",
    "faq": [
      {
        "q": "Ist FollowNet auf dem Mac wirklich kostenlos?",
        "a": "Ja. Laden Sie es aus dem App Store und nutzen Sie den Free-Tarif mit wöchentlichem Datenvolumen. Zahlungsdaten sind nicht nötig."
      },
      {
        "q": "Was passiert, wenn das Gratis-Volumen aufgebraucht ist?",
        "a": "Das VPN trennt bis zum wöchentlichen Reset. Der Mac funktioniert ohne VPN normal weiter, oder Sie wechseln zu Premium mit unbegrenztem Traffic."
      },
      {
        "q": "Gibt es in Free Werbung?",
        "a": "Premium ist werbefrei; in Free können in der App Angebote erscheinen. Der VPN-Tunnel selbst blendet keine Werbung in Websites ein."
      }
    ]
  },
  'how-to-setup-vpn-mac': {
    "h1": "VPN auf dem Mac einrichten — Schritt für Schritt mit FollowNet",
    "lead": "Ein VPN auf dem Mac einzurichten dauert etwa zwei Minuten: App aus dem App Store laden, die VPN-Konfiguration einmal erlauben und verbinden. Diese Anleitung erklärt jede macOS-Abfrage und die Einstellungen, die sich nach der ersten Verbindung lohnen.",
    "sections": [
      {
        "title": "Bevor Sie starten",
        "body": "Sie brauchen macOS 14 Sonoma oder neuer und eine im App Store angemeldete Apple-ID. Ist bereits ein anderes VPN verbunden, trennen Sie es zuerst — macOS betreibt immer nur ein System-VPN. Zeigt das Hotel- oder Flughafen-WLAN eine Anmeldeseite, erledigen Sie diese vor dem Verbinden in Safari."
      },
      {
        "title": "Die VPN-Berechtigung von macOS erklärt",
        "body": "Bei der ersten Verbindung zeigt macOS „FollowNet möchte VPN-Konfigurationen hinzufügen“. Das ist Apples Standardabfrage für jedes VPN aus dem App Store: Die App darf ein Profil unter Systemeinstellungen → VPN anlegen. Klicken Sie auf „Erlauben“ und bestätigen Sie mit Touch ID oder Ihrem Mac-Passwort. Das passiert nur einmal; danach schaltet die App den Tunnel selbst ein und aus."
      },
      {
        "title": "Einstellungen nach der ersten Verbindung",
        "body": "Öffnen Sie die Einstellungen in der Seitenleiste. Aktivieren Sie den Kill Switch, wenn beim Neuverbinden kein Verkehr am VPN vorbeigehen soll. Stellen Sie Auto-Connect auf „Nur WLAN“, wenn Ihr MacBook oft in öffentlichen Netzen ist. Wählen Sie ein DNS-Profil — Cloudflare, Google, Quad9 oder AdGuard gegen Werbung und Tracker. Lassen Sie das Protokoll auf Smart, solange Sie keinen Grund zum Festlegen haben."
      },
      {
        "title": "Prüfen, ob das VPN wirklich arbeitet",
        "body": "Ein grüner Status ist ein gutes Zeichen, aber testen Sie es: Starten Sie den Speed Test in der App und öffnen Sie dann eine beliebige „Wie ist meine IP“-Seite — dort sollte das Land des VPN-Servers stehen, nicht Ihres. Laden Seiten nicht, wechseln Sie den Standort in der Menüleiste oder lassen Sie Smart Connect ein anderes Protokoll versuchen."
      },
      {
        "title": "Wenn keine Verbindung zustande kommt",
        "body": "Meist liegt es am Netz, nicht am Mac. Schließen Sie die WLAN-Anmeldung ab, beenden Sie andere VPN- oder Proxy-Apps und probieren Sie einen anderen Standort. In Netzen, die VPN blockieren, wechselt Smart Connect zu AmneziaWG, Hysteria2 oder VLESS Reality. Für einen Neustart entfernen Sie das FollowNet-Profil unter Systemeinstellungen → VPN und verbinden erneut — die App fragt dann noch einmal um Erlaubnis."
      }
    ],
    "steps": {
      "title": "FollowNet auf dem Mac einrichten",
      "items": [
        "Öffnen Sie den App Store auf dem Mac, suchen Sie FollowNet VPN und klicken Sie auf „Laden“.",
        "Starten Sie FollowNet und melden Sie sich mit Ihrer E-Mail an — geben Sie den Einmalcode aus der Mail ein.",
        "Klicken Sie auf „Verbinden“. Fragt macOS nach VPN-Konfigurationen, klicken Sie auf „Erlauben“ und bestätigen mit Touch ID oder Passwort.",
        "Warten Sie, bis das Schild in der Menüleiste gefüllt ist — Ihr Mac ist geschützt.",
        "Optional: In den Einstellungen Kill Switch, Auto-Connect und ein DNS-Profil wählen."
      ]
    },
    "bullets": [
      "Etwa zwei Minuten vom Download bis zur ersten Verbindung",
      "Einmalige VPN-Berechtigung, danach ein Klick",
      "Schild in der Menüleiste zeigt den Status auf einen Blick",
      "Läuft ab macOS 14 Sonoma"
    ],
    "cta": "Für Mac laden",
    "faq": [
      {
        "q": "Wo finde ich die VPN-Einstellungen auf dem Mac?",
        "a": "macOS listet VPN-Profile unter Systemeinstellungen → VPN. FollowNet legt dort nach Ihrer Erlaubnis sein Profil an; Verbindung, Protokoll und Kill Switch steuern Sie aber in der App."
      },
      {
        "q": "Warum fragt macOS beim VPN nach meinem Passwort?",
        "a": "Eine System-VPN-Konfiguration ändert Netzwerkeinstellungen, daher verlangt macOS eine Bestätigung per Touch ID oder Passwort. Das ist ein einmaliger Schritt."
      },
      {
        "q": "Kann ich FollowNet und ein anderes VPN gleichzeitig nutzen?",
        "a": "Nein. macOS betreibt immer nur einen System-VPN-Tunnel. Trennen Sie das andere VPN, bevor Sie FollowNet verbinden."
      }
    ]
  },
  'wireguard-vpn-mac': {
    "h1": "WireGuard VPN für Mac — schneller Tunnel ohne Konfigurationsdateien",
    "lead": "WireGuard ist das schnellste verbreitete VPN-Protokoll, und FollowNet nutzt es auf dem Mac ohne Schlüssel oder Konfigurationsdateien. Wird WireGuard blockiert, wechselt dieselbe App zu AmneziaWG, Hysteria2 oder VLESS Reality.",
    "sections": [
      {
        "title": "Warum WireGuard auf dem Mac",
        "body": "WireGuard hat eine kleine, moderne Codebasis und aktuelle Kryptografie. In der Praxis heißt das schnelle Handshakes, wenig Overhead und gutes Tempo im WLAN wie am Kabel. Auf dem MacBook verkraftet es Ruhezustand und Netzwechsel gut: Deckel auf im neuen Netz — der Tunnel steht in Sekunden wieder."
      },
      {
        "title": "WireGuard ohne Konfigurationsdateien",
        "body": "Mit einem normalen WireGuard-Client müssen Sie Schlüssel erzeugen, pro Server eine .conf-Datei laden und importieren. FollowNet erledigt das: Standort in der App oder Menüleiste wählen, und der WireGuard-Peer wird automatisch eingerichtet. Ein Serverwechsel ist ein Klick statt eines weiteren Imports."
      },
      {
        "title": "Wenn WireGuard blockiert wird: AmneziaWG und mehr",
        "body": "Manche Netze — Firmen-Firewalls, Hotel-Gateways, einzelne Länder — erkennen und blockieren normalen WireGuard-Verkehr. AmneziaWG behält das Tempo von WireGuard, verändert aber das Aussehen der Pakete, damit sie schwerer zu filtern sind. Hysteria2 läuft über QUIC und kommt gut mit verlustreichen Leitungen zurecht; VLESS Reality tarnt die Verbindung als normales HTTPS. Smart Connect probiert sie nacheinander, wenn WireGuard nicht durchkommt."
      },
      {
        "title": "Das Protokoll selbst wählen",
        "body": "Unter Einstellungen → VPN-Protokoll können Sie Smart (empfohlen) lassen oder WireGuard, IKEv2, AmneziaWG, Hysteria2 bzw. VLESS Reality festlegen. Legen Sie WireGuard in einem bekannten guten Netz fest, wenn Sie das berechenbarste Tempo wollen. Vergleichen Sie Protokolle im selben Netz mit dem Speed Test der App statt zu raten."
      }
    ],
    "table": {
      "title": "Protokolle in FollowNet für Mac",
      "head": [
        "Protokoll",
        "Am besten für",
        "Nachteil"
      ],
      "rows": [
        [
          "WireGuard",
          "Tempo in normalen Netzen",
          "Strenge Firewalls können blockieren"
        ],
        [
          "IKEv2",
          "Stabile Wiederverbindung beim Netzwechsel",
          "Leichter zu erkennen und zu blockieren"
        ],
        [
          "AmneziaWG",
          "Netze, die WireGuard filtern",
          "Etwas mehr Overhead"
        ],
        [
          "Hysteria2",
          "Verlustreiche oder überlastete Leitungen (QUIC)",
          "UDP ist in manchen WLANs gesperrt"
        ],
        [
          "VLESS Reality",
          "Stark gefilterte Netze",
          "In ruhigen Netzen nicht am schnellsten"
        ]
      ]
    },
    "bullets": [
      "WireGuard wird automatisch eingerichtet — keine Schlüssel, keine .conf",
      "AmneziaWG, Hysteria2 und VLESS Reality, wenn WireGuard blockiert ist",
      "Smart Connect wählt ein Protokoll, das wirklich Daten durchlässt",
      "Verfügbar in Free und Premium"
    ],
    "cta": "Für Mac laden",
    "faq": [
      {
        "q": "Nutzt FollowNet WireGuard auf dem Mac?",
        "a": "Ja. WireGuard ist eines der Protokolle der Mac-App. Der Smart-Modus nutzt es, wenn es in Ihrem Netz funktioniert, oder Sie legen es unter Einstellungen → VPN-Protokoll fest."
      },
      {
        "q": "Brauche ich zusätzlich die offizielle WireGuard-App?",
        "a": "Nein. FollowNet bringt eine eigene WireGuard-Implementierung mit und richtet die Server für Sie ein."
      },
      {
        "q": "Was unterscheidet WireGuard von AmneziaWG?",
        "a": "AmneziaWG basiert auf WireGuard, verändert aber das Aussehen der Pakete, sodass Netze, die WireGuard filtern, es seltener blockieren."
      }
    ]
  },
  'free-vpn': {
    h1: 'Kostenloses VPN: was es kann, wo der Haken ist',
    lead:
      'Ein kostenloses VPN verschlüsselt Ihre Verbindung, doch jeder Gratis-Tarif hat einen Haken. FollowNet Free: Basis-Server und Wochenlimit, Neustart montags.',
    sections: [
      {
        title: 'Ist ein kostenloses VPN wirklich kostenlos?',
        body:
          'VPN-Server kosten Geld, also finanziert sich jedes Gratis-VPN irgendwie. Am sichersten ist Freemium: ein kostenloser Tarif mit Grenzen neben einem bezahlten ohne sie. Andere Apps zeigen Werbung, verkaufen Daten über Ihr Verhalten oder leiten fremden Verkehr über Ihr Gerät. Prüfen Sie vor der Installation, welches Modell dahintersteckt. FollowNet arbeitet mit Freemium: Free mit Wochenlimit, Premium ohne.',
      },
      {
        title: 'Was ein Gratis-VPN schützt und was nicht',
        body:
          'Ein gutes kostenloses VPN erledigt dieselbe Grundaufgabe wie ein bezahltes: Es verschlüsselt den Verkehr zwischen Ihrem Gerät und dem VPN-Server. Das WLAN im Café oder Hotel und Ihr Internetanbieter sehen, dass Sie ein VPN nutzen, aber nicht, welche Websites und Apps Sie öffnen. Websites sehen die IP-Adresse des Servers statt Ihrer. Gegen Phishing, Schadsoftware und Betrugsnachrichten hilft es nicht, und Dienste, bei denen Sie angemeldet sind, erkennen Sie weiterhin.',
        image: 'connect',
        imageCaption: 'Ein Tipp auf Verbinden schaltet das VPN ein.',
      },
      {
        title: 'So erkennen Sie ein riskantes Gratis-VPN',
        body:
          'Lassen Sie die Finger davon, wenn unklar ist, wer die App betreibt, die Datenschutzerklärung fehlt oder vage bleibt oder die App Zugriff auf Kontakte, Fotos oder Standort verlangt. „Unbegrenzt und für immer gratis“ ohne Bezahltarif und ohne Werbung wirft die Frage auf, wovon der Anbieter lebt. Laden Sie nur aus dem App Store, von Google Play oder aus dem Chrome Web Store. Eine Browser-Erweiterung schützt nur diesen Browser, nicht das ganze Gerät.',
      },
      {
        title: 'Kostenloses VPN für iPhone, Android, Mac und Chrome',
        body:
          'FollowNet gibt es für iPhone und iPad, Mac und Android sowie als Chrome-Erweiterung. Ein Konto gilt überall. Die Anmeldung klappt ohne Passwort, per Einmalcode an Ihre E-Mail oder mit Apple oder Google. Sie können auch ohne Konto im Gastmodus starten. Die Apps für Smartphone und Mac schützen alle Apps auf dem Gerät, die Chrome-Erweiterung nur Chrome.',
      },
      {
        title: 'Was FollowNet Free bietet und wo es endet',
        body:
          'Free enthält die Basis-Server und ein wöchentliches Datenlimit, das jeden Montag zurückgesetzt wird. Ist es aufgebraucht, gibt es am Montag neues Gratis-Volumen, oder Sie heben das Limit mit Premium auf. Premium öffnet außerdem alle Server und gilt für bis zu fünf Geräte mit einem Abo. Die Server stehen in Frankreich, Deutschland, Finnland, Großbritannien, Spanien, Kanada und den USA. „Optimaler Standort“ wählt den mit dem niedrigsten Ping.',
        image: 'servers',
        imageCaption: '„Optimaler Standort“ wählt den Server mit dem niedrigsten Ping.',
      },
      {
        title: 'Wann gratis reicht und wann sich Bezahlen lohnt',
        body:
          'Ein kostenloser Tarif passt für gelegentliche Nutzung: öffentliches WLAN im Café, Hotel oder am Flughafen, eine Reise oder einfach zum Ausprobieren. Läuft das VPN den ganzen Tag, laden Sie große Dateien oder brauchen Sie es auf mehreren Geräten, ist ein Limit schnell erreicht und ein Abo sinnvoller. Starten Sie gratis, schauen Sie, wie viel Datenvolumen Sie wirklich brauchen, und entscheiden Sie dann.',
      },
    ],
    steps: {
      title: 'Kostenloses VPN in zwei Minuten einrichten',
      items: [
        'FollowNet aus dem App Store, von Google Play oder aus dem Mac App Store laden.',
        'App öffnen und als Gast fortfahren oder per E-Mail-Code, Apple oder Google anmelden.',
        'Die VPN-Konfiguration erlauben, wenn das Gerät fragt. Das passiert nur einmal.',
        'Auf Verbinden tippen und „Optimaler Standort“ ausgewählt lassen.',
        'Prüfen, ob das VPN-Symbol in der Statusleiste erscheint, dann wie gewohnt surfen.',
      ],
    },
    table: {
      title: 'Arten von Gratis-VPNs im Vergleich',
      head: ['Art', 'Was Sie bekommen', 'Der Haken'],
      rows: [
        ['Gratis-Tarif eines Bezahl-VPNs (FollowNet Free)', 'Echte Apps und Verschlüsselung, weniger Server', 'Datenlimit oder andere Grenzen'],
        ['„Unbegrenzte“ Gratis-App mit Werbung', 'Kein Datenlimit', 'Werbung, oft unklarer Betreiber und Datennutzung'],
        ['Kostenlose Browser-Erweiterung', 'Schnell installiert', 'Schützt nur einen Browser'],
        ['Testphase eines Bezahl-VPNs', 'Alle Funktionen für ein paar Tage', 'Oft mit Karte, verlängert sich in ein Abo'],
        ['Eigener VPN-Server', 'Volle Kontrolle', 'Technisches Wissen, und der Server kostet Geld'],
      ],
    },
    bullets: [
      'Jedes Gratis-VPN finanziert sich: per Abo, Werbung oder Ihren Daten',
      'Der Gratis-Tarif eines Bezahl-VPNs ist das sicherste Modell',
      'Nur aus offiziellen App-Stores installieren',
      'FollowNet Free: Basis-Server, Wochenlimit mit Neustart am Montag',
      'Premium: alle Server, kein Limit, bis zu 5 Geräte',
    ],
    cta: CTA,
    faq: [
      { q: 'Gibt es ein komplett kostenloses VPN?', a: 'Ja, viele Apps kosten nichts. Die Server bezahlt trotzdem jemand: Abonnenten eines Bezahltarifs, Werbekunden oder Käufer von Nutzerdaten. Prüfen Sie vor der Installation, wer es ist.' },
      { q: 'Sind kostenlose VPNs sicher?', a: 'Manche ja, manche nein. Der Gratis-Tarif eines Anbieters, der auch ein Abo verkauft, ist meist die sicherste Wahl. Meiden Sie Apps ohne klaren Betreiber, ohne Datenschutzerklärung oder mit unnötigen Berechtigungen.' },
      { q: 'Ist FollowNet kostenlos?', a: 'Ja. FollowNet Free bietet die Basis-Server und ein wöchentliches Datenlimit, das jeden Montag neu startet. Premium hebt das Limit auf, öffnet alle Server und gilt für bis zu fünf Geräte.' },
      { q: 'Brauche ich für FollowNet Free ein Konto?', a: 'Nein, Sie können im Gastmodus starten. Mit einem Konto, per E-Mail-Code oder Apple- bzw. Google-Anmeldung, nutzen Sie denselben Tarif auf iPhone, iPad, Mac, Android und in Chrome.' },
      { q: 'Macht ein kostenloses VPN das Internet langsamer?', a: 'Jedes VPN schickt den Verkehr über seinen Server, daher zählt ein naher Server. „Optimaler Standort“ in FollowNet wählt den mit dem niedrigsten Ping, der Speed Test in der App zeigt Download, Upload und Ping.' },
      { q: 'Macht mich ein Gratis-VPN anonym?', a: 'Nein. Es verbirgt Ihren Verkehr vor dem lokalen Netz und Ihre IP vor Websites. Konten, bei denen Sie angemeldet sind, Cookies und die Websites selbst können Sie aber weiterhin erkennen.' },
      { q: 'Was unterscheidet ein kostenloses von einem bezahlten VPN?', a: 'Meist die Grenzen, nicht die Verschlüsselung: Datenlimit, weniger Server, weniger Geräte. Bei FollowNet bringt Premium alle Server, kein Wochenlimit und bis zu fünf Geräte.' },
    ],
  },
  'vpn-for-android': {
    h1: 'VPN für Android: in zwei Minuten eingerichtet',
    lead:
      'Ein VPN für Android verschlüsselt den Verkehr aller Apps. FollowNet aus Google Play laden, auf Verbinden tippen, Anfrage erlauben. Free hat ein Wochenlimit.',
    sections: [
      {
        title: 'Was ein VPN auf dem Android-Handy macht',
        body:
          'Android erlaubt einer VPN-App, den Verkehr aller Apps durch einen verschlüsselten Tunnel zu leiten: Chrome, Messenger, Mail, Spiele. Das WLAN und Ihr Mobilfunkanbieter sehen nur eine Verbindung zu einem VPN-Server, nicht die Seiten und Apps, die Sie öffnen. Websites sehen die IP-Adresse des Servers statt Ihrer. Vor Phishing, Schadsoftware und Betrugsnachrichten schützt ein VPN nicht, und Konten wie Google erkennen Sie weiterhin.',
      },
      {
        title: 'App oder die VPN-Einstellungen von Android?',
        body:
          'Android hat einen eigenen VPN-Bereich, meist unter Einstellungen → Netzwerk & Internet → VPN. Der Pfad hängt vom Hersteller ab; die Suche nach „VPN“ in den Einstellungen findet ihn. Er ist für Verbindungen gedacht, die Sie von Hand anlegen, etwa das Firmen- oder Uni-VPN mit Serveradresse und Zugangsdaten von der IT. Für den Alltag ist eine App einfacher: Sie bringt eigene Server mit, wählt das Protokoll und verbindet sich selbst neu.',
      },
      {
        title: 'So arbeitet FollowNet auf Android',
        body:
          'Ab Werk steht das Protokoll auf Smart: Smart Connect wählt eines, das im aktuellen Netz funktioniert, und wechselt, wenn ein Verbindungsversuch scheitert. Sie müssen also nicht wissen, was WireGuard oder Hysteria2 ist. „Optimaler Standort“ wählt den Server mit dem niedrigsten Ping. Unter Einstellungen → Automatisch verbinden schaltet sich das VPN im WLAN, im Mobilfunk oder immer selbst ein, und Einstellungen → Kill switch sperrt das Internet, falls das VPN unerwartet abbricht.',
      },
      {
        title: 'Akku, Tempo und Verbindungsabbrüche',
        body:
          'Jedes VPN braucht etwas mehr Akku und leitet den Verkehr über seinen Server, ein naher Server hilft also. WireGuard gilt als sparsam, und der Speedtest in der App zeigt Download, Upload und Ping. Bricht das VPN bei ausgeschaltetem Bildschirm ab, stoppt oft der Energiesparmodus die App im Hintergrund: Stellen Sie die Akkunutzung von FollowNet in den Android-Einstellungen auf „Nicht eingeschränkt“. Je nach Handy heißt die Option etwas anders.',
      },
      {
        title: 'FollowNet Free auf Android und sein Limit',
        body:
          'FollowNet Free bietet die Basis-Server und ein wöchentliches Datenlimit, das jeden Montag neu startet. Ist es aufgebraucht, gibt es am Montag neues Gratis-Volumen, oder Premium hebt das Limit auf. Premium öffnet außerdem alle Server und gilt für bis zu fünf Geräte: Dasselbe Konto läuft auf Android, iPhone, iPad, Mac und in Chrome. Sie können als Gast starten oder sich mit einem Einmalcode per E-Mail oder mit Google anmelden.',
      },
      {
        title: 'Ein VPN auf Android sicher installieren',
        body:
          'Laden Sie VPN-Apps nur aus Google Play, nicht als APK von irgendeiner Website. Prüfen Sie, wer hinter der App steht und ob es eine klare Datenschutzerklärung gibt. Ein VPN braucht die Erlaubnis für eine VPN-Verbindung, aber keinen Zugriff auf Kontakte, Fotos oder SMS. Vorsicht bei Apps, die unbegrenztes Gratis-Volumen ohne Bezahltarif und ohne Werbung versprechen: Irgendjemand bezahlt die Server trotzdem.',
      },
    ],
    steps: {
      title: 'VPN auf Android einrichten: Schritt für Schritt',
      items: [
        'Google Play öffnen, nach FollowNet suchen und die App installieren.',
        'App öffnen und als Gast fortfahren oder mit E-Mail-Code oder Google anmelden.',
        'Auf Verbinden tippen. Android fragt, ob eine VPN-Verbindung erlaubt ist: OK tippen. Das passiert nur einmal.',
        '„Optimaler Standort“ lassen oder einen Server aus der Liste wählen.',
        'Das Schlüsselsymbol in der Statusleiste zeigt: Das VPN ist an.',
        'Optional: Einstellungen → Automatisch verbinden einschalten, damit das VPN von selbst startet.',
      ],
    },
    table: {
      title: 'So kommen Sie auf Android zu einem VPN',
      head: ['Weg', 'Gut für', 'Grenzen'],
      rows: [
        ['VPN-App aus Google Play (FollowNet)', 'Alltag, öffentliches WLAN, Reisen', 'Free: Basis-Server und Wochenlimit'],
        ['VPN-Einstellungen von Android', 'Firmen- oder Uni-VPN von der IT', 'Einrichtung von Hand, keine Serverliste'],
        ['VPN im Browser', 'Schnell privat surfen', 'Schützt nur diesen Browser, keine anderen Apps'],
        ['VPN auf dem Router zu Hause', 'Alle Geräte daheim', 'Nur zu Hause, Einrichtung braucht Know-how'],
      ],
    },
    bullets: [
      'Eine VPN-App schützt auf Android den Verkehr aller Apps',
      'Die VPN-Einstellungen von Android sind für Firmenzugänge gedacht',
      'Smart Connect wählt das Protokoll, „Optimaler Standort“ den Server',
      'Nur aus Google Play installieren',
      'Free: Basis-Server und ein Wochenlimit mit Neustart am Montag',
    ],
    cta: CTA,
    faq: [
      { q: 'Hat Android ein eingebautes VPN?', a: 'Android hat in den Einstellungen einen VPN-Bereich für Verbindungen, die Sie von Hand anlegen, meist für Firma oder Uni. Server bringt er nicht mit, deshalb nutzen Sie im Alltag eine VPN-App.' },
      { q: 'Gibt es ein kostenloses VPN für Android?', a: 'Ja. FollowNet Free aus Google Play bietet die Basis-Server und ein wöchentliches Datenlimit, das jeden Montag neu startet. Premium hebt das Limit auf, öffnet alle Server und gilt für bis zu fünf Geräte.' },
      { q: 'Woran erkenne ich, dass das VPN an ist?', a: 'Android zeigt bei aktiver VPN-Verbindung ein Schlüsselsymbol in der Statusleiste, und der Hauptbildschirm von FollowNet zeigt den Verbindungsstatus.' },
      { q: 'Warum trennt sich mein VPN auf Android ständig?', a: 'Oft stoppt der Energiesparmodus die App im Hintergrund. Stellen Sie die Akkunutzung von FollowNet auf „Nicht eingeschränkt“ und schalten Sie Einstellungen → Automatisch verbinden ein. Der Kill switch sperrt das Internet, bis das VPN wieder steht.' },
      { q: 'Verbraucht ein VPN auf Android viel Akku?', a: 'Etwas, weil das Handy alles verschlüsselt, was es sendet. Ein naher Server und das Protokoll WireGuard halten den Verbrauch niedrig. Brauchen Sie Schutz nur in öffentlichen Netzen, stellen Sie Automatisch verbinden auf „Nur WLAN“.' },
      { q: 'Kann ich ein Konto für Android und iPhone nutzen?', a: 'Ja. Ein FollowNet-Konto funktioniert auf Android, iPhone, iPad, Mac und in Chrome. Premium gilt mit einem Abo für bis zu fünf Geräte.' },
      { q: 'Macht mich ein VPN auf Android anonym?', a: 'Nein. Es verbirgt Ihren Verkehr vor dem lokalen Netz und Ihre IP-Adresse vor Websites, aber Apps und Konten, in denen Sie angemeldet sind, erkennen Sie weiterhin.' },
    ],
  },
  'free-vpn-android': {
    h1: 'Kostenloses VPN für Android: sicher auswählen',
    lead:
      'Ein kostenloses VPN für Android ist sicher, wenn es aus Google Play kommt, nur VPN-Rechte will und offenlegt, wer zahlt. FollowNet Free hat ein Wochenlimit.',
    sections: [
      {
        title: 'Warum viele Gratis-VPNs für Android ein Risiko sind',
        body:
          'Server kosten Geld, also wird jede kostenlose VPN-App irgendwie bezahlt. Manche zeigen bildschirmfüllende Werbung, manche sammeln Daten über die Apps und Seiten, die Sie nutzen, und manche wollen vor allem Berechtigungen auf Ihrem Handy. Ein Platz in Google Play hilft, beweist aber nicht, dass eine App ehrlich ist. Sicherer ist Freemium: ein Gratis-Tarif mit Grenzen neben einem Bezahltarif, der die Server finanziert.',
      },
      {
        title: 'Sechs Prüfungen vor der Installation',
        body:
          'Prüfen Sie, wer die App entwickelt und ob es eine Website und eine klare Datenschutzerklärung gibt. Lesen Sie den Abschnitt Datensicherheit auf der Google-Play-Seite: Dort steht, welche Daten die App nach eigener Angabe erhebt und teilt. Ein VPN braucht die Erlaubnis für eine VPN-Verbindung, nicht Ihre Kontakte, Fotos, SMS oder Ihren Standort. Laden Sie keine APK-Dateien von Websites. Seien Sie skeptisch bei „unbegrenzt, ohne Werbung, ohne Bezahltarif“. Testen Sie nach der Installation, ob das VPN beim Wechsel von WLAN zu Mobilfunk verbunden bleibt.',
      },
      {
        title: 'Was Gratis-Tarife auf Android meist begrenzen',
        body:
          'Rechnen Sie mit mindestens einer Grenze: Datenvolumen pro Tag, Woche oder Monat, weniger Serverstandorte, weniger Tempo, Werbung oder nur ein Gerät. Eine Grenze ist kein schlechtes Zeichen, so finanziert sich ein ehrlicher Gratis-Tarif. Wichtig ist, dass die App sie offen nennt und nicht im Kleingedruckten versteckt.',
      },
      {
        title: 'Das VPN in Pixel-Handys',
        body:
          'Pixel 7 und neuere Pixel-Handys sowie das Pixel Tablet haben VPN by Google ohne Aufpreis eingebaut, in den Ländern, die Google unterstützt, darunter Deutschland, Österreich und die Schweiz. Sie brauchen ein Google-Konto, können keinen Server und keinen Standort wählen, und manches, etwa ein mobiler Hotspot, läuft nicht durch das VPN. Auf anderen Android-Handys fügt das VPN-Menü in den Einstellungen nur ein VPN hinzu, das Sie schon haben, etwa von der Firma.',
      },
      {
        title: 'FollowNet Free auf Android',
        body:
          'FollowNet Free aus Google Play bietet die Basis-Server und ein Wochenlimit, das jeden Montag neu startet. Sie können ohne Konto im Gastmodus beginnen. Smart Connect wählt ein Protokoll, das in Ihrem Netz funktioniert, und „Optimaler Standort“ den Server mit dem niedrigsten Ping. Ist das Limit aufgebraucht, kommt das Gratis-Volumen am Montag zurück, oder Premium hebt das Limit auf, öffnet alle Server und gilt für bis zu fünf Geräte.',
      },
      {
        title: 'So reicht das Gratis-Volumen länger',
        body:
          'Stellen Sie Einstellungen → Automatisch verbinden auf „Nur WLAN“: Dann schaltet sich das VPN im Café-, Hotel- und anderen WLAN von selbst ein, wo es am meisten bringt, und läuft im Mobilfunk nur, wenn Sie auf Verbinden tippen. Große App-Updates und Videos laden Sie zu Hause ohne VPN. Die Traffic-Statistik in der App zeigt, wie viel Sie verbrauchen.',
      },
    ],
    steps: {
      title: 'Kostenloses VPN auf Android sicher einrichten',
      items: [
        'Google Play öffnen und nach FollowNet suchen.',
        'Entwickler und den Abschnitt Datensicherheit auf der App-Seite prüfen.',
        'App installieren und als Gast fortfahren oder per E-Mail-Code oder Google anmelden.',
        'Auf Verbinden tippen und die VPN-Verbindung erlauben, wenn Android fragt.',
        'Auf das Schlüssel-Symbol in der Statusleiste achten: Das VPN ist an.',
        'Einstellungen → Automatisch verbinden auf „Nur WLAN“ stellen, um Volumen zu sparen.',
      ],
    },
    table: {
      title: 'Kostenlose VPN-Optionen auf Android',
      head: ['Option', 'Was Sie bekommen', 'Der Haken'],
      rows: [
        ['Freemium-App (FollowNet Free)', 'Alle Apps geschützt, Basis-Server', 'Wochenlimit, Neustart am Montag'],
        ['VPN by Google auf Pixel', 'Eingebaut, ohne Aufpreis', 'Nur ab Pixel 7, keine Serverwahl'],
        ['„Unbegrenzte“ Apps mit Werbung', 'Kein Datenlimit', 'Werbung, unklar, wer die Server zahlt'],
        ['Gratis-VPN im Browser', 'Schnell privat surfen', 'Nur dieser Browser, keine anderen Apps'],
      ],
    },
    bullets: [
      'Jedes Gratis-VPN wird bezahlt: mit Werbung, Daten oder einem Bezahltarif',
      'Nur aus Google Play installieren und Datensicherheit lesen',
      'Ein VPN braucht VPN-Zugriff, keine Kontakte, Fotos oder SMS',
      'Ab Pixel 7 ist VPN by Google in einigen Ländern eingebaut',
      'FollowNet Free: Basis-Server und ein Wochenlimit mit Neustart am Montag',
    ],
    cta: CTA,
    faq: [
      { q: 'Welches kostenlose VPN für Android ist das beste?', a: 'Das, das offen sagt, wie es die Server bezahlt und was der Gratis-Tarif begrenzt. Eine Freemium-App eines bekannten Entwicklers aus Google Play ist die sicherste Wahl. FollowNet Free bietet Basis-Server und ein Wochenlimit, das jeden Montag neu startet.' },
      { q: 'Sind kostenlose VPNs auf Android sicher?', a: 'Manche. Prüfen Sie Entwickler, Datenschutzerklärung und den Abschnitt Datensicherheit in Google Play und meiden Sie Apps, die Kontakte, Fotos oder SMS wollen. Vor Phishing und Schadsoftware schützt kein VPN.' },
      { q: 'Gibt es ein unbegrenztes Gratis-VPN für Android?', a: 'Manche Apps versprechen unbegrenztes Gratis-Volumen, aber Server kosten Geld, also zahlen Werbung oder Daten dafür. Ein ehrlicher Gratis-Tarif hat meist ein Limit. FollowNet Premium hat kein Wochenlimit.' },
      { q: 'Hat Android ein kostenloses VPN eingebaut?', a: 'Pixel 7 und neuere Pixel-Handys haben VPN by Google in unterstützten Ländern. Auf anderen Android-Handys dient das VPN-Menü in den Einstellungen nur dazu, ein vorhandenes VPN hinzuzufügen.' },
      { q: 'Was passiert, wenn das Limit von FollowNet Free aufgebraucht ist?', a: 'Das Gratis-Volumen kommt am Montag zurück, wenn das Wochenlimit neu startet. Brauchen Sie vorher mehr, hebt Premium das Limit auf.' },
      { q: 'Brauche ich ein Konto für FollowNet Free?', a: 'Nein. Sie können im Gastmodus starten. Mit einem Konto, per Einmal-Code per E-Mail oder Google, nutzen Sie FollowNet auch auf Ihren anderen Geräten.' },
      { q: 'Soll ich ein Gratis-VPN als APK von einer Website laden?', a: 'Nein. Eine APK von einer Website umgeht die Prüfungen von Google Play und kann von jedem verändert worden sein. Installieren Sie VPN-Apps nur aus Google Play.' },
    ],
  },
};
