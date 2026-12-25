/**
 * German copy.
 *
 * Formal address (Sie) throughout, and technology names left in English with
 * German compounds hyphenated around them, which is how they are written in
 * German technical prose: Backend-Services, REST-APIs, React-Oberflächen.
 *
 * Typed as `Dict`, so this file must keep exactly the keys en.ts has.
 */
import type { Dict } from './types';

const de: Dict = {
  meta: {
    title: 'Vuk Cvetković - Software Engineer',
    description:
      'Software Engineer in Niš, Serbien. Vom Backend bis zum Frontend: Node.js (NestJS, Express), Deployment und ereignisgetriebene Kommunikation auf AWS, React.',
    ogImageAlt: 'Vuk Cvetković, Software Engineer',
  },

  nav: {
    skipToContent: 'Zum Inhalt springen',
    sections: 'Abschnitte',
    about: 'Über mich',
    skills: 'Kenntnisse',
    experience: 'Erfahrung',
    projects: 'Projekte',
    services: 'Leistungen',
    contact: 'Kontakt',
    games: 'Spiele',
    themeToggle: 'Design wechseln',
    language: 'Sprache',
  },

  hero: {
    // English, as German tech writes it: "Ingenieur" is a protected title in Germany.
    role: 'Software Engineer',
    location: 'Niš, Serbien',
    positioning:
      'Ich arbeite am ganzen Produkt, vom Datenmodell bis in die Produktion. Das Backend schreibe ich in Node.js (NestJS, Express) und .NET. Auf AWS kümmere ich mich um das Deployment und die ereignisgetriebene Kommunikation zwischen den Services, und alles, was der Nutzer sieht, baue ich in React.',
    cta: 'Kontakt aufnehmen',
    portraitAlt: 'Porträt von Vuk Cvetković',
    portraitPlaceholder: 'Porträt',
  },

  about: {
    label: 'Über mich',
    paragraphs: [
      'Ich arbeite an Kundenprojekten vom ersten Datenmodell bis zum Deployment auf AWS. Dabei fange ich immer bei der Domäne an: welche Daten es gibt, wer darauf zugreifen darf und mit welchen Systemen sie ausgetauscht werden müssen. Daraus ergeben sich die API, die Services und die React-Oberfläche.',
      'Ich habe einen Master in Software Engineering und promoviere jetzt im selben Fach. In meiner Masterarbeit habe ich zwei Machine-Learning-Ökosysteme anhand derselben Aufgabe verglichen: ein YOLOv8m-Modell in Python und ein ML.NET-Modell in .NET, beide hinter einem gemeinsamen NestJS-Gateway und einem React-Frontend.',
      'Das beste Beispiel für meine Frontend-Arbeit ist diese Website selbst: vier Sprachen und sieben Spiele, geschrieben ohne Canvas und ohne Spielbibliothek. Zu jedem Spiel gibt es einen Text darüber, wie es gebaut ist.',
    ],
  },

  skills: {
    label: 'Kenntnisse',
    groups: {
      backend: { name: 'Backend' },
      frontend: { name: 'Frontend' },
      data: { name: 'Daten' },
      cloud: { name: 'Cloud & DevOps' },
    },
  },

  experience: {
    label: 'Erfahrung',
    roles: {
      ncoded: {
        role: 'Backend-Entwickler',
        bullets: [
          'Backend-Services in Node.js (NestJS, Express): REST-APIs, JWT-Authentifizierung, rollenbasierte Zugriffskontrolle und Integrationen mit Drittanbietern, mit SQL- und Dokumentdatenbanken.',
          'Dieselbe Arbeit in .NET, nach Clean Architecture aufgebaut, damit die Geschäftslogik vom Framework getrennt bleibt.',
          'Auf AWS: S3, ECS, EC2, Lambda, Route 53 und EventBridge, für Deployments und die ereignisgetriebene Kommunikation zwischen den Services.',
        ],
      },
      novateq: {
        role: 'Full-Stack-Entwickler',
        bullets: [
          'Backend-Services in .NET Web API und die Firmenwebsite in ASP.NET MVC, beides nach den Anforderungen einzelner Kunden angepasst.',
          'Die Sportsbook-Plattform stabil gehalten und dafür eingehende Störungen abgearbeitet, außerdem Casino-Spielprojekte durchgesehen, um zu verstehen, wie dieser Bereich gebaut ist.',
        ],
      },
    },
  },

  education: {
    label: 'Ausbildung',
    degrees: {
      phd: {
        degree: 'Promotion, Informatik / Software Engineering',
        thesis: 'Dissertation',
        school: 'Fakultät für Elektronik, Universität Niš',
      },
      master: {
        degree: 'Master, Software Engineering',
        thesis: 'Masterarbeit',
        school: 'Fakultät für Elektronik, Universität Niš',
      },
      bachelor: {
        degree: 'Bachelor, Informatik',
        thesis: 'Bachelorarbeit',
        school: 'Fakultät für Elektronik, Universität Niš',
      },
    },
  },

  projects: {
    label: 'Projekte',
    liveLabel: 'Live',
    sourceLabel: 'Quellcode',
    all: 'Alle Projekte',
    view: 'Ausführlich lesen',
    /** The words round a card's measured result, `outcome` in src/site.ts:
        `{from}` is what the figure is compared with, printed in this locale. */
    outcomes: {
      objectDetection: 'mAP@0.5 für YOLOv8m, gegenüber {from} bei ML.NET',
      encryptix: '150 Dateien parallel, statt {from}',
    },
    figures: {
      bounceReel: ['Spiele', 'pro Video, auf die Sekunde', 'in 1080×1920'],
      gym: ['Übungen', 'Muskelgruppen', 'Tipp pro Satz'],
    },
    reelLabels: {
      bounceReel: 'Was dabei entsteht',
      gym: 'Auf dem Handy',
    },
    back: 'Projekte',

    index: {
      metaTitle: 'Projekte - Vuk Cvetković',
      metaDescription:
        'Projekte von Vuk Cvetković, Software Engineer in Niš: was jedes System tut, wie es gebaut ist und was dabei herauskam.',
      heading: 'Projekte',
      intro:
        'Arbeiten, die ich ausführlich beschreiben kann: was sie tun, wie sie gebaut sind und was dabei herauskam. Jede hat eine eigene Seite.',
    },

    detail: {
      year: 'Jahr',
      demo: 'Demo',
      screens: 'Das Produkt in Bildern',
      context: 'Rahmen',
      domain: 'Domäne',
      flow: 'Der Weg einer Anfrage',
      overview: 'Überblick',
      architecture: 'Architektur',
      features: 'Was es kann',
      dataset: 'Datensatz und Training',
      results: 'Ergebnisse',
      stack: 'Technologien',
      takeaway: 'Was ich daraus mitnehme',
    },

    flowCaptions: {
      entry: 'Eingang',
      core: 'Orchestrierung',
      lane: 'Parallel',
      exit: 'Ausgabe',
    },

    stackGroups: {
      frontend: 'Frontend',
      gateway: 'Gateway',
      pythonService: 'Python-Service',
      dotnetService: '.NET-Service',
      data: 'Datensatz',
      client: 'Client',
      service: 'Service',
      interface: 'Oberfläche',
      capture: 'Mitschnitt',
      charts: 'Diagramme',
      mobile: 'Mobile App',
      api: 'API',
      studio: 'Studio',
      billing: 'Zahlungen und E-Mails',
      publishing: 'Veröffentlichung',
      app: 'App',
      offline: 'Offline',
      figure: 'Die Figur',
    },

    items: {
      bounceReel: {
        title: 'BounceReel',
        tagline: 'Spiel auswählen, auf Record drücken, und der Browser liefert ein fertiges Hochkant-Video.',
        description:
          'Eine Website, auf der Creator Spielvideos für YouTube Shorts, TikTok und Instagram Reels machen. Der Browser spielt das ganze Spiel vorab durch, damit es genau zur gewählten Länge endet, zeichnet es in 1080×1920 mit 60 Bildern pro Sekunde, fügt Ton und einen Sprecher hinzu und speichert ein MP4. Dahinter stehen Konten, eine Videobibliothek, Abonnements und ein Adminbereich, alles auf Cloudflare. Ich habe alles selbst gebaut, von der Idee bis zur Bezahlung.',
        metaTitle: 'BounceReel - Vuk Cvetković',
        metaDescription:
          'Ein Produkt von Vuk Cvetković: eine Website, die im Browser Spielvideos für Shorts, TikTok und Reels macht, mit Konten, Abonnements und Videobibliothek auf Cloudflare.',
        context: 'Mein eigenes Produkt, online auf bouncereel.com',
        domain: 'Spielvideos für Shorts, TikTok und Reels',

        flow: {
          entry: 'Ein gewürfeltes Duell',
          entryLabel: '',
          core: 'Das Spiel, vorab durchgespielt',
          branches: [
            { title: 'Bild', badge: '1080×1920, 60 fps' },
            { title: 'Ton', badge: 'Entsteht aus jedem Treffer' },
            { title: 'Sprecher', badge: 'Kokoro, im Browser' },
          ],
          exit: 'Ein fertiges MP4',
          exitLabel: '',
          exitNote: 'Die Einstellungen kommen in die Bibliothek',
        },

        overview: [
          'BounceReel macht kurze Videos von Spielen, die sich selbst spielen: zwei Bälle durchbrechen Schichten immer größerer Zahlen, Flaggen kappen sich in einer runden Arena gegenseitig die Fäden, und in einem Fußballspiel steht das Tor niemals still. Sie wählen ein Spiel, würfeln, stellen Länge und Ton ein und drücken auf Record.',
          'Es muss nichts installiert werden, und kein Video wird auf einem Server berechnet. Der Browser spielt das Spiel, nimmt es auf und speichert die Datei. Der Server kümmert sich um alles andere: Konten, Tarife, Zahlungen, die Bibliothek und den Adminbereich.',
        ],

        steps: [
          {
            title: 'Der Würfel bestimmt das Duell',
            body: 'Alles Zufällige kommt aus einem einzigen Seed: die Startpositionen, die Winkel, der Sieger. Derselbe Seed spielt immer dasselbe Spiel, bis zum letzten Abprall. Die Vorschau ist also genau das, was aufgenommen wird.',
          },
          {
            title: 'Das Spiel wird an die Länge angepasst',
            body: 'Bevor etwas gezeichnet wird, spielt das Studio das ganze Spiel im Speicher durch. Bei einem Ballrennen misst es, wann jeder Ball die Linie erreicht, passt die Geschwindigkeiten an und misst erneut, bis das Rennen die gewählte Länge füllt und so knapp endet wie gewünscht, vom Fotofinish bis zu zehn Sekunden Abstand.',
          },
          {
            title: 'Der Sprecher bekommt seinen Text',
            body: 'Der Sieger steht schon fest, also kann der Sprecher beide Seiten vorstellen und den Gewinner rechtzeitig nennen. Die Stimme ist Kokoro, ein kostenloses Modell, das im Browser selbst läuft, auf der Grafikkarte, wenn es eine gibt.',
          },
          {
            title: 'Bild und Ton werden zusammen aufgenommen',
            body: 'Der Canvas zeichnet 60 Bilder pro Sekunde, der Ton entsteht aus den Treffern im Spiel, und beides geht direkt in ein MP4. Wenn Bild oder Ton während der Aufnahme stocken, verwirft das Studio den Versuch und nimmt von selbst neu auf.',
          },
          {
            title: 'Die Bibliothek behält das Rezept',
            body: 'Die Datei bekommt der Creator, und der Server merkt sich, woraus sie entstanden ist: Seed, Spiel, Look und Ergebnis. Das reicht, um das Video wieder im Studio zu öffnen, es noch einmal zu machen oder zu ändern.',
          },
        ],

        features: [
          {
            title: 'Drei Spiele',
            body: 'Ball Race mit 15 Zahlenfolgen, Arena Clash mit 199 Flaggen und Goal Rush mit 157 Vereinen und 453 Spielern. Jeder Wurf ergibt ein neues Duell.',
          },
          {
            title: 'Genau die gewünschte Länge',
            body: 'Von 20 bis 90 Sekunden, mit einem Regler. Das Spiel wird so berechnet, dass es dann endet, und der letzte Moment blendet in den ersten über. So läuft das Video ohne Schnitt in der Schleife.',
          },
          {
            title: 'Tarife und Zahlungen',
            body: 'Vier Tarife, einer davon kostenlos, monatlich oder jährlich. Die Zahlungen laufen über Paddle, dessen signierte Ereignisse ein Abonnement öffnen, ändern und beenden.',
          },
          {
            title: 'Eine Bibliothek für jedes Konto',
            body: 'Jede Aufnahme mit Ergebnis und Links zu YouTube, TikTok und Instagram, dazu Suche, Filter und der Weg zurück ins Studio.',
          },
          {
            title: 'Ein Adminbereich',
            body: 'Nutzer, Tarife, Abonnements und Nachrichten, mit einem Protokoll, wer was geändert hat. Eine Nachricht vom Support erscheint sofort auf jeder Seite, die der Kunde geöffnet hat.',
          },
          {
            title: 'Veröffentlichen nach Plan',
            body: 'Die Videos für die Kanäle von BounceReel gehen von selbst raus, zu den Zeiten aus dem Adminbereich: auf YouTube Shorts, Instagram Reels und TikTok.',
          },
        ],

        dataset: [],

        results: {
          columns: [],
          rows: [],
          notes: [],
        },

        takeaway: [
          'Alles beruht auf einer Entscheidung: Das Spiel wird gespielt, bevor es gezeigt wird. Deshalb endet das Video pünktlich, deshalb kennt der Sprecher den Sieger, deshalb beginnt die Zeitlupe kurz vor dem Ziel, und deshalb reichen ein paar Einstellungen, um dasselbe Video noch einmal zu machen.',
          'BounceReel ist ein ganzes Produkt von einer Person. Ich habe die Spiele und die Website entworfen, das Studio, die API und den Adminbereich geschrieben, die Zahlungen eingerichtet, und ich betreibe die Kanäle mit den Videos, die es macht.',
        ],

        reels: [
          {
            title: 'Ball Race',
            body: 'Zwei Bälle durchbrechen Schichten immer größerer Zahlen. Wer zuerst durch die letzte kommt, gewinnt.',
          },
          {
            title: 'Arena Clash',
            body: 'Jede Flagge hängt an Fäden und kappt die der anderen. Die letzte im Spiel gewinnt.',
          },
          {
            title: 'Goal Rush',
            body: 'Neunzig Minuten, zwei Seiten und ein Tor, das ständig um das Spielfeld kreist.',
          },
        ],
        screens: [
          {
            title: 'Die Startseite',
            body: 'Alle drei Spiele laufen live im Kopfbereich, gezeichnet vom selben Code wie die Videos.',
          },
          {
            title: 'Eine Seite für jedes Spiel',
            body: 'Die Regeln, aufgenommene Videos und die Zahlen zu jedem Spiel.',
          },
          {
            title: 'Die Videobibliothek',
            body: 'Jede Aufnahme mit ihrem Ergebnis und wo sie veröffentlicht wurde.',
          },
          {
            title: 'Die Tarife',
            body: 'Ein kostenloser und drei bezahlte, monatlich oder jährlich.',
          },
        ],
      },

      gym: {
        title: 'Gym',
        tagline: 'Ein Trainingstagebuch, das Ihre Sätze ausfüllt, den arbeitenden Muskel zeigt und sagt, wann mehr Gewicht dran ist.',
        description:
          'Eine Trainings-App für das Handy. Sie weiß, welcher Tag des Plans dran ist, trägt Gewicht und Wiederholungen vom letzten Mal ein, misst die Pause und schlägt das nächste Gewicht vor. Jede der 91 Übungen zeigt eine anatomische Figur in Bewegung, mit dem arbeitenden Muskel in Rot. Alles funktioniert ohne Verbindung und geht an den Server, sobald es wieder eine gibt. Ich habe alles selbst gebaut: die App, den Server und die Figur.',
        metaTitle: 'Gym - Vuk Cvetković',
        metaDescription:
          'Eine Trainings-App von Vuk Cvetković: ein Trainingsplan, Sätze mit einem Tipp erfasst, 91 Übungen an einer anatomischen Figur, und alles funktioniert offline. Mit React und Cloudflare.',
        context: 'Mein eigenes Produkt, online auf gym.vukcvetkovic.com',
        domain: 'Krafttraining, auf dem Handy',

        flow: {
          entry: 'Ein Tipp auf einen Satz',
          entryLabel: '',
          core: 'Die App auf dem Handy',
          branches: [
            { title: 'Bildschirm', badge: 'Der Satz wird grün' },
            { title: 'Handyspeicher', badge: 'Gesichert auch ohne Netz' },
            { title: 'Pausentimer', badge: 'Startet von selbst' },
          ],
          exit: 'Das Konto auf dem Server',
          exitLabel: '',
          exitNote: 'Gesendet, sobald es Verbindung gibt',
        },

        overview: [
          'Gym ist eine Trainings-App. Sie schreiben einmal einen Plan oder importieren ihn aus einer Datei. Danach weiß die App, welcher Tag dran ist, füllt Gewicht und Wiederholungen für jeden Satz aus und startet die Pause, sobald Sie einen Satz abhaken. Erreichen alle Sätze das obere Ende ihres Bereichs, schlägt sie mehr Gewicht vor, und Sie entscheiden.',
          'Jede der 91 Übungen zeigt eine anatomische Figur in einer Schleife von drei Sekunden, der arbeitende Muskel in Rot, die helfenden in hellem Orange. Neue Konten gibt es auf Einladung, jeder hat seinen eigenen Plan, und alles gibt es auf Englisch und auf Serbisch.',
        ],

        steps: [
          {
            title: 'Der Plan sagt, was dran ist',
            body: 'Das nächste Training ist immer der nächste Tag des Plans, egal was der Kalender sagt. Wer den Dienstag verpasst, macht dieses Training am Donnerstag. Ein Tag lässt sich auch überspringen, und ein zusätzliches Training ändert die Reihenfolge nicht.',
          },
          {
            title: 'Die Sätze sind schon ausgefüllt',
            body: 'Gewicht und Wiederholungen kommen vom letzten Mal, mit einer Wiederholung mehr im ersten Satz, in dem noch Platz ist. Läuft ein Satz wie geplant, reicht ein Tipp. Bei der Langhantel steht auch dabei, welche Scheiben auf jede Seite kommen.',
          },
          {
            title: 'Ein Haken sichert den Satz und startet die Pause',
            body: 'Der Satz wird grün, die Änderung kommt in eine Datenbank auf dem Handy selbst, und die Pause läuft. Die App merkt sich den Moment, in dem die Pause endet, also stimmt die Zeit auch, wenn das Handy gesperrt war.',
          },
          {
            title: 'Der Server bekommt es danach',
            body: 'Anderthalb Sekunden nach einer Änderung schickt die App sie an den Server. Ohne Verbindung behält sie die Änderung und versucht es erneut. So hat jedes Gerät mit demselben Konto denselben Plan und dieselben Trainings.',
          },
          {
            title: 'Das nächste Gewicht wird berechnet',
            body: 'Am Ende des Trainings übernimmt der Plan die bewegten Gewichte. Haben alle Sätze das obere Ende des Bereichs erreicht, schlägt die App mehr Gewicht vor. Liegen die Wiederholungen zweimal nacheinander unter dem Bereich, schlägt sie weniger vor. Es bleibt immer ein Vorschlag.',
          },
        ],

        features: [
          {
            title: '91 gezeichnete Übungen',
            body: 'Jede Bewegung lässt sich anhalten und mit dem Daumen langsam durchgehen. Dazu gibt es den Muskel aus der Nähe und eine Anleitung, Schritt für Schritt.',
          },
          {
            title: 'Eine Figur, für die App gemacht',
            body: 'Der Körper stammt aus Z-Anatomy, einem offenen Anatomie-Atlas (CC BY-SA 4.0). Ein Programm in Python gibt ihm ein Skelett mit Gelenken, berechnet die Bewegung der Muskeln in 61 Positionen und zeichnet jede Übung in Blender.',
          },
          {
            title: 'Funktioniert ohne Netz',
            body: 'Die App, der Plan und alle Figuren liegen auf dem Handy, also läuft ein Training im Keller wie jedes andere. Die App lässt sich zum Startbildschirm hinzufügen und öffnet sich wie jede andere.',
          },
          {
            title: 'Supersätze und Dropsätze',
            body: 'Ein Supersatz läuft Runde für Runde, mit einer Pause nach jeder Runde. Für einen Dropsatz schlägt die App etwa ein Fünftel weniger Gewicht vor, und es geht ohne Pause weiter.',
          },
          {
            title: 'Statistik und Körper',
            body: 'Sätze pro Muskel am Körper gezeigt, Rekorde und das geschätzte Maximum für eine Wiederholung, das Körpergewicht im Wochenschnitt und der Tag, an dem das Ziel erreicht ist.',
          },
          {
            title: 'Freunde',
            body: 'Freunde sehen gegenseitig Pläne, Trainings und Rekorde, aber nie Körpergewicht, Maße oder Notizen. Nachrichten kommen sofort an, und bei geschlossener App als Mitteilung.',
          },
        ],

        dataset: [],

        results: {
          columns: [],
          rows: [],
          notes: [],
        },

        takeaway: [
          'Alles beruht auf einer Regel: Nichts wartet auf das Netz. Ein Satz wird zuerst auf dem Handy gesichert und danach an den Server geschickt. So antwortet die App sofort, auch in einem Studio, in dem der Empfang kommt und geht.',
          'Gym ist ein ganzes Produkt von einer Person. Ich habe die Bildschirme und die Trainingsregeln entworfen, die App und die API geschrieben und das Programm gebaut, das jede Übung zeichnet. Trainingslogik, Konten und Synchronisierung sind durch automatische Tests abgedeckt.',
        ],

        reels: [
          {
            title: 'Ein Training',
            body: 'Den fälligen Tag starten, die Sätze abhaken und das vorgeschlagene Gewicht übernehmen.',
          },
          {
            title: 'Die Figur',
            body: 'Anhalten oder mit dem Daumen bewegen und sehen, welcher Muskel arbeitet.',
          },
          {
            title: 'Fortschritt',
            body: 'Die Woche am Körper gezeigt, die Übungen hinter jedem Muskel, Gewicht, Schritte und Maße.',
          },
        ],
        screens: [
          {
            title: 'Die Startseite',
            body: 'Die Figur wechselt mit der Übung, und die Seite gibt es auf Englisch und auf Serbisch.',
          },
          {
            title: 'Eine Übung',
            body: 'Die Bewegung, die trainierten Muskeln, die Tage im Plan und der Verlauf.',
          },
          {
            title: 'Der Plan',
            body: 'Die Trainingstage mit ihren Übungen und die Sätze pro Woche für jeden Muskel.',
          },
          {
            title: 'Der Körper',
            body: 'Das Gewicht nach Wochen und der Weg zum Ziel, Schritte und Maße.',
          },
        ],
      },

      objectDetection: {
        title: 'Vergleichendes System zur Objekterkennung',
        tagline: 'Ein Bild, zwei Machine-Learning-Ökosysteme, eine Antwort im selben Format.',
        description:
          'Meine Masterarbeit. Dasselbe Bild läuft durch ein YOLOv8m-Modell in Python und ein ML.NET-Modell in .NET. Beide liegen hinter einem Gateway, das immer im selben Format antwortet, sodass ein einziges React-Frontend beide Ergebnisse darstellt. Nach der Neuannotation des Datensatzes erreichte YOLOv8m 0,916 mAP@0.5, ML.NET 0,748.',
        metaTitle: 'Vergleichendes System zur Objekterkennung - Vuk Cvetković',
        metaDescription:
          'Ein System aus meiner Masterarbeit: YOLOv8m in Python und ML.NET in .NET hinter einem NestJS-Gateway, verglichen anhand desselben Datensatzes zu Schutzausrüstung.',
        context: 'Masterarbeit, Fakultät für Elektronik in Niš',
        domain: 'Persönliche Schutzausrüstung auf der Baustelle',

        flow: {
          entry: 'React-Frontend',
          entryLabel: 'Bild, multipart/form-data',
          core: 'NestJS-Gateway',
          branches: [
            { title: 'FastAPI-Service', badge: 'Ultralytics YOLOv8m' },
            { title: 'ASP.NET-Core-Service', badge: 'ML.NET-Modell' },
          ],
          exit: '',
          exitLabel: 'Ein JSON-Format: Rahmen, Klassen, Konfidenz',
          exitNote: '',
        },

        overview: [
          'Die Masterarbeit geht der Frage nach, was sich ändert, wenn dieselbe Erkennungsaufgabe zweimal umgesetzt wird: einmal in Python, wie in der Forschung üblich, und einmal in .NET, auf dem das Backend ohnehin läuft. Das System trainiert ein YOLOv8m-Modell und ein ML.NET-Modell auf denselben annotierten Bildern, stellt beide hinter eine gemeinsame API und schickt ein Bild durch eines der beiden oder durch beide.',
          'Es geht um persönliche Schutzausrüstung auf der Baustelle, in sechs Klassen: Helm, Weste und Handschuhe, jeweils vorhanden oder fehlend. Entscheidend sind die negativen Klassen. So ein System nützt nur, wenn es erkennt, dass jemand keinen Helm trägt, und nicht bloß, dass irgendwo im Bild ein Helm zu sehen ist.',
        ],

        steps: [
          {
            title: 'Das Frontend sendet das Bild',
            body: 'React schickt die Datei als multipart/form-data, das gewählte Modell steht in einem zweiten Feld. Sind beide Modelle gewählt, gehen die zwei Anfragen parallel hinaus, und verglichen wird dasselbe Bild im selben Moment.',
          },
          {
            title: 'Das Gateway leitet es weiter',
            body: 'NestJS ist die einzige Adresse, die das Frontend kennt. Das Gateway nimmt den Upload an und gibt ihn an den FastAPI-Service oder den ASP.NET-Core-Service weiter. So können sich die beiden ML-Services unabhängig vom Client ändern.',
          },
          {
            title: 'Der Service führt die Inferenz aus',
            body: 'Python liest das Bild als RGB ein und übergibt es an YOLOv8m. Die geladenen Gewichte bleiben im Speicher, damit die .pt-Datei nicht bei jeder Anfrage neu gelesen wird. Die .NET-Seite konvertiert das Bild in ein MLImage und wählt das ML.NET-Modell anhand seiner ID.',
          },
          {
            title: 'Beide antworten in derselben Form',
            body: 'Klasse, Score und ein Rahmen als x1, y1, x2, y2, dazu die Modell-ID, der Annotationssatz, auf dem trainiert wurde, und die ursprünglichen Bildmaße. Die .NET-Seite begrenzt ihre Koordinaten zuerst auf diese Maße, damit ein Rahmen das Bild nie verlassen kann.',
          },
          {
            title: 'Das Frontend zeichnet es',
            body: 'Die Antwort ist in beiden Fällen gleich aufgebaut, deshalb gibt es in der Oberfläche keinen YOLO-Zweig und keinen ML.NET-Zweig. Das Frontend rechnet die Koordinaten von der Originalgröße auf die angezeigte Größe um und zeichnet Rahmen, Klassen und Konfidenzwerte über das Bild.',
          },
        ],

        features: [
          {
            title: 'Ein Modell oder beide',
            body: 'Ein Service allein oder beide gleichzeitig, in zwei Panels mit demselben Bild. Alle vier trainierten Modelle lassen sich namentlich auswählen.',
          },
          {
            title: 'Eine Konfidenzschwelle, die Sie einstellen',
            body: 'Ein Schieberegler blendet alles unterhalb der Schwelle aus, so wie ein System im echten Einsatz nur auf Vorhersagen oberhalb eines Grenzwerts reagiert und nicht auf alles, was das Modell liefert.',
          },
          {
            title: 'Alle Erkennungen als Liste',
            body: 'Klasse und Score je Erkennung. Eine ausgewählte Erkennung wird im Bild freigestellt, und so lässt sich auch eine Szene mit acht überlappenden Rahmen prüfen.',
          },
          {
            title: 'Umriss, Füllung, Zoom und Pan',
            body: 'Rahmen als Umriss oder als gefüllte Fläche, eine Erkennung oder alle, dazu Zoom und Pan, um einen Rahmen mit den Pixeln darunter abzugleichen.',
          },
          {
            title: 'Die beiden Antworten nebeneinander',
            body: 'Dauer der Anfrage, Zahl der Erkennungen, mittlere Konfidenz, stärkste Erkennung und welcher Service zuerst geantwortet hat.',
          },
          {
            title: 'Health-Checks',
            body: 'Gateway, Python-API und .NET-API melden jeweils Status und Antwortzeit, denn drei Prozesse können unabhängig voneinander ausfallen, und bei einem leeren Panel soll erkennbar sein, welcher es ist.',
          },
        ],

        dataset: [
          'Der Datensatz entstand in Roboflow aus zwei öffentlichen Datensätzen, die geprüft und zusammengeführt wurden: 2.911 Bilder, davon 2.374 für das Training, 290 für die Validierung und 247 für den Test, automatisch ausgerichtet und auf 640x640 skaliert. Die Python-Seite bekommt ihn im YOLO-Format, die .NET-Seite im COCO-Format, weil Model Builder dieses Format für die Objekterkennung erwartet. So hat jedes Werkzeug sein Format, bei identischen Bildern und identischen Klassen.',
          'Dann kam der Teil, den ich nicht eingeplant hatte. Nach dem ersten Durchgang gab es 8.813 Annotationen, eine zweite Durchsicht brachte die Zahl auf 17.942. Mehr als die Hälfte der Objekte war also nicht gelabelt. Ein Objekt, das im Bild vorhanden ist, in den Labels aber fehlt, bringt dem Modell im Training bei, dass es Hintergrund ist, und zählt in der Auswertung als Fehler, wenn das Modell es trotzdem erkennt.',
          'Beide Modelle wurden ausgehend von vortrainierten Gewichten 50 Epochen lang bei 640x640 trainiert. Die Parameter blieben über beide Datensatzversionen gleich, damit sich ein Unterschied in den Ergebnissen auf die Annotationsqualität zurückführen lässt und nicht auf die Konfiguration. Model Builder hört beim trainierten Modell auf, deshalb brauchte die .NET-Seite einen eigenen Auswertungs-Service: Er lädt die COCO-Annotationen, erstellt Vorhersagen für den Validierungssatz und berechnet Precision, Recall, F1 und mAP@0.5 samt Konfusionsmatrizen und Precision-Recall-Kurven. Damit steht ML.NET auf derselben Grundlage wie die Ausgabe, die Ultralytics von sich aus liefert.',
        ],

        results: {
          columns: [
            'Modell',
            'Annotationen',
            'Precision',
            'Recall',
            'F1',
            'mAP@0.5',
            'mAP@0.5:0.95',
          ],
          rows: ['YOLOv8m', 'YOLOv8m', 'ML.NET', 'ML.NET'],
          notes: [
            'Die Neuannotation hat bei beiden Modellen jede Metrik verändert. YOLOv8m stieg von 0,790 auf 0,916 mAP@0.5, ML.NET von 0,580 auf 0,748. Relativ gesehen hat also das schwächere Modell am meisten gewonnen, 29 Prozent gegenüber 16. Der erste Durchgang hatte es am stärksten ausgebremst.',
            'YOLOv8m liegt in den Zahlen vorn, und am wichtigsten ist der Abstand beim Recall: 0,867 gegenüber 0,709 auf dem korrigierten Datensatz, bei nahezu gleicher Precision. Bei Schutzausrüstung kommt es genau auf diese Asymmetrie an, denn eine verpasste Erkennung ist ein Mensch, den das System stillschweigend als in Ordnung meldet, und an der Precision allein sieht man nicht, dass das passiert ist.',
            'Der Vergleich ist fair, weil der Aufbau auf beiden Seiten gleich war: eine Bilddomäne, dieselben sechs Klassen und vergleichbare Parameter statt einer getrennten Abstimmung für jedes Modell.',
          ],
        },

        takeaway: [
          'Über das Ergebnis haben eher die Daten entschieden als die Wahl des Frameworks. Die Annotationen derselben 2.911 Bilder zu überarbeiten, hat beide Modelle weiter vorangebracht, als der Abstand zwischen den beiden Ökosystemen ML.NET zurückgeworfen hat, und mit diesem Fazit hatte ich nicht gerechnet.',
          'Das technische Fazit ist praktischer. Python ließ mir Raum zum Experimentieren und lieferte das Auswertungsmaterial gleich mit, .NET lieferte ein Modell, das sich ohne Zwischenschicht in einen ASP.NET-Core-Service einfügt, und nur wegen der einheitlichen Antwort kann ein einziges Frontend die beiden als austauschbar behandeln.',
        ],

        reels: [],
        screens: [],
      },

      encryptix: {
        title: 'Encryptix',
        tagline:
          'Drei Verschlüsselungsverfahren hinter einem Service und ein Hash an beiden Enden als Beweis, dass die Datei unverändert zurückkommt.',
        description:
          'Meine Bachelorarbeit. Ein Desktop-Client übergibt einen ganzen Ordner an einen WCF-Service, der jede Datei mit AES, RC6 oder XXTEA verschlüsselt. RC6 und XXTEA habe ich nach ihrer Spezifikation selbst implementiert, statt sie aus einer Bibliothek zu übernehmen. Vor und nach jedem Durchgang wird ein SHA-512-Hash festgehalten, damit sich nachweisen lässt, dass der Hin- und Rückweg verlustfrei war. Parallel verarbeitet, dauerte ein Durchgang über 150 Dateien 44,16 statt 68,91 Sekunden.',
        metaTitle: 'Encryptix - Vuk Cvetković',
        metaDescription:
          'Ein Projekt aus der Bachelorarbeit: ein Windows-Forms-Client und ein WCF-Service, die einen ganzen Ordner mit AES, RC6 oder XXTEA verschlüsseln und den Hin- und Rückweg mit SHA-512 prüfen.',
        context: 'Bachelorarbeit, Fakultät für Elektronik in Niš',
        domain: 'Dateiverschlüsselung auf dem Desktop',

        flow: {
          entry: 'Ein Ordner, rekursiv als Bytes gelesen',
          entryLabel: '',
          core: 'WCF-Service',
          branches: [
            { title: 'AES', badge: 'CBC, aus der .NET-Bibliothek' },
            { title: 'RC6', badge: 'Von Hand geschrieben, 20 Runden' },
            { title: 'XXTEA', badge: 'Von Hand geschrieben, Feistel-Netzwerk' },
          ],
          exit: 'Eine verschlüsselte Datei je Eingabe',
          exitLabel: '',
          exitNote: 'SHA-512 vor und nach dem Durchgang',
        },

        overview: [
          'Encryptix arbeitet mit ganzen Ordnern statt mit einzelnen Dateien. Sie wählen ein Verzeichnis, die Anwendung liest alles darin samt Unterordnern, und dann läuft eines von drei symmetrischen Verfahren über den gesamten Inhalt. Den verschlüsselten Baum, den entschlüsselten Baum und das Hash-Protokoll schreibt sie jeweils an einen Ort Ihrer Wahl.',
          'Es sind drei Verfahren, weil nur eines davon fertig mitgeliefert wurde. AES ist die Implementierung aus der .NET-Bibliothek, wie sie jede vernünftige Anwendung verwenden würde. RC6 und XXTEA sind nach ihren Spezifikationen gebaut, und darin lag die eigentliche Arbeit: die Schlüsselexpansion, das Auffüllen der Blöcke, die Rotationen und der bewusste Ganzzahlüberlauf, auf dem XXTEA beruht.',
        ],

        steps: [
          {
            title: 'Der Client liest den Ordner',
            body: 'Ein Ordnerdialog, dann ein rekursiver Durchlauf, der jede Datei unabhängig von der Endung als rohe Bytes liest und Name, Endung, Verzeichnis und Inhalt als einen Datensatz zusammenhält. Der Inhalt wird nirgends interpretiert, eine .txt und eine .exe nehmen also denselben Weg durch das Programm.',
          },
          {
            title: 'Ein Hintergrund-Task hält das Fenster reaktionsfähig',
            body: 'Windows Forms gibt der Anwendung einen einzigen Thread, und diesem Thread gehören die Steuerelemente. Würde ein großer Ordner auf ihm gelesen, fröre das Fenster ein, und mit ihm die Ladeanzeige, die währenddessen laufen soll. Das Lesen läuft deshalb als Task, und die Fortsetzung läuft wieder im Synchronisationskontext des Formulars, denn nur von dort aus dürfen die Schaltflächen erneut freigegeben werden.',
          },
          {
            title: 'Die Liste geht an den Service',
            body: 'Der Client ruft den WCF-Service über HTTP auf. Für diese Datenmenge mussten beide Seiten umkonfiguriert werden: Die Puffergrenzen stehen auf dem größten Wert, den ein int fassen kann, und der Übertragungsmodus ist von gepuffert auf gestreamt umgestellt, sodass nur der Nachrichtenkopf gepuffert wird und nicht die ganze Dateiliste. Das Zeitlimit liegt auf beiden Seiten bei zehn Minuten.',
          },
          {
            title: 'Der Service verschlüsselt, Datei für Datei',
            body: 'Der gewählte Algorithmus bekommt die Liste, den Schlüssel und - bei AES - den Initialisierungsvektor. RC6 und XXTEA arbeiten nur mit vollen Blöcken, deshalb füllt jedes der beiden Verfahren das Byte-Array auf seine Blockgröße auf und schreibt die ursprüngliche Länge in die ersten vier Bytes. So kann die Entschlüsselung die Auffüllung wieder abschneiden, statt raten zu müssen, wo die Datei endete.',
          },
          {
            title: 'Beide Enden werden gehasht',
            body: 'Neben jeder Datei liegt eine Textdatei mit vier SHA-512-Zeilen: vor dem Verschlüsseln, nach dem Verschlüsseln, vor dem Entschlüsseln, nach dem Entschlüsseln. Entscheidend sind die erste und die letzte, und sie müssen identisch sein. Darin besteht die ganze Integritätsprüfung, und wer die Textdatei öffnet, kann sie selbst nachvollziehen.',
          },
        ],

        features: [
          {
            title: 'Ein ganzer Ordner auf einmal',
            body: 'Unterordner eingeschlossen, in beliebiger Tiefe. Der Ausgabebaum bildet den Eingabebaum nach. Die Struktur ergibt sich aus dem Pfad jeder Datei relativ zum Wurzelordner, nicht aus einem Mitzählen der Rekursion.',
          },
          {
            title: 'Drei Verfahren, ein Formular',
            body: 'AES mit einem Schlüssel aus 32 Zeichen und einem IV aus 16, RC6 und XXTEA mit Schlüsseln aus 16 Zeichen. Jedes hat sein eigenes Fenster, und jedes Feld wird geprüft, bevor irgendetwas geschrieben wird.',
          },
          {
            title: 'Der Beweis, dass nichts verloren ging',
            body: 'Der SHA-512 des Klartexts vor dem Verschlüsseln, verglichen mit dem SHA-512 des Klartexts nach dem Entschlüsseln. Stimmen beide überein, war der Hin- und Rückweg verlustfrei.',
          },
          {
            title: 'Sequenziell oder parallel',
            body: 'Beide Modi sind eingebaut, ein Kontrollkästchen schaltet zwischen ihnen um. Im parallelen Modus wird die Dateiliste auf eine parallele Schleife verteilt, und weil keine Datei von einer anderen abhängt, muss nichts gesperrt oder zusammengeführt werden. Was das bringt, zeigen die Ergebnisse unten.',
          },
          {
            title: 'Ein Fortschrittsbalken, der mit der Arbeit fertig wird',
            body: 'Während der Service arbeitet, richtet sich der Balken nach der Gesamtzahl der Bytes. Kehrt der eigentliche Aufruf zurück, wird der Balken über ein Cancellation Token sofort aufgefüllt, sodass er dem Lauf folgt und mit ihm fertig wird, nicht erst danach.',
          },
          {
            title: 'Der Dateibaum vorab',
            body: 'Eine Baumansicht von allem, was geladen wurde, vollständig ausgeklappt, damit Sie vor dem Start prüfen können, was verschlüsselt wird.',
          },
        ],

        dataset: [],

        results: {
          columns: ['Modus', 'Dateien', 'Verschlüsselung (s)', 'Entschlüsselung (s)'],
          rows: ['Sequenziell', 'Parallel'],
          notes: [
            'Dieselben 150 Dateien, derselbe RC6-Schlüssel, dieselben Ausgabeordner, in jedem Modus ein Durchlauf. Parallel dauerte das Verschlüsseln 44,16 statt 68,91 Sekunden, das Entschlüsseln 40,39 statt 70,13 - in beide Richtungen mehr als ein Drittel weniger.',
            'Der Gewinn kommt daher, dass die Dateien unabhängig voneinander sind: Die parallele Schleife braucht weder Sperren noch eine Reihenfolge, und keine Datei wartet auf die vorige.',
          ],
        },

        takeaway: [
          'Der eigentliche Zweck des Projekts war, zwei der drei Verfahren selbst zu implementieren, statt sie nur aufzurufen. Es sind kurze Algorithmen, in denen fast jede Zeile zählt: in welche Richtung eine Rotation geht, wo die ursprüngliche Länge steht und dass die Arithmetik bei XXTEA überlaufen muss, statt eine Ausnahme auszulösen. Die übereinstimmenden Hashes belegen, dass all das Byte für Byte stimmt.',
          'Dazu kommt die Trennung in Client und Service. Die Kryptografie läuft im Service und nicht in dem Prozess, der das Fenster zeichnet, und dieselben drei Algorithmen stehen jedem Programm zur Verfügung, das den Service aufrufen kann.',
        ],

        reels: [],
        screens: [],
      },

      networkTrafficAnalyzer: {
        title: 'Network Traffic Analyzer',
        tagline:
          'Ein Mitschnitt, einmal gelesen, und zwölf Fragen an jedes Paket darin.',
        description:
          'Eine Seminararbeit über die Analyse von Netzwerkverkehr, mit einer Desktop-Anwendung als praktischem Teil. Die Anwendung öffnet einen .pcapng-Mitschnitt über Pyshark, geht jedes Paket Schicht für Schicht durch und zeigt in einem aufklappbaren Baum, was jedes Protokoll enthält, etwa HTTP-Header, DNS-Anfragen, TCP-Flags und FTP-Zugangsdaten. Dazu kommt ein Diagramm der Protokollverteilung.',
        metaTitle: 'Network Traffic Analyzer - Vuk Cvetković',
        metaDescription:
          'Ein Projekt aus einer Seminararbeit in Python: eine Tkinter-Anwendung, die .pcapng-Mitschnitte über Pyshark liest, zwölf Protokolle je Paket auswertet und die Protokollverteilung grafisch darstellt.',
        context: 'Seminararbeit, Fakultät für Elektronik in Niš',
        domain: 'Analyse von Paketmitschnitten',

        flow: {
          entry: 'Ein .pcapng-Mitschnitt',
          entryLabel: '',
          core: 'Pyshark, über Wiresharks tshark',
          branches: [
            { title: 'Anwendungsprotokolle', badge: 'HTTP, HTTPS, DNS, FTP, SMTP' },
            { title: 'Transport und Steuerung', badge: 'TCP, UDP, ICMP, ARP' },
            { title: 'Adressierung', badge: 'IP, Ethernet' },
          ],
          exit: 'Eine Zeile je Paket',
          exitLabel: '',
          exitNote: 'Aufklappbar und in den Diagrammen gezählt',
        },

        overview: [
          'Die Arbeit behandelt, wie Netzwerkverkehr analysiert wird und warum PCAP dafür zum Standardformat wurde. Die Anwendung setzt das praktisch um: Nach dem Öffnen eines Mitschnitts zeigt sie, was jedes Paket enthält, Protokoll für Protokoll.',
          'Darunter arbeitet Wireshark: Pyshark steuert dessen tshark, und daher kommt die Breite beim Parsen. Darauf aufbauend stellt die Anwendung jedem Paket der Datei dieselben festen Fragen und zeigt alle Antworten an einer Stelle. Genau das braucht man, wenn man etwas sucht und noch nicht weiß, in welchem Paket es steckt.',
        ],

        steps: [
          {
            title: 'Der Mitschnitt wird einmal gelesen',
            body: 'Ein Dateidialog nimmt eine .pcapng- oder .pcap-Datei entgegen, Pyshark öffnet sie, und alle Pakete landen in einer Liste im Speicher, bevor die Datei geschlossen wird. Danach wird die Datei nicht mehr gelesen, deshalb kosten die Filter kaum etwas: Sie laufen über die Liste, statt den Mitschnitt neu zu parsen.',
          },
          {
            title: 'Jedes Paket wird Schicht für Schicht durchgegangen',
            body: 'Die Protokollnamen kommen aus dem Schichtenstapel des Pakets selbst und nicht aus einer Nachschlagetabelle. So meldet jedes Paket, was es tatsächlich enthält, und die Zählung am Ende erfasst echte Schichten. Danach laufen zwölf Extraktoren nacheinander, und jeder prüft zuerst, ob sein Protokoll vorhanden ist, bevor er irgendetwas anfasst.',
          },
          {
            title: 'Jeder Extraktor fragt, bevor er liest',
            body: 'Dass einem Paket ein Feld fehlt, ist kein Fehler, sondern der Normalfall. Deshalb prüft jeder Extraktor vor dem Lesen, ob ein Attribut existiert, und lässt Fehlendes einfach weg. Darum ist der Baum ungleichmäßig: Ein HTTP-Paket zeigt ein Dutzend Felder, das nächste zwei, und beides stimmt.',
          },
          {
            title: 'Was im Klartext übertragen wird, erscheint im Klartext',
            body: 'HTTP-Basic-Zugangsdaten sind nur base64-kodiert, nicht verschlüsselt, also dekodiert der Extraktor sie. FTP schickt Benutzername und Passwort als Klartext, also erscheinen auch sie. Genau diesen ehrlichen Nachweis wollte die Arbeit führen: keine Behauptung, dass diese Protokolle unsicher sind, sondern die dekodierte Zeichenkette, die im Baum vor Ihnen steht.',
          },
          {
            title: 'Die Ergebnisse landen in einem Baum und in Diagrammen',
            body: 'Jedes Paket wird zu einer Zeile mit Zeitstempel, Quell- und Ziel-IP, Länge und Protokollliste, die sich in einen Knoten je Protokoll und ein Blatt je Feld aufklappen lässt. Derselbe Durchgang liefert die Anzahl je Protokoll, die Matplotlib als Kreis- und Balkendiagramm direkt ins Fenster zeichnet.',
          },
        ],

        features: [
          {
            title: 'Zwölf Protokolle, je Paket',
            body: 'HTTP, HTTPS, DNS, FTP, SMTP, ARP, ICMP, IP, Ethernet, TCP, UDP und FPP, jedes mit eigenem Extraktor und eigenen Feldern.',
          },
          {
            title: 'Filter nach fünf Kriterien',
            body: 'Ein Datums- und Zeitbereich, eine Quell-IP, eine Ziel-IP und eine durch Kommas getrennte Protokollliste. Bleibt die Uhrzeit leer, gilt der ganze Tag, von 00:00:00 bis 23:59:59.',
          },
          {
            title: 'Ein Baum, keine Textwand',
            body: 'Paket, dann Protokoll, dann Feld, und jede Ebene erscheint erst, wenn Sie sie aufklappen. So bleibt auch ein Mitschnitt mit Tausenden Paketen übersichtlich.',
          },
          {
            title: 'Protokollverteilung auf einen Blick',
            body: 'Ein Kreisdiagramm für die Anteile und ein Balkendiagramm für die Anzahl, bei jedem Filtern neu gezeichnet, sodass sichtbar wird, was ein Filter tatsächlich entfernt hat.',
          },
          {
            title: 'Zugangsdaten im Klartext, als solche gezeigt',
            body: 'Dekodierte HTTP-Basic-Zugangsdaten sowie FTP-Benutzernamen und -Passwörter: das kürzeste Argument dagegen, diese Protokolle unverschlüsselt zu verwenden.',
          },
          {
            title: 'Beide PCAP-Generationen',
            body: 'Der Dialog akzeptiert .pcapng und .pcap. Das neuere Format enthält mehr Metadaten und kann mehrere Schnittstellen abbilden, gelesen wird es vom selben Code.',
          },
        ],

        dataset: [],

        results: {
          columns: [],
          rows: [],
          notes: [],
        },

        takeaway: [
          'Dass die Anwendung mit jedem Mitschnitt funktioniert, liegt an der Disziplin, die das Format erzwingt. Ein Paket garantiert nicht, welche Felder es enthält, also ist jeder Zugriff abgesichert, und ein fehlendes Feld ist ein normales Ergebnis und kein Fehler. Weil die zwölf Extraktoren einzeln ausgeschrieben sind, bleibt das überall sichtbar, und deshalb laufen ein Mitschnitt mit zwei Paketen und einer mit zweitausend ohne einen einzigen Sonderfall durch denselben Code.',
          'Weil der Mitschnitt nur einmal gelesen wird, reagiert alles Weitere sofort. Jeder Filter, jede Neuzählung und jedes neu gezeichnete Diagramm arbeitet mit der Liste, die schon im Speicher liegt. Ändert man ein Datum oder eine IP-Adresse, erscheint gleich eine neue Ansicht desselben Mitschnitts, ohne dass die Datei erneut gelesen wird.',
        ],

        reels: [],
        screens: [],
      },

      easyBreathe: {
        title: 'Easy Breathe',
        tagline:
          'Serbiens öffentliche Pollenmessungen, gefiltert auf das, was eine einzelne Person wissen muss.',
        description:
          'Eine mobile App auf Basis offener Verwaltungsdaten. Serbiens Umweltagentur veröffentlicht Pollenmessungen von Stationen im ganzen Land. Die App spiegelt sie nach Zeitplan in eine eigene Datenbank und filtert sie auf die Allergene, die eine Person ausgewählt hat, in einem Radius, den sie selbst festlegt. Die Ergebnisse erscheinen auf einer Karte, nach Konzentrationsstufen geordnet, und als Push-Nachricht, wenn eine Stufe steigt.',
        metaTitle: 'Easy Breathe - Vuk Cvetković',
        metaDescription:
          'Eine React-Native- und Expo-App auf einer NestJS-API: Serbiens offene Pollendaten, nach Zeitplan gespiegelt und nach Ort, Radius und ausgewählten Allergenen gefiltert.',
        context: 'Seminararbeit über E-Government-Systeme, Fakultät für Elektronik in Niš',
        domain: 'Offene Verwaltungsdaten, Pollen und Allergene',

        flow: {
          entry: 'Fünf offene Endpunkte',
          entryLabel: '',
          core: 'Einlesen nach Zeitplan',
          branches: [
            { title: 'Monatlich', badge: 'Allergene, Typen, Orte' },
            { title: 'Stündlich, 9 bis 12 Uhr', badge: 'Pollen, Konzentrationen' },
          ],
          exit: 'Eine Datenbank ohne Duplikate',
          exitLabel: '',
          exitNote: 'Eingegrenzt auf Radius, Tag und Ihre Allergene',
        },

        overview: [
          'Die öffentlichen Daten sind vorhanden, und sie sind gut: Serbiens Umweltagentur veröffentlicht täglich Pollenmessungen von Messstationen im ganzen Land, als offene API ohne Schlüssel und ohne Limit. Was die API nicht kann: einer Person mit Ambrosia-Allergie sagen, ob heute dort, wo sie gerade ist, ein schlechter Tag ist. Genau diese Lücke schließt die App.',
          'Die Arbeit teilt sich deshalb in zwei Teile. Die eigene API spiegelt die offenen Daten nach Zeitplan in ihre Datenbank, denn ein Smartphone soll nicht Hunderttausende landesweite Messungen durchgehen, um eine lokale Frage zu beantworten. Die App stellt dieser Kopie dann eine einzige Frage: Welche meiner Allergene sind gerade in meiner Nähe in der Luft? Die Antwort kommt auf einer Karte, in vier Stufen und als Nachricht.',
        ],

        steps: [
          {
            title: 'Die offenen Daten werden in zwei Takten gespiegelt',
            body: 'Die fünf Endpunkte ändern sich unterschiedlich schnell, also werden sie auch unterschiedlich oft abgerufen. Allergene, Allergentypen und Orte werden am Ersten jedes Monats um neun Uhr eingelesen. Pollen und Konzentrationen, die sich laufend ändern, werden zwischen neun und zwölf Uhr stündlich geholt, denn in dieser Zeit erscheinen die Messungen des Tages.',
          },
          {
            title: 'Das Einlesen lässt sich gefahrlos wiederholen',
            body: 'Jeder Einlesejob prüft zuerst, welche IDs schon in der Datenbank liegen, und fügt nur die fehlenden ein. Ein stündlicher Lauf, der nichts Neues findet, schreibt also nichts, derselbe Lauf lässt sich ohne doppelte Messungen wiederholen, und das abgefragte Zeitfenster reicht eine Woche zurück. So kommt auch eine Messung an, die erst einige Tage nach der Erhebung veröffentlicht wurde.',
          },
          {
            title: 'Aus Ort und Radius wird eine Auswahl von Stationen',
            body: 'Die Koordinaten der Person und der gewählte Radius in Kilometern gehen in eine Geo-Abfrage in MongoDB. Der Radius wird dafür durch den Erdradius geteilt, weil die Abfrage ihn im Bogenmaß erwartet. Zurück kommt jede Messstation, die nah genug liegt, um für diese Person relevant zu sein.',
          },
          {
            title: 'Aus Stationen und Datum werden die relevanten Messungen',
            body: 'Mit diesen Stations-IDs und dem heutigen Datum werden die Pollendatensätze des Tages ausgewählt, und jeder davon enthält die IDs der zugehörigen Konzentrationen. Diese Konzentrationen werden geladen und auf die Allergene reduziert, die die Person tatsächlich ausgewählt hat. Die Antwort enthält also nur Messungen, die in der Nähe liegen und relevant sind.',
          },
          {
            title: 'Jede Messung bekommt eine Stufe und einen Ort',
            body: 'Ein Messwert allein sagt nichts, deshalb wird jede Konzentration mit den veröffentlichten Grenzwerten ihres Allergens verglichen und als Low, Normal, High oder Very high eingestuft. Anschließend wird die Messung zusammen mit dem Allergen und der Station aufbereitet, von der sie stammt, und genau das zeigen der Kartenmarker und die Detailansicht.',
          },
        ],

        features: [
          {
            title: 'Eigene Allergene wählen',
            body: 'Rund dreißig sind veröffentlicht, und im Profil lassen sich beliebig viele davon auswählen. Alles Weitere - Karte, Stufen, Nachrichten - richtet sich nach dieser Liste.',
          },
          {
            title: 'Ihr Radius, Ihr Intervall',
            body: 'Der Suchradius in Kilometern und das Prüfintervall in Stunden, beides im Profil eingestellt. Ein kürzeres Intervall bringt aktuellere Hinweise, ein längeres schont den Akku.',
          },
          {
            title: 'Eine Karte, die sich auf einen Blick lesen lässt',
            body: 'Marker auf den Messstationen in der Nähe, nach Stufe eingefärbt. Ein Tipp auf einen Marker zeigt, welche Ihrer Allergene dort gemessen wurden und wie hoch die Werte waren.',
          },
          {
            title: 'Vier Stufen, mit Anzahl',
            body: 'Low, Normal, High und Very high, jeweils mit der Zahl der Allergene in der Nähe, die auf dieser Stufe liegen. Ein Tipp auf eine Stufe öffnet die Liste, ein Tipp auf einen Eintrag zeigt Station, Beschreibung und Messwert.',
          },
          {
            title: 'Eine Nachricht, wenn die Belastung steigt',
            body: 'Eine Push-Nachricht und ein Hinweis in der App, sobald etwas aus der gewählten Liste in der Nähe eine hohe Konzentration erreicht, sodass die App auch dann nützt, wenn sie geschlossen ist.',
          },
          {
            title: 'Konten, schlicht gehalten',
            body: 'Registrierung und Anmeldung per E-Mail. Allergene, Radius und Intervall liegen im Profil, sodass die Auswahl am Konto hängt und nicht am Smartphone.',
          },
        ],

        dataset: [],

        results: {
          columns: [],
          rows: [],
          notes: [],
        },

        takeaway: [
          'Was hängen geblieben ist: Offene Daten sind noch keine nutzbaren Daten. Die API liefert fünf Endpunkte, die sich gegenseitig über IDs referenzieren, Daten für das ganze Land und keine Möglichkeit, geografisch abzufragen. Der ganze Nutzen entsteht also erst beim Spiegeln und Verknüpfen. Die eigentliche Arbeit lag in den Entscheidungen, was kopiert wird, wie oft und wie ein doppelter Durchlauf harmlos bleibt.',
          'Außerdem muss die Antwort kommen, ohne dass jemand danach fragt. Wer eine Allergie hat, öffnet keine App, um nachzusehen. Er will benachrichtigt werden, in einem Radius und Intervall, die er einmal einstellt. Erst Push-Nachrichten auf einem Backend, das nach Zeitplan arbeitet, bringen die öffentlichen Daten an dem Tag zu einer Person, an dem es darauf ankommt.',
        ],

        reels: [],
        screens: [],
      },
    },
  },

  games: {
    label: 'Spiele',
    all: 'Alle Spiele',

    /** "Erstellt" rather than "Gebaut": it is what German says of a piece of
     *  software that was written, not of a thing that was assembled. See the
     *  note in en.ts. */
    built: 'Erstellt:',

    sound: 'Ton',

    /** Both are the loanwords German already uses for this. See the note in
     *  en.ts. */
    status: {
      live: 'Live',
      beta: 'Beta',
    },

    index: {
      metaTitle: 'Spiele - Vuk Cvetković',
      metaDescription:
        'Browserspiele von Vuk Cvetković: 2048, Minesweeper, Paare finden in zwölf Leveln, Schiffe versenken gegen vier Gegner, ein Spiel, in dem Welten zu größeren verschmelzen, ein Zauberwürfel in 3D von 2×2 bis 5×5 und Vier in einer Reihe gegen einen Großmeister. Jedes hat eine eigene Seite.',
      heading: 'Spiele',
      intro:
        'Spiele, die mehr als eine Runde wert sind. Jedes hat eine eigene Seite, und darunter steht für alle, die es interessiert, wie es gebaut ist.',
    },

    items: {
      twentyFortyEight: {
        name: '2048',

        /** One line, for the card on the index. */
        tagline:
          'Schieben Sie das Spielfeld, und jede Kachel rutscht so weit wie möglich. Aus zwei gleichen Zahlen wird eine doppelt so große, bis hinauf zu 2048.',

        metaDescription:
          "Das Kachelspiel: das Spielfeld schieben, gleiche Zahlen verschmelzen und eine einzelne Kachel mit 2048 erreichen.",
        lead: "Schieben Sie das Spielfeld in eine beliebige Richtung, und jede Kachel rutscht so weit wie möglich. Zwei gleiche Zahlen verschmelzen zu einer doppelt so großen, und das Ziel ist eine einzelne Kachel mit 2048.",

        score: "Punkte",
        best: "Bestwert",
        highest: "Größte Kachel",
        newGame: "Neues Spiel",
        undo: "Rückgängig",
        hint: "Pfeiltasten oder WASD, am Smartphone wischen.",

        won: {
          title: "2048",
          body: "Die Kachel liegt auf dem Spielfeld. Hier muss aber nicht Schluss sein - das Spiel läuft, solange sich etwas bewegen lässt.",
          keepGoing: "Weiterspielen",
        },

        over: {
          title: "Kein Zug mehr",
          body: "Das Spielfeld ist voll, und keine zwei benachbarten Kacheln passen zusammen. Einen Zug können Sie noch zurücknehmen, falls es am letzten lag.",
          restart: "Nochmal spielen",
        },

        how: {
          label: "So wird gespielt",
          items: [
            {
              title: "Das ganze Spielfeld schieben",
              description:
                "Pfeiltasten oder WASD auf der Tastatur, am Smartphone eine Wischbewegung in eine beliebige Richtung. Jede Kachel rutscht in einem Zug so weit wie möglich, nicht nur ein Feld.",
            },
            {
              title: "Gleiche Zahlen verschmelzen",
              description:
                "Zwei Kacheln mit derselben Zahl werden zu einer mit doppeltem Wert. Eine gerade entstandene Kachel verschmilzt im selben Zug nicht noch einmal, eine Reihe aus vier 2en ergibt also zwei 4en und keine 8.",
            },
            {
              title: "Nach jedem Zug eine neue Kachel",
              description:
                "Sie erscheint auf einem freien Feld und ist in neun von zehn Fällen eine 2. Ein Schieben, das nichts verändert, zählt nicht als Zug: Es kommt keine neue Kachel dazu, und der Versuch kostet nichts.",
            },
            {
              title: "Eine Ecke wählen und dort bleiben",
              description:
                "Halten Sie die größte Kachel in einer Ecke und schieben Sie nie von ihr weg. Der größte Teil des Spiels besteht darin, den Zug nicht zu machen, der sie dort herausholt.",
            },
          ],
        },

        close: {
          label: "Wie es gebaut ist",
          paragraphs: [
            "Kein Canvas und keine Spielbibliothek. Eine Kachel ist ein Element mit zwei benutzerdefinierten Eigenschaften, ihre Position ist ein translate relativ zu ihrer eigenen Größe, und das Gleiten übernimmt der Browser beim Compositing. Daher läuft es so flüssig: Ein Zug ändert eine Transformation und sonst nichts, und nichts davon geht durch das Layout.",
            "Außerdem behält jede Kachel ihr Element, solange es sie gibt. Das Spielfeld wird nie aus dem Zustand neu gerendert: Ein Zug ändert nur die Zahlen auf Knoten, die schon da sind. Deshalb sieht man eine Kachel ihren Weg zurücklegen, statt dass sie verschwindet und anderswo wieder auftaucht.",
            "Die Zahlen sind Text, also so scharf wie der Rest der Seite, und sie wachsen mit der Schriftgröße, die der Leser eingestellt hat. Die Farben sind Tokens im selben Stylesheet wie alles andere, deshalb folgt das Spielfeld dem Design-Schalter in der Kopfzeile.",
            "Alle drei Eingabewege laufen durch eine einzige Funktion, damit Tastendruck, Wischen und Ziehen mit der Maus nicht mit der Zeit leicht Verschiedenes bedeuten. Die Pfeiltasten gehören dem Spielfeld nur, solange es sichtbar ist, und ein Zug, der kommt, bevor der vorige fertig ist, wird vorgemerkt statt verworfen. Deshalb verliert man auch beim schnellen Spielen nie einen Zug.",
          ],
        },
      },

      minesweeper: {
        name: 'Minesweeper',

        tagline:
          'Öffnen Sie jedes Feld, das keine Mine ist. Jede Zahl gibt an, wie viele Minen an ihr Feld grenzen, und alles andere ergibt sich daraus.',

        metaDescription:
          'Minesweeper im Browser, in den Stufen Anfänger, Fortgeschritten und Experte, und der erste Klick ist immer sicher.',
        lead: 'Öffnen Sie jedes Feld, das keine Mine ist. Eine Zahl sagt, wie viele der acht Felder um sie herum vermint sind, und alles Weitere folgt daraus. Drei Spielfelder in den Größen des Originals, und der erste Klick ist immer sicher.',

        boards: 'Spielfeld',
        levels: {
          beginner: 'Anfänger',
          intermediate: 'Fortgeschritten',
          expert: 'Experte',
        },

        mines: 'Minen',
        time: 'Zeit',
        best: 'Bestzeit',
        newGame: 'Neues Spiel',
        flagMode: 'Fahnen',
        hint: 'Drücken öffnet ein Feld, Rechtsklick oder F setzt eine Fahne, am Smartphone geht das mit langem Drücken. Hat eine Zahl alle ihre Fahnen, öffnet ein Druck auf sie oder die mittlere Maustaste den Rest ihrer Umgebung.',

        gridLabel: 'Minenfeld',
        cells: {
          hidden: 'Verdeckt',
          flagged: 'Fahne',
          mine: 'Mine',
          empty: 'Leer',
          wrong: 'Falsche Fahne',
        },

        won: {
          title: 'Geräumt',
          body: 'Jedes Feld, das keine Mine war, ist offen.',
          record: 'Eine neue Bestzeit auf diesem Spielfeld.',
          again: 'Nochmal spielen',
        },

        lost: {
          title: 'Mine',
          body: 'Das Minenfeld wird aufgedeckt, wie es war. Falsch gesetzte Fahnen sind markiert, und meistens lag genau dort der Denkfehler.',
          again: 'Nochmal versuchen',
        },

        how: {
          label: 'So wird gespielt',
          items: [
            {
              title: 'Der erste Klick ist sicher',
              description:
                'Die Minen werden erst danach gelegt, und zwar so, dass die gedrückte Stelle frei bleibt. Der erste Zug kann also nicht verlieren und öffnet immer eine freie Fläche. Fangen Sie irgendwo an.',
            },
            {
              title: 'Eine Zahl zählt ihre Nachbarn',
              description:
                'Sie gibt an, wie viele der acht angrenzenden Felder eine Mine enthalten. Ein Feld ohne Minen ringsum öffnet mit einem Druck die ganze Fläche um sich herum.',
            },
            {
              title: 'Erkannte Minen markieren',
              description:
                'Rechtsklick am Computer, F auf der Tastatur, langes Drücken am Smartphone. Langes Drücken setzt immer nur eine Fahne, ein langsamer Finger kann also nicht gleich wieder entfernen, was er gerade gesetzt hat. Entfernt wird im Fahnenmodus, und den wollen Sie ohnehin, wenn mehrere Fahnen auf einmal anstehen. Der Zähler zeigt Minen minus Fahnen.',
            },
            {
              title: 'Auf eine erfüllte Zahl drücken',
              description:
                'Sobald um eine Zahl so viele Fahnen liegen, wie sie angibt, öffnet ein Druck auf sie den Rest ihrer Umgebung auf einmal, und die mittlere Maustaste macht dasselbe. Wenn Sie die Taste gedrückt halten, erscheinen die Felder, die aufgehen würden, schon eingedrückt, und Sie sehen alle acht, bevor Sie sich festlegen. Darin liegt das Tempo dieses Spiels, und die meisten entdecken es nie.',
            },
          ],
        },

        close: {
          label: 'Wie es gebaut ist',
          paragraphs: [
            'Kein Canvas und keine Spielbibliothek, und anders als bei 2048 gleitet auch nichts. Es gibt keine Schleife und nichts, was gerade unterwegs ist: Ein Feld ist ein Button, der seinen Zustand wechselt oder eben nicht, und in der Expertengröße besteht das Spielfeld aus vierhundertachtzig davon. Zur Laufzeit kostet es eine Klasse auf einem Element.',
            'Die Minen werden erst beim ersten Druck gelegt, nicht schon zu Beginn, und zwar außerhalb des gedrückten Feldes und seiner acht Nachbarn. Wer die Minen vorab verteilt, muss entweder den ersten Zug verlieren lassen, was ein Münzwurf ist und kein Spiel, oder so lange neu verteilen, bis das nicht mehr passiert, und das verzerrt unbemerkt die Wahrscheinlichkeiten auf dem restlichen Feld. Werden die Minen spät gelegt, bleibt das Feld fair, und der erste Zug öffnet immer eine ganze Fläche.',
            'Eine Fläche wird über eine Warteschlange geöffnet, nicht rekursiv, denn eine Rekursion mit vierhundert Ebenen darf ein Smartphone zu Recht verweigern. Die Warteschlange liefert der Animation das Timing gleich mit: Der Ring, auf dem ein Feld gefunden wurde, ist sein Abstand zum gedrückten Feld, also wartet jedes Feld entsprechend viele Schritte, bevor es aufgeht. So breitet sich das Öffnen nach außen aus, statt dass das ganze Spielfeld auf einmal umspringt, und das kostet eine benutzerdefinierte Eigenschaft und eine Verzögerung.',
            'Das Spielfeld ist ein echtes Grid: Zeilen, Zellen, eine Zeilen- und Spaltenzahl und immer genau ein Feld in der Tabulatorreihenfolge, sodass man es mit den Pfeiltasten durchläuft statt mit der Tabulatortaste. 2048 muss vor dem Screenreader verborgen und über eine Live-Region beschrieben werden, weil sechzehn Kacheln, die sich bei jedem Tastendruck neu schreiben, nicht lesbar sind. Ein Minenfeld ist eine Tabelle, die stillhält und wartet, und genau dafür ist ein Grid da.',
          ],
        },
      },

      memory: {
        name: 'Paare finden',

        tagline:
          'Decken Sie zwei Karten auf und merken Sie sich, was darunter war. Zwölf Level, von vier bis sechzig Karten, und mit jedem geschafften Level ein größeres Spielfeld.',

        metaDescription:
          'Paare finden im Browser: zwölf Level von vier bis sechzig Karten, bis zu drei Sterne pro Spielfeld und ein freies Spiel, in dem jedes Spielfeld von Anfang an offen ist.',
        lead: 'Decken Sie immer zwei Karten auf und finden Sie jedes Paar. Zwölf Level, jedes Spielfeld größer als das vorige, von vier bis zu sechzig Karten, das größte mit dreißig Bildern. Schaffen Sie ein Level, um das nächste freizuschalten, oder springen Sie im freien Spiel direkt zu jeder Größe.',

        modes: 'Modus',
        modeNames: {
          campaign: 'Level',
          free: 'Freies Spiel',
        },

        boards: 'Level wählen',
        level: 'Level',

        locked: 'Gesperrt',
        open: 'Noch nicht geschafft',
        stars: ['Ein Stern', 'Zwei Sterne', 'Drei Sterne'],

        moves: 'Züge',
        time: 'Zeit',
        best: 'Wenigste Züge',
        goal: 'Sterne',
        newGame: 'Neues Spiel',
        hint: 'Drücken Sie auf eine Karte, um sie umzudrehen, dann auf eine zweite. Ein Paar bleibt offen liegen, alles andere dreht sich zurück. Mit den Pfeiltasten bewegen Sie sich über den Tisch, Enter dreht eine Karte um.',

        gridLabel: 'Karten',
        cells: {
          hidden: 'Verdeckt',
          matched: '{name}, Paar gefunden',
        },

        messages: {
          pair: '{name}. Ein Paar.',
          miss: '{name}. Kein Paar.',
        },

        pictures: {
          apple: 'Apfel',
          cherries: 'Kirschen',
          lemon: 'Zitrone',
          strawberry: 'Erdbeere',
          watermelon: 'Wassermelone',
          pear: 'Birne',
          grapes: 'Trauben',
          orange: 'Orange',
          banana: 'Banane',
          pineapple: 'Ananas',
          sun: 'Sonne',
          moon: 'Mond',
          cloud: 'Gewitterwolke',
          rainbow: 'Regenbogen',
          snowflake: 'Schneeflocke',
          leaf: 'Ahornblatt',
          tulip: 'Tulpe',
          mushroom: 'Pilz',
          cactus: 'Kaktus',
          tree: 'Tanne',
          rocket: 'Rakete',
          balloon: 'Heißluftballon',
          anchor: 'Anker',
          key: 'Schlüssel',
          crown: 'Krone',
          heart: 'Herz',
          star: 'Stern',
          gem: 'Edelstein',
          bell: 'Glocke',
          umbrella: 'Regenschirm',
        },

        won: {
          title: 'Alle Paare gefunden',
          record: 'So wenige Züge wie noch nie auf diesem Level.',
          final: 'Das war das letzte Level. Was jetzt noch bleibt: drei Sterne auf allen zwölf.',
          next: 'Nächstes Level',
          bigger: 'Nächstes Spielfeld',
          again: 'Nochmal spielen',
        },

        how: {
          label: 'So wird gespielt',
          items: [
            {
              title: 'Zwei Karten pro Zug',
              description:
                'Drücken Sie auf eine Karte, um sie umzudrehen, dann auf eine zweite. Zeigen beide dasselbe Bild, bleiben sie offen liegen. Wenn nicht, bleiben sie lange genug offen, dass Sie sich die Karten merken können, und drehen sich dann zurück. Wenn Sie vorher auf die nächste Karte drücken, drehen sie sich sofort zurück.',
            },
            {
              title: 'Jeder Zug zählt',
              description:
                'Zwei Karten sind ein Zug, Paar oder nicht. Drei Sterne gibt es für ein Spielfeld, das etwa so schnell abgeräumt ist, wie ein perfektes Gedächtnis es schaffen würde, zwei für höchstens anderthalbmal so viele Züge und einen dafür, dass Sie es schaffen. Die Sterne, um die Sie spielen, erlöschen, sobald Sie eine Marke überschreiten.',
            },
            {
              title: 'Zwölf Level, jedes größer',
              description:
                'Von zwei mal zwei bis zehn mal sechs. Ein geschafftes Level schaltet das nächste frei, und für jedes wird Ihre niedrigste Zugzahl gespeichert. Die ersten fünf verwenden jeweils nur einen Teil des Stapels, Obst, Natur oder Gegenstände, und ab dem sechsten sind alle dreißig Bilder im Spiel.',
            },
            {
              title: 'Oder direkt weiterspringen',
              description:
                'Im freien Spiel sind alle Spielfelder auf einmal offen, ohne Sterne und ohne Sperren. Derselbe Stapel und dieselben Regeln, für die Momente, in denen Sie gleich den großen Tisch wollen.',
            },
          ],
        },

        close: {
          label: 'Wie es gebaut ist',
          paragraphs: [
            'Kein Canvas und keine Spielbibliothek, wie bei den anderen auch. Eine Karte ist ein Button mit zwei Seiten, und das Umdrehen ist eine Transition auf einer einzigen Eigenschaft: Die Ebene mit beiden Seiten dreht sich um 180 Grad um ihre senkrechte Achse, jede Seite verbirgt ihre eigene Rückseite, und der Browser zeigt die, die Ihnen zugewandt ist. Die Drehung schießt ein paar Grad über das Ziel hinaus und pendelt sich dann ein. Dadurch wirkt die Karte, als hätte sie Gewicht, und nicht wie ein Quadrat, das sich dreht. Jede Karte bringt ihre eigene Perspektive mit, passend zu ihrer Größe, sodass sich eine Karte auf dem kleinsten Spielfeld und eine auf dem größten mit derselben räumlichen Tiefe drehen.',
            'Die dreißig Bilder werden gezeichnet, nicht heruntergeladen: ein Sprite-Sheet in der Seite, ein Symbol pro Bild, und jede Kartenseite verweist auf eines davon. Jedes Bild besteht aus flachen Farben in drei Tönen, der Farbe selbst, einem Glanzlicht zur Lichtseite hin und einem Schatten auf der abgewandten Seite, auf einem eigenen Hintergrund. Die Bilder behalten ihre Farben in beiden Designs, nur die Hintergründe folgen der Seite, sodass ein im hellen Design gemerkter Apfel im dunklen derselbe Apfel ist. Die Klänge entstehen ebenfalls im Browser, aus ein paar Oszillatoren und gefiltertem Rauschen, es gibt also auch keine Audiodatei auf der Seite.',
            'Eine Karte weiß erst, was sie ist, wenn sie umgedreht wird. In der Seite enthält der Tisch mit den verdeckten Karten keine einzige Lösung: Die Vorderseite jeder Karte verweist auf nichts, und das Bild wird erst eingesetzt, wenn sie sich umdreht. Der Stapel wird einmal pro Spielfeld gemischt und liegt nur im Spiel selbst, wo die Seite ihn nicht auslesen kann.',
            'Die Sterngrenzen sind gemessen, nicht ausgedacht. Ein Spieler mit perfektem Gedächtnis, der nie eine schon gesehene Karte umdreht, außer sie vervollständigt ein Paar, hat auf jedem Spielfeld zweihunderttausend Partien gespielt. Drei Sterne gibt es für die Zugzahl, die er in neun von zehn Partien geschafft hat. Sein Schnitt lag bei 1,61 Zügen pro Paar. Das ist der bekannte Wert für dieses Spiel, und daran wurde die Simulation überprüft.',
            'Das Spielfeld ist so bemessen, dass es auf den Bildschirm passt, denn ein Spielfeld, das man scrollen muss, kann man nicht überblicken. Auf einem hochkant gehaltenen Smartphone dreht es sich um 90 Grad, aus zehn Karten nebeneinander werden sechs, und keine einzige Karte wandert dafür: Das Grid füllt sich spaltenweise statt zeilenweise, die Pfeiltasten tauschen passend ihre Achsen, und ein Screenreader liest weiter dieselbe Tabelle.',
          ],
        },
      },

      accretion: {
        name: 'Akkretion',

        tagline:
          'Lassen Sie einen Himmelskörper auf einen anderen fallen. Zwei gleiche verschmelzen zum nächstgrößeren, vom Mond bis hinauf zur Sonne.',

        metaDescription:
          'Ein Merge-Spiel im Browser: Himmelskörper fallen lassen, und zwei gleiche werden zum nächstgrößeren, vom Mond bis zur Sonne.',
        lead: 'Lassen Sie einen Himmelskörper fallen. Zwei gleiche verschmelzen zum nächstgrößeren, vom Mond über die Planeten bis zur Sonne, und der Raum füllt sich, ob Sie bereit sind oder nicht.',

        score: 'Punkte',
        best: 'Bestwert',
        next: 'Als Nächstes',
        newGame: 'Neues Spiel',
        hint: 'Zum Zielen bewegen, zum Fallenlassen drücken. Mit den Pfeiltasten zielen, mit der Leertaste fallen lassen.',
        sequence: 'Die Reihe, vom kleinsten zum größten',

        planets: [
          'Mond',
          'Merkur',
          'Mars',
          'Venus',
          'Erde',
          'Neptun',
          'Uranus',
          'Saturn',
          'Jupiter',
          'Sonne',
        ],

        over: {
          title: 'Kein Platz mehr',
          body: 'Etwas liegt zu lange über der Linie. Hier gibt es keine Decke, nur eine Linie, und ein Körper, der darüber liegen bleibt, kann nirgendwo mehr hin.',
          restart: 'Nochmal spielen',
        },

        how: {
          label: 'So wird gespielt',
          items: [
            {
              title: 'Zielen, dann loslassen',
              description:
                'Oben entlang bewegen, um einen Körper auszurichten, und drücken, um ihn fallen zu lassen. Es kommen nur die fünf kleinsten, alles, was größer ist als die Erde, muss also erst gebaut werden.',
            },
            {
              title: 'Zwei gleiche berühren sich und verschmelzen',
              description:
                'Man muss sie weder zusammendrücken noch festhalten: Sobald zwei gleiche Körper aneinander zur Ruhe kommen, werden sie zum nächstgrößeren, und landet das Ergebnis neben einem gleichen Körper, löst es eine Kette aus.',
            },
            {
              title: 'In die Breite bauen, nicht in die Höhe',
              description:
                'Ein Körper, der auf einen hohen Haufen fällt, rollt und landet nicht dort, wohin gezielt wurde. Die großen unten zu halten ist der größte Teil des Spiels, denn sie können nirgendwo mehr hin.',
            },
            {
              title: 'Die Linie ist eine Frist, keine Wand',
              description:
                'Nichts hindert einen Körper daran, über die Linie zu geraten. Vorbei ist es erst, wenn einer dort oben gelandet ist und eine halbe Sekunde später noch da liegt. Ein kurzes Hochspringen übersteht man, ein liegen gebliebener Jupiter nicht.',
            },
          ],
        },

        close: {
          label: 'Wie es gebaut ist',
          paragraphs: [
            'Kein Canvas, keine Physikbibliothek und überhaupt keine Abhängigkeit. Ein Körper ist ein div mit border-radius, seine Farbe ein Verlauf im selben Stylesheet wie der Rest der Seite, und jeder Frame schreibt eine Transformation auf jeden einzelnen. Deshalb skalieren die Planeten mit der Seite, bleiben bei jedem Zoom scharf und müssen nicht extra geladen werden. Eine allgemeine Physik-Engine allein wäre fünfmal so groß wie dieses ganze Spiel.',
            'Der Solver macht viele kleine Schritte statt weniger großer, acht pro Frame. In jedem Schritt wird jeder Kontakt als steife, stark gedämpfte Feder gelöst, die Körper bewegen sich, und dann wird jeder Kontakt noch einmal gelöst, diesmal starr, was die Geschwindigkeit wieder wegnimmt, die ihnen das Wegdrücken gegeben hat. So wird eine Überlappung korrigiert, ohne dass daraus ein Abprall wird, und ein ruhender Haufen liegt vollkommen still. Ein Kontakt wird schon erkannt, solange noch ein Spalt da ist, deshalb hält ein fallender Planet genau an der Oberfläche an, auf der er landet, statt einzusinken und wieder herausgedrückt zu werden.',
            'Der Rest sorgt dafür, dass die Planeten schwer wirken und nicht federnd. Reibung wirkt zwischen den beiden Oberflächen, Drehung eingeschlossen, sodass ein rutschender Körper zu rollen beginnt. Eine harte Landung schluckt die Drehung, mit der ein Körper ankommt, sodass ein Planet, der einen anderen an der Schulter streift, neben ihm liegen bleibt, statt quer durch das Spielfeld zu rollen. Ein Stoß wird dort aufgezehrt, wo er passiert, und nie in den nächsten Schritt mitgenommen. Deshalb prallt ein großer Körper nicht von einem kleinen ab. Und ein Planet, der oben auf einem anderen balanciert, wird sofort heruntergeschubst: Das Gleichgewicht mag physikalisch stimmen, aber ein Planet, der wie ein Schneemann auf einem anderen steht, sieht aus, als hinge er fest.',
            'Die Simulation läuft in ihrem eigenen Raum von 1200 mal 1650 Einheiten und weiß nie, wie groß sie angezeigt wird. Eine einzige Transformation auf einem Element skaliert das ganze Spielfeld auf die Breite, die ihm die Seite gibt, eine Größenänderung ändert also nur diese eine Zahl - keinen Radius, keine Position, keinen Schritt. Jeder Frame zeichnet jeden Körper interpoliert zwischen den letzten beiden Schritten, sodass ein 120-Hz-Bildschirm bei jeder Bildwiederholung eine neue Position bekommt. Der Himmel dahinter wird einmal beim Build der Website gezeichnet: dreihundert Sterne als Punkte auf wenigen Pfaden, Nebel aus fraktalem Rauschen und vier Ebenen, die beim Zielen unterschiedlich schnell mitgleiten.',
          ],
        },
      },

      battleship: {
        name: 'Schiffe versenken',

        tagline:
          'Verstecken Sie fünf Schiffe und finden Sie die des Gegners zuerst. Vier Gegner, von einem, der wahllos schießt, bis zu einem, der jede Aufstellung zählt, die für Ihre Flotte noch möglich ist.',

        metaDescription:
          'Schiffe versenken im Browser, gegen vier Gegner: die klassische Flotte auf einem Spielfeld mit zehn mal zehn Feldern und ein Gegner, der jede Aufstellung zählt, die die bisherigen Schüsse noch zulassen.',
        lead: 'Verstecken Sie fünf Schiffe und finden Sie die gegnerischen, bevor der Gegner Ihre findet. Geschossen wird abwechselnd, ein Schuss pro Zug, und die Schwierigkeit hängt allein vom gewählten Gegner ab: Der schwächste schießt irgendwohin, wo er noch nicht war, der stärkste zählt jede Aufstellung, die für Ihre Flotte noch möglich ist, und schießt auf das Feld, das in den meisten davon vorkommt.',

        /** Ränge statt Adjektive: "leicht" und "schwer" sagen, wie es für dich
         *  ausgeht, ein Rang sagt, wer gegenüber sitzt, und das ist es, was
         *  gewählt wird. */
        opponents: 'Gegner wählen',
        levels: {
          sailor: {
            name: 'Matrose',
            note: 'Schießt zufällig. Braucht etwa 95 Schüsse für die ganze Flotte, gegen ihn zu verlieren ist also richtig schwer.',
          },
          gunner: {
            name: 'Kanonier',
            note: 'Bleibt an einem Treffer dran. Etwa 55 Schüsse, und er bestraft einen langsamen Start.',
          },
          captain: {
            name: 'Kapitän',
            note: 'Sucht das Spielfeld systematisch ab. Etwa 50 Schüsse, ein fairer Kampf.',
          },
          admiral: {
            name: 'Admiral',
            note: 'Etwa 45 Schüsse, nah am besten Wert, der je erreicht wurde. Rechnen Sie mit einer Niederlage.',
          },
        },

        shots: 'Schüsse',
        /** ⚠️ Nicht "Bestwert": eine Zählung, bei der weniger besser ist, und
         *  unter diesem Wort liest sich eine nackte Zahl als Punktestand. */
        best: 'Wenigste Schüsse',
        toPlace: 'Zu setzen',
        rotate: 'Drehen',
        shuffle: 'Neu verteilen',
        start: 'Starten',
        newGame: 'Neues Spiel',

        /** Die Überschrift über jedem Feld, und der Name des Rasters selbst. */
        sides: {
          enemy: 'Gegnerische Gewässer',
          own: 'Ihre Flotte',
        },

        /** Was ein Feld sagt, wenn darauf nichts zu lesen ist. */
        cells: {
          water: 'Wasser',
          ship: 'Schiff',
          miss: 'Daneben',
          hit: 'Treffer',
          sunk: 'Versenkt',
        },

        ships: ['Flugzeugträger', 'Schlachtschiff', 'Kreuzer', 'U-Boot', 'Zerstörer'],

        /** Die Zeile unter einem Feld nach einem Schuss darauf. `{ship}` wird
         *  durch den Namen aus der Liste darüber ersetzt. */
        messages: {
          hit: 'Treffer.',
          miss: 'Daneben.',
          sunk: '{ship} versenkt.',
          waiting: 'Der Gegner zielt.',
          ready: 'Sie sind dran.',
        },

        setupHint:
          'Ihre Flotte liegt schon im Wasser. Drücken Sie auf ein Schiff, um es aufzunehmen, und auf das Wasser, um es abzusetzen. Drehen können Sie es vorher.',
        hint: 'Drücken Sie auf ein Feld in den gegnerischen Gewässern, um zu schießen. Mit den Pfeiltasten bewegen Sie sich über ein Spielfeld, Enter schießt, und R dreht ein Schiff beim Setzen.',

        won: {
          title: 'Die gegnerische Flotte ist versenkt',
          body: 'Alle fünf versenkt, und Ihre Flotte war schneller.',
          record: 'So wenige Schüsse wie noch nie gegen diesen Gegner.',
          again: 'Nochmal spielen',
        },

        lost: {
          title: 'Ihre Flotte ist versenkt',
          body: 'Die gegnerischen Schiffe werden dort gezeigt, wo sie lagen, damit Sie sehen, wonach Sie gesucht haben.',
          again: 'Nochmal versuchen',
        },

        how: {
          label: 'So wird gespielt',
          items: [
            {
              title: 'Fünf Schiffe ins Wasser setzen',
              description:
                'Beim Öffnen der Seite wird Ihnen sofort eine Flotte aufgestellt, Sie können also gleich loslegen. Drücken Sie auf ein Schiff, um es aufzunehmen, drehen Sie es, und drücken Sie auf ein Feld, um es abzusetzen. Schiffe dürfen sich berühren: Das ist die Standardregel und die, die am wenigsten verrät.',
            },
            {
              title: 'Ein Schuss pro Seite, abwechselnd',
              description:
                'Ein Treffer bringt keinen zweiten Schuss, auf keiner Seite. Sie schießen zuerst, der Gegner antwortet, und vorbei ist es, sobald bei einer Flotte alle siebzehn Felder getroffen sind.',
            },
            {
              title: 'Ein Treffer ist eine Spur',
              description:
                'Da liegt etwas, und es erstreckt sich in eine von vier Richtungen. Zwei Treffer in einer Reihe legen die Richtung fest, und bis das Schiff sinkt, lohnen sich nur noch die Felder an den beiden Enden dieser Reihe.',
            },
            {
              title: 'Den Gegner wählen',
              description:
                'Der Matrose braucht etwa fünfundneunzig Schüsse für die ganze Flotte, der Kanonier fünfundfünfzig, der Kapitän fünfzig und der Admiral fünfundvierzig. Siebzehn ist die Untergrenze. Ihr Bestwert wird für jeden getrennt gespeichert, denn ein Sieg über den einen ist kein Sieg über den anderen.',
            },
          ],
        },

        close: {
          label: 'Wie es gebaut ist',
          paragraphs: [
            'Kein Canvas und keine Spielbibliothek, wie bei den anderen auch. Das Meer ist ein Raster aus Buttons und die Flotte eine Ebene darüber: ein Element je Schiff, das sich über alle seine Felder erstreckt, mit einer Zeichnung darin. Ein Flugzeugträger hat ein Flugdeck, eine Insel und Markierungen, ein U-Boot liegt tief im Wasser und hat gar nichts an Deck, und nichts davon übersteht das Zerschneiden in Felder. Ein Rumpf ist deshalb eine durchgehende Form über die ganze Länge und kein abgerundetes Ende, das auf jedes Feld geklebt wurde. Jedes Schiff ist zweimal gezeichnet: als vollständiger Grundriss mit Türmen, Schornsteinen und Flugdeck und als bloße Silhouette. Die Silhouette verwenden die Kopien, die unter einem Rumpf gestapelt sind und ihm eine Bordwand geben, so wird das Detail nur einmal je Schiff aufgelöst statt achtmal. Ein quer liegendes Schiff ist dieselbe Zeichnung, um 90 Grad gedreht.',
            'Das Spielfeld ist geneigt, die Schiffe stehen darüber, und beides ist echtes 3D, nicht aufgemalt. Die Karte ist dreidimensional gedreht und die Flotte entlang der Achse angehoben, die diese Drehung übrig lässt, also steht ein Rumpf über seinem eigenen Schatten und dreht seine Bordwand mit, wenn er gedreht wird. Perspektive gibt es nirgends, und zwar mit Absicht: Ein Fluchtpunkt würde die hintere Kante schmaler machen als die vordere, und auf einem Raster, dessen Felder man benennt, müssen die Spalten parallel bleiben. Auch ein Schuss wird gezeichnet: Er fliegt von einem Ihrer Rümpfe zu dem Feld, auf dem er landet, denn ein Zug ist hier eine Flotte, die auf eine andere feuert, und nicht bloß eine Markierung, die erscheint.',
            'Der Gegner sieht die Flotte nicht, auf die er schießt, und das garantiert der Aufbau des Codes, nicht bloß ein Kommentar. Die Funktion, die ein Feld wählt, bekommt zwei Dinge: die Liste ihrer eigenen Schüsse und die Längen der Schiffe, die noch schwimmen. Die Aufstellung ist dort, wo entschieden wird, gar nicht erreichbar, es gibt also keine Zeile, bei der man aufpassen müsste. Welches Schiff gesunken ist, ist öffentlich, so wie ein Spieler es laut ansagt, und genau damit lässt sich die Suche eingrenzen.',
            'Der stärkste der vier rät nicht. Für jedes Schiff, das noch schwimmt, geht er jede Position durch, die es einnehmen könnte, verwirft die, die ein Fehlschuss oder ein Wrack ausschließt, und gibt jedem unbekannten Feld, das eine der verbleibenden Positionen abdeckt, eine Stimme. Geschossen wird auf das Feld mit den meisten Stimmen. Suchen und das Verfolgen eines Treffers sind dieselbe Rechnung und keine zwei Modi: Ist nichts ungeklärt, entsteht die bekannte Glockenform über der Mitte des Spielfelds. Liegt ein Treffer vor, fallen die Positionen weg, die ihn nicht erklären, und das Gewicht sammelt sich um ihn herum.',
            'Das Verfolgen eines Treffers wird meist als Warteschlange von Feldern geschrieben, die noch auszuprobieren sind, und genau hier entstehen in solchen Programmen die Fehler: Die Warteschlange muss bereinigt werden, wenn ein Schiff sinkt, wenn ein anderer Schuss einen ihrer Einträge erledigt und wenn zwei Schiffe nebeneinanderliegen. Hier werden die Folgefelder in jedem Zug neu aus dem Spielfeld abgeleitet, es gibt also nichts zu speichern und nichts, was veralten kann. Vier Gegner, vierzigtausend simulierte Partien gegen einen unabhängig geschriebenen Verteidiger und kein einziger unzulässiger Schuss.',
          ],
        },
      },

      cube: {
        /** Not the trade name. See the note in en.ts. */
        name: 'Zauberwürfel',

        tagline:
          'Mischen Sie ihn und bringen Sie ihn wieder in Ordnung, gegen die Uhr. Vier Würfel von 2×2 bis 5×5 und eine Pyramide, in echtem 3D, und jede Schicht wird durch Ziehen gedreht.',

        metaDescription:
          'Ein Zauberwürfel in 3D im Browser: 2×2, 3×3, 4×4, 5×5 und die Pyramide, gedreht durch Ziehen an einer Schicht, mit Uhr und Bestzeit für jedes Puzzle.',
        lead: 'Mischen Sie ihn und bringen Sie ihn wieder in Ordnung. Ziehen Sie an einer Schicht, um sie zu drehen, und ziehen Sie irgendwo neben dem Puzzle, um das Ganze umzudrehen. Die Uhr läuft ab Ihrem ersten Zug und bleibt stehen, wenn jede Seite wieder einfarbig ist.',

        puzzles: 'Puzzle wählen',
        cube: 'Würfel',
        pyramid: 'Pyramide',

        time: 'Zeit',
        moves: 'Züge',
        best: 'Bestzeit',
        scramble: 'Mischen',
        undo: 'Rückgängig',

        cue: {
          idle: 'Zum Starten mischen',
          ready: 'Die Uhr läuft ab Ihrem ersten Zug',
        },

        hint: {
          cube: 'Ziehen Sie an einem Feld, um seine Schicht zu drehen, und ziehen Sie irgendwo neben dem Würfel, um ihn ganz zu drehen. Auf der Tastatur drehen U, D, L, R, F und B eine Seite, mit Umschalt in die andere Richtung, eine Zahl davor erreicht eine tiefere Schicht, und die Pfeiltasten drehen den ganzen Würfel. Beim 2×2 und 3×3 zeigt H einen Tipp.',
          pyramid: 'Ziehen Sie an einem Feld, um seine Ecke zu drehen, und ziehen Sie irgendwo neben der Pyramide, um sie ganz zu drehen. Auf der Tastatur drehen U, L, R und B eine Ecke, mit Umschalt in die andere Richtung, eine 1 davor dreht nur die Spitze, und die Pfeiltasten drehen die ganze Pyramide. H zeigt einen Tipp.',
        },

        messages: {
          scrambled: 'Gemischt. Die Uhr läuft ab Ihrem ersten Zug.',
        },

        /** See the note in en.ts. The layers are in the accusative, since the
         *  sentence is "Drehen Sie {layer} {way}", `{piece}` is drawn as colour
         *  chips, and `left` carries its own colon. */
        advice: {
          button: 'Tipp',
          step: 'Schritt {n} von {total}',
          left: 'Restliche Züge in diesem Schritt:',
          play: 'Ausführen',
          close: 'Tipp schließen',
          colours: ['weiß', 'rot', 'grün', 'gelb', 'orange', 'blau'],
          move: {
            turn: 'Drehen Sie {layer} {way}.',
            half: 'Drehen Sie {layer} um eine halbe Umdrehung.',
            layers: {
              top: 'die obere Schicht',
              bottom: 'die untere Schicht',
              left: 'die linke Seite',
              right: 'die rechte Seite',
              front: 'die vordere Seite',
              back: 'die hintere Seite',
              middle: 'die mittlere Schicht',
              tipTop: 'die obere Spitze',
              tipLeft: 'die linke Spitze',
              tipRight: 'die rechte Spitze',
              tipBack: 'die hintere Spitze',
              cornerTop: 'die obere Ecke',
              cornerLeft: 'die linke Ecke',
              cornerRight: 'die rechte Ecke',
              cornerBack: 'die hintere Ecke',
            },
            ways: {
              up: 'nach oben',
              down: 'nach unten',
              left: 'nach links',
              right: 'nach rechts',
              clockwise: 'im Uhrzeigersinn',
              anticlockwise: 'gegen den Uhrzeigersinn',
            },
          },
          stages: {
            cross: {
              title: 'Weißes Kreuz',
              place:
                'Das bringt die Kante {piece} zur weißen Seite, zwischen den weißen Mittelstein und den Mittelstein ihrer anderen Farbe, ohne die weißen Kanten zu bewegen, die schon dort sind.',
            },
            corners: {
              title: 'Weiße Ecken',
              out: 'Die Ecke {piece} ist in der weißen Schicht, aber am falschen Platz, also kommt sie zuerst in die obere Schicht.',
              align: 'Das bringt die Ecke {piece} genau über ihren Platz.',
              insert: 'Diese Folge setzt die Ecke {piece} mit Weiß nach unten an ihren Platz. Sie wird wiederholt, bis die Ecke sitzt.',
            },
            middle: {
              title: 'Mittlere Schicht',
              out: 'Die Kante {piece} ist in der mittleren Schicht, aber am falschen Platz, also kommt sie zuerst nach oben.',
              align: 'Das stellt die Kante {piece} über den Mittelstein ihrer Farbe.',
              right: 'Diese Folge bringt die Kante {piece} nach rechts hinunter in die mittlere Schicht.',
              left: 'Diese Folge bringt die Kante {piece} nach links hinunter in die mittlere Schicht.',
            },
            yellowCross: {
              title: 'Gelbes Kreuz',
              align: 'Das legt die gelbe Form so, wie die Folge es braucht.',
              alg: 'Diese Folge dreht die oberen Kanten mit Gelb nach oben. Manchmal braucht es sie zweimal.',
            },
            yellowEdges: {
              title: 'Gelbe Kanten',
              align: 'Das richtet die oberen Kanten an den Mittelsteinen darunter aus.',
              alg: 'Diese Folge tauscht obere Kanten und lässt die Schichten darunter, wie sie waren.',
            },
            yellowCorners: {
              title: 'Gelbe Ecken an ihren Platz',
              alg: 'Diese Folge lässt drei obere Ecken reihum wandern, und die vorne rechts bleibt, wo sie ist.',
            },
            yellowTwist: {
              title: 'Gelbe Ecken drehen',
              twist:
                'Diese Folge wird wiederholt, bis die obere Ecke vorne rechts Gelb nach oben zeigt. Die unteren Schichten geraten dabei durcheinander und finden am Ende von selbst zurück.',
              next: 'Das bringt die nächste Ecke nach vorne rechts.',
              finish: 'Der letzte Zug, und er ist gelöst.',
            },
            layer: {
              title: 'Erste Schicht',
              out: 'Die Ecke {piece} ist in der weißen Schicht, aber am falschen Platz, also kommt sie zuerst in die obere Schicht.',
              align: 'Das bringt die Ecke {piece} genau über ihren Platz.',
              insert: 'Diese Folge setzt die Ecke {piece} mit Weiß nach unten an ihren Platz. Sie wird wiederholt, bis die Ecke sitzt.',
            },
            orient: {
              title: 'Gelb nach oben',
              align: 'Das legt die Ecken so, wie die Folge es braucht.',
              alg: 'Diese Folge dreht die oberen Ecken mit Gelb nach oben. Manchmal braucht es sie mehrmals.',
            },
            permute: {
              title: 'Letzte Schicht',
              align: 'Das bereitet den Tausch vor.',
              alg: 'Diese Folge tauscht obere Ecken und lässt die Schicht darunter, wie sie war.',
              finish: 'Der letzte Zug, und er ist gelöst.',
            },
            tips: {
              title: 'Spitzen',
              place: 'Das dreht die Spitze {piece}, bis ihre Farben zum Mittelstein darunter passen.',
            },
            centres: {
              title: 'Mittelsteine',
              place: 'Das dreht eine Ecke mit ihrer Spitze, bis ihre drei Mittelfarben zu den Seiten ringsum passen.',
            },
            edges: {
              title: 'Kanten',
              place: 'Das bringt die Kante {piece} an ihren Platz, ohne die Mittelsteine und die schon gelösten Kanten zu bewegen.',
            },
          },
        },

        won: {
          title: 'Gelöst',
          record: 'Ihre Bestzeit für dieses Puzzle.',
          again: 'Neu mischen',
          next: 'Nächstes Puzzle',
          assisted: 'Mit Tipps gelöst, deshalb zählt es nicht als Bestzeit.',
        },

        how: {
          label: 'So wird gespielt',
          items: [
            {
              title: 'An einer Schicht ziehen',
              description:
                'Drücken Sie auf ein Feld und ziehen Sie es in die Richtung, in die seine Reihe oder Spalte gehen soll. Die Schicht folgt Ihrem Finger und rastet ein, wenn Sie loslassen, und eine schnelle Wischbewegung dreht sie zu Ende.',
            },
            {
              title: 'Zum Umdrehen daneben ziehen',
              description:
                'Ziehen Sie irgendwo neben dem Puzzle, um das Ganze zu drehen und eine andere Seite anzusehen. Lassen Sie los, und es richtet sich wieder gerade vor Ihnen aus, sodass immer drei Seiten gut zu sehen sind. Am Computer macht die rechte Maustaste dasselbe direkt auf dem Puzzle.',
            },
            {
              title: 'Mischen, dann gegen die Uhr',
              description:
                'Mischen verdreht es mit zufälligen Zügen. Die Uhr läuft ab Ihrem ersten Zug und bleibt stehen, sobald jede Seite einfarbig ist, und Ihre Bestzeit wird für jedes Puzzle einzeln gespeichert. Rückgängig nimmt den letzten Zug zurück. Sie kommen nicht weiter? Tipp zeigt den nächsten Zug und wofür er da ist, Schritt für Schritt, und eine Lösung mit Tipps zählt nicht als Bestzeit.',
            },
            {
              title: 'Fünf Puzzles',
              description:
                'Der 2×2 ist der beste Einstieg, der 3×3 ist der Klassiker. 4×4 und 5×5 haben zusätzliche Schichten in der Mitte, und die Pyramide dreht sich in Dritteln um ihre Ecken, mit Spitzen, die sich einzeln drehen.',
            },
          ],
        },

        close: {
          label: 'Wie es gebaut ist',
          paragraphs: [
            'Kein Canvas, kein WebGL und keine 3D-Bibliothek. Das Puzzle ist eine Szene aus gewöhnlichen Elementen, eines pro Feld, mit CSS-Transformationen im Raum platziert, und der Browser zeichnet die Perspektive und rechnet aus, was vor was liegt. Ein 5×5 hat hundertfünfzig davon. Ein Zug schreibt eine Drehung auf die Felder der Schicht, die sich dreht, und auf sonst nichts, und in den Schnitt schieben sich zwei dunkle Platten, damit das Innere des Puzzles nie leer ist.',
            'Kein Zug ist irgendwo aufgeschrieben. Ein Puzzle ist eine Liste von Plätzen, an denen ein Feld sein kann, jeder mit einem Mittelpunkt und einer Richtung, in die er zeigt, und ein Zug ist eine Achse, eine Scheibe Tiefe entlang dieser Achse und ein Winkel. Ein Zug nimmt die Felder in dieser Scheibe mit, und wo jedes landet, wird gefunden, indem man es dreht und nachsieht, welcher Platz dort liegt. Würfel und Pyramide haben mechanisch nichts gemeinsam und laufen auf demselben Code, und der 3×3 besteht die klassische Probe: R U, 105 Mal wiederholt, bringt ihn zurück in den gelösten Zustand.',
            'Ein Ziehen wird durch dieselbe Projektion gemessen, mit der der Browser zeichnet. Jede Achse, um die sich das Feld unter Ihrem Finger drehen könnte, wird ausprobiert, und die, deren Bewegung auf dem Bildschirm am besten zu Ihrem Finger passt, gewinnt. So dreht sich aus jedem Winkel die richtige Schicht, und zwar so schnell, dass das Feld unter Ihrem Finger bleibt. Wenn Sie loslassen, zieht eine Feder die Schicht zum nächsten Schritt. Sie ist etwas unter der kritischen Dämpfung eingestellt, sodass die Schicht ein, zwei Grad überschwingt und zurückfedert, und genau das wirkt wie Plastik, das einrastet.',
            'Nach einem Zug übernimmt ein Feld die Lage des Platzes, an dem es gelandet ist, statt die Drehung zu behalten, die es dorthin gebracht hat. Die beiden können sich um eine Vierteldrehung in der Ebene des Feldes unterscheiden, was man nicht sieht, weil jedes Feld um seine Mitte symmetrisch ist, und so sammelt sich kein Rundungsfehler an, egal wie lange Sie spielen.',
            'Jedes Feld wird aus einer einzigen Richtung beleuchtet, die an den Betrachter gebunden ist und nicht an das Puzzle, sodass die obere Seite die hellste und die rechte die dunkelste ist, wie auch immer es gedreht ist. Die Helligkeit wird neu berechnet, während sich die Ansicht dreht, und nur geschrieben, wenn sie sich sichtbar ändert. Auch die Klänge entstehen im Browser: Bei jedem Zug ertönen zwei Klicks im Abstand von ein paar Millisekunden über einem kurzen, tiefen Klopfen.',
            'Die Tipps folgen der Methode, die man lernt, und nicht der kürzesten Lösung, denn eine kürzeste Lösung kann nur sagen, dass ein Zug einen Schritt näher bringt, und daraus lernt man nichts. Der 3×3 wird in den sieben Schritten der Schicht-für-Schicht-Methode gelöst, der 2×2 in drei und die Pyramide in drei, und jeder Zug trägt seinen Schritt, das Teil, um das es geht, und innerhalb einer Folge die Folge selbst. Wo ein Schritt Ermessenssache ist und keine Folge, etwa welche weiße Kante als nächste nach unten kommt und wie, findet eine kurze Suche die wenigsten Züge für dieses eine Teil, ohne zu bewegen, was schon an seinem Platz ist. Der Plan wird neu berechnet, sobald das Puzzle nicht dort ist, wo er es erwartet hat. Geprüft wurde er, indem man ihn von fünfzehnhundert zufällig gemischten Stellungen aus befolgte, und er hat jede davon gelöst.',
          ],
        },
      },

      fourInARow: {
        name: 'Vier in einer Reihe',

        tagline:
          'Werfen Sie eine Scheibe ein und bringen Sie vier in eine Reihe, bevor der Gegner es schafft. Vier Gegner, von einem, der kaum hinschaut, bis zu einem, der fünfzehn Züge vorausdenkt.',

        metaDescription:
          'Vier in einer Reihe im Browser, gegen vier Gegner: das klassische Brett mit sieben mal sechs Feldern, Scheiben, die fallen und abprallen, und ein Großmeister, der fünfzehn Züge vorausdenkt.',
        lead: 'Werfen Sie Ihre Scheiben ins Brett und bringen Sie vier in eine Reihe, bevor Ihr Gegner es schafft: waagerecht, senkrecht oder diagonal. Wie schwer es wird, entscheidet allein der Gegner, den Sie wählen. Der Anfänger schaut kaum hin, und der Großmeister sieht weiter voraus als Sie.',

        opponents: 'Gegner wählen',
        levels: {
          beginner: {
            name: 'Anfänger',
            note: 'Spielt nahe der Mitte und sieht nur seine eigenen Vierer. Ihre blockt er nicht.',
          },
          amateur: {
            name: 'Amateur',
            note: 'Nimmt einen Sieg mit, blockt Ihren und schenkt Ihnen nie einen. Zwei Drohungen auf einmal schlagen ihn.',
          },
          master: {
            name: 'Meister',
            note: 'Denkt sieben Züge voraus. Eine Falle reicht nicht, Sie brauchen einen Plan.',
          },
          grandmaster: {
            name: 'Großmeister',
            note: 'Denkt bis zu fünfzehn Züge voraus und spielt seinen besten Zug. Rechnen Sie mit einer Niederlage, vor allem wenn er anfängt.',
          },
        },

        wins: 'Siege',
        losses: 'Niederlagen',
        newGame: 'Neues Spiel',

        you: 'Sie',

        board: 'Brett',
        column: 'Spalte {n}',
        columnFull: 'Spalte {n}, voll',

        status: {
          you: 'Sie sind dran',
          them: 'Der Gegner ist dran',
          won: 'Vier in einer Reihe. Sie haben gewonnen!',
          lost: 'Der Gegner hatte zuerst vier.',
          draw: 'Das Brett ist voll. Unentschieden.',
        },
        again: 'Nochmal spielen',

        moves: {
          you: 'Sie: Spalte {n}.',
          them: '{name}: Spalte {n}.',
        },

        hint: 'Drücken Sie auf eine Spalte, um eine Scheibe einzuwerfen, oder ziehen Sie einen Finger oben am Brett entlang und lassen Sie los. Die Pfeiltasten wählen eine Spalte und Enter wirft ein, oder drücken Sie 1 bis 7.',

        how: {
          label: 'So wird gespielt',
          items: [
            {
              title: 'Vier in einer Reihe gewinnen',
              description:
                'Eine Scheibe fällt auf das tiefste freie Feld ihrer Spalte. Wer zuerst vier eigene in einer Linie hat, waagerecht, senkrecht oder diagonal, gewinnt, und ist das Brett vorher voll, endet es unentschieden.',
            },
            {
              title: 'Zwei Drohungen auf einmal',
              description:
                'Drei in einer Linie mit freiem viertem Feld sind eine Drohung. Eine lässt sich blocken, zwei nicht, und so werden die meisten Partien gewonnen: nicht mit einer langen Falle, sondern mit einem Zug, der zwei Felder auf einmal öffnet.',
            },
            {
              title: 'Darauf achten, was darunter liegt',
              description:
                'Werfen Sie nie eine Scheibe direkt unter ein Feld, auf dem Ihr Gegner gewinnt, denn damit lassen Sie ihn dort spielen. Spät in der Partie geht es oft nur noch darum, wer zuerst unter der Drohung des anderen spielen muss.',
            },
            {
              title: 'Den Gegner wählen',
              description:
                'Vier Gegner, vom Anfänger bis zum Großmeister, und Ihre Siege und Niederlagen werden für jeden einzeln gespeichert. Wer anfängt, wechselt von Partie zu Partie, und das zählt: Bei perfektem Spiel gewinnt immer, wer anfängt und in der mittleren Spalte beginnt.',
            },
          ],
        },

        close: {
          label: 'Wie es gebaut ist',
          paragraphs: [
            'Kein Canvas und keine Spielbibliothek, wie bei den anderen. Das Brett ist eine Zeichnung, die über den Scheiben liegt, statt ein Hintergrund darunter: ein Stück Kunststoff mit 42 Löchern, und jede Scheibe ist ein wenig breiter als ihr Loch. So fällt eine Scheibe hinter den Stegen zwischen den Reihen hindurch und ist durch die Löcher zu sehen, wie beim echten Spiel, und der Rand jeder Scheibe bleibt hinter dem Kunststoff verborgen. Das Innere jedes Lochs sind zwei schmale Sicheln, oben im Schatten und unten im Licht, und dieses Paar sorgt vor allem dafür, dass eine Scheibe im Brett zu sitzen scheint, statt aufgemalt zu sein.',
            'Eine Scheibe fällt nach der Schwerkraft und nicht in einer festen Zeit, also dauern ein langer Fall durch eine leere Spalte und ein kurzer auf eine fast volle jeweils so lange wie bei einer echten Scheibe. Sie prallt zweimal von dem ab, worauf sie landet, jedes Mal niedriger. Die Bewegung ist die Parabel selbst, gezeichnet mit den exakten Kurven des freien Falls, und die drei Klicks, die Sie hören, fallen auf dieselben drei Momente. Ein neues Spiel leert das Brett wie der Schieber unter einem echten: Alle Scheiben fallen gleichzeitig unten heraus, die unterste zuerst.',
            'Der Gegner führt die Bewertung der Stellung laufend mit, statt sie jedes Mal neu zu berechnen. Das Brett hat 69 Linien aus vier Feldern, jede Linie zählt die Scheiben jeder Farbe in ihr, und eine Scheibe ändert nur die Linien durch ihr eigenes Feld, höchstens dreizehn. Ein Sieg ist ein Zähler, der vier erreicht, eine Drohung sind drei, deren viertes Feld frei ist, und der Wert des ganzen Bretts ist eine laufende Summe. Das einzige Stück echter Theorie darin ist die Parität: Das Brett füllt sich von unten, und bei perfektem Spiel bekommt, wer angefangen hat, die ungeraden Reihen und der andere die geraden. Eine Drohung auf den eigenen Reihen ist deshalb mehr wert als eine auf denen des Gegners.',
            'Die vier unterscheiden sich darin, wie weit sie vorausdenken. Der Anfänger nimmt seinen eigenen Vierer meistens mit und spielt sonst nahe der Mitte. Der Amateur denkt drei Züge voraus, was reicht, um einen Sieg mitzunehmen, einen zu blocken und nie einen herzuschenken. Der Meister denkt sieben Züge voraus und wählt unter den Zügen, die nur wenige Punkte hinter seinem besten liegen, sodass zwei Partien gegen ihn selten gleich verlaufen. Der Großmeister vertieft seine Suche Zug um Zug, bis eine Drittelsekunde um ist, und nutzt dabei eine Tabelle mit 262.144 schon gesehenen Stellungen. Von der Eröffnung an sind das dreizehn bis fünfzehn Züge, und etwa ab der sechzehnten Scheibe weiß er meist schon, wie die Partie ausgeht.',
            'Jeder schlägt den unter ihm fast immer. In 60 simulierten Partien pro Paar, mit wechselndem ersten Zug, schlug der Amateur den Anfänger 60 Mal, der Meister den Amateur 57 Mal und der Großmeister den Meister 57 Mal, bei zwei Unentschieden. Die Pause, bevor sich die Scheibe des Gegners bewegt, und der Halt, den sie manchmal über einer anderen Spalte macht, sind nur dazu da, dass Sie den Zug verfolgen können: Die Wahl ist dann längst getroffen.',
          ],
        },
      },
    },
  },


  /** The command menu, opened with ⌘K or Ctrl+K from any page. Its groups
      reuse the labels the header and the sections already have. */
  palette: {
    label: 'Befehlsmenü',
    open: 'Suchen',
    placeholder: 'Zu einem Abschnitt, Projekt oder Spiel',
    empty: 'Nichts auf der Website passt dazu.',
    actions: 'Aktionen',
    copy: 'E-Mail-Adresse kopieren',
    copied: 'Kopiert',
  },
  services: {
    label: 'Womit ich helfen kann',
    proof: 'In der Praxis',
    items: [
      {
        title: 'Backend- und API-Entwicklung',
        description:
          'REST-APIs und Services in Node.js (NestJS, Express) oder .NET, mit Datenmodellierung, Authentifizierung, rollenbasierter Zugriffskontrolle und Integrationen mit Drittanbietern.',
      },
      {
        title: 'Full-Stack-Produktentwicklung',
        description:
          'Ein ganzes Feature aus einer Hand: das Datenbankschema, die API und die React-Oberflächen, die sie nutzen.',
      },
      {
        title: 'AWS-Architektur und Deployment',
        description:
          'Cloud-Infrastruktur neu aufsetzen oder die bestehende verbessern: Umgebungen, CI/CD-Pipelines und eine Prüfung von Kosten und Zuverlässigkeit.',
      },
      {
        title: 'Technisches Review und Beratung',
        description:
          'Ein Review von bestehendem Code oder einer bestehenden Architektur: was zuerst behoben werden sollte, ein Refactoring-Plan und ob sich eine Neuentwicklung lohnt.',
      },
    ],
  },

  contact: {
    label: 'Kontakt',
    intro:
      'Per E-Mail erreichen Sie mich am schnellsten. Wenn Sie ein Projekt planen, reicht für den Anfang eine grobe Beschreibung des Problems.',
    emailLabel: 'E-Mail',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
  },

  footer: {
    backToTop: 'Nach oben',
  },

  notFound: {
    metaTitle: 'Seite nicht gefunden - Vuk Cvetković',
    status: '404',
    heading: 'Seite nicht gefunden',
    body: 'Vielleicht ist die Adresse falsch, oder die Seite wurde verschoben. Der Link unten führt zur Startseite, und von dort ist alles auf der Website nur einen Klick entfernt.',
    cta: 'Zurück zur Startseite',
  },
};

export default de;
