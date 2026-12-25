/**
 * Serbian copy.
 *
 * Latin script, and the formal address throughout: the page speaks to a client
 * or a recruiter, not to a friend. Technology names stay in English, which is
 * how they are written in Serbian technical prose anyway.
 *
 * Typed as `Dict`, so this file must keep exactly the keys en.ts has.
 */
import type { Dict } from "./types";

const sr: Dict = {
  meta: {
    title: "Vuk Cvetković - Software engineer",
    description:
      "Software engineer iz Niša. Radim ceo proizvod: backend u Node.js-u (NestJS, Express), deployment i event-driven komunikaciju na AWS-u i frontend u React-u.",
    ogImageAlt: "Vuk Cvetković, software engineer",
  },

  nav: {
    skipToContent: "Pređi na sadržaj",
    sections: "Sekcije",
    about: "O meni",
    skills: "Veštine",
    experience: "Iskustvo",
    projects: "Projekti",
    services: "Usluge",
    contact: "Kontakt",
    games: "Igre",
    themeToggle: "Promeni temu",
    language: "Jezik",
  },

  hero: {
    // Left in English, as the job titles are: "softverski inženjer" reads as the academic title.
    role: "Software engineer",
    location: "Niš, Srbija",
    positioning:
      "Radim ceo proizvod, od modela podataka do produkcije. Backend pišem u Node.js-u (NestJS, Express) i u .NET-u. Na AWS-u radim deployment i event-driven komunikaciju između servisa, a sve što korisnik vidi pravim u React-u.",
    cta: "Kontaktirajte me",
    portraitAlt: "Portret Vuka Cvetkovića",
    portraitPlaceholder: "portret",
  },

  about: {
    label: "O meni",
    paragraphs: [
      "Radim na klijentskim projektima od prvog modela podataka do deploymenta na AWS-u. Uvek krećem od domena: koji su podaci, ko sme da im pristupa i sa kojim sistemima treba da komuniciraju, a iz toga proizlaze API, servisi i React interfejs.",
      "Završio sam master studije softverskog inženjerstva, a sada sam na doktorskim studijama iz iste oblasti. U master radu sam poredio dva ekosistema mašinskog učenja na istom zadatku: YOLOv8m model u Python-u i ML.NET model u .NET-u, iza jednog NestJS gateway-a i jednog React frontenda.",
      "Najbolji primer mog frontend rada je sam ovaj sajt: četiri jezika i sedam igara napisanih bez canvasa i bez biblioteke za igre. Uz svaku igru postoji tekst o tome kako je napravljena.",
    ],
  },

  skills: {
    label: "Veštine",
    groups: {
      backend: { name: "Backend" },
      frontend: { name: "Frontend" },
      data: { name: "Podaci" },
      cloud: { name: "Cloud i DevOps" },
    },
  },

  experience: {
    label: "Iskustvo",
    roles: {
      ncoded: {
        role: "Backend developer",
        bullets: [
          "Backend servisi u Node.js-u (NestJS, Express): REST API-ji, JWT autentikacija, kontrola pristupa po ulogama i integracije sa eksternim sistemima, nad SQL i NoSQL bazama.",
          "Isti posao u .NET-u, po principima Clean Architecture, tako da poslovna logika ostane odvojena od frameworka.",
          "Na AWS-u: S3, ECS, EC2, Lambda, Route 53 i EventBridge, za deployment i event-driven komunikaciju između servisa.",
        ],
      },
      novateq: {
        role: "Full-stack developer",
        bullets: [
          "Backend servisi u .NET Web API-ju i sajt firme u ASP.NET MVC-u, prilagođeni potrebama svakog klijenta.",
          "Rešavao sam prijavljene probleme na Sportsbook platformi i održavao njenu stabilnost, a prošao sam i kroz projekte kazino igara da bih video kako je taj deo napravljen.",
        ],
      },
    },
  },

  education: {
    label: "Obrazovanje",
    degrees: {
      phd: {
        degree: "Doktorske studije, Računarstvo i informatika / Softversko inženjerstvo",
        thesis: "Doktorska disertacija",
        school: "Elektronski fakultet, Univerzitet u Nišu",
      },
      master: {
        degree: "Master, Softversko inženjerstvo",
        thesis: "Master rad",
        school: "Elektronski fakultet, Univerzitet u Nišu",
      },
      bachelor: {
        degree: "Osnovne studije, Računarstvo i informatika",
        thesis: "Diplomski rad",
        school: "Elektronski fakultet, Univerzitet u Nišu",
      },
    },
  },

  projects: {
    label: "Projekti",
    liveLabel: "Live",
    sourceLabel: "Kod",
    all: "Svi projekti",
    view: "Pročitajte ceo tekst",
    /** The words round a card's measured result, `outcome` in src/site.ts:
        `{from}` is what the figure is compared with, printed in this locale. */
    outcomes: {
      objectDetection: "mAP@0.5 za YOLOv8m, naspram {from} za ML.NET",
      encryptix: "150 fajlova paralelno, umesto {from}",
    },
    figures: {
      bounceReel: ["igre", "po videu, tačno u sekundu", "u 1080×1920"],
      gym: ["vežba", "mišićnih grupa", "dodir za seriju"],
    },
    reelLabels: {
      bounceReel: "Šta pravi",
      gym: "Na telefonu",
    },
    back: "Projekti",

    index: {
      metaTitle: "Projekti - Vuk Cvetković",
      metaDescription:
        "Projekti koje je napravio Vuk Cvetković, software engineer iz Niša: šta svaki sistem radi, kako je napravljen i kakvi su rezultati.",
      heading: "Projekti",
      intro:
        "Projekti o kojima mogu da pišem detaljno: šta rade, kako su napravljeni i šta je iz njih izašlo. Svaki ima svoju stranicu.",
    },

    detail: {
      year: "Godina",
      demo: "Demo",
      screens: "Kako izgleda",
      context: "Kontekst",
      domain: "Domen",
      flow: "Kako prolazi jedan zahtev",
      overview: "Pregled",
      architecture: "Arhitektura",
      features: "Šta radi",
      dataset: "Skup podataka i obučavanje",
      results: "Rezultati",
      stack: "Tehnologije",
      takeaway: "Šta sam naučio",
    },

    flowCaptions: {
      entry: "Ulaz",
      core: "Orkestracija",
      lane: "Paralelno",
      exit: "Izlaz",
    },

    stackGroups: {
      frontend: "Frontend",
      gateway: "Gateway",
      pythonService: "Python servis",
      dotnetService: ".NET servis",
      data: "Skup podataka",
      client: "Klijent",
      service: "Servis",
      interface: "Interfejs",
      capture: "Čitanje snimka",
      charts: "Grafikoni",
      mobile: "Mobilna aplikacija",
      api: "API",
      studio: "Studio",
      billing: "Naplata i mejlovi",
      publishing: "Objavljivanje",
      app: "Aplikacija",
      offline: "Bez interneta",
      figure: "Figura",
    },

    items: {
      bounceReel: {
        title: "BounceReel",
        tagline: "Izaberete igru, pritisnete Record i dobijete gotov vertikalni video, pravo iz pretraživača.",
        description:
          "Sajt na kome autori prave kratke snimke igara za YouTube Shorts, TikTok i Instagram Reels. Pretraživač unapred odigra celu igru da bi se završila tačno na zadatoj dužini, crta je u 1080×1920 i 60 frejmova u sekundi, dodaje zvuk i naratora i čuva MP4. Iza toga stoje nalozi, biblioteka snimaka, pretplate i admin panel, sve na Cloudflare-u. Ceo proizvod sam napravio sam, od ideje do naplate.",
        metaTitle: "BounceReel - Vuk Cvetković",
        metaDescription:
          "Proizvod koji je napravio Vuk Cvetković: sajt koji u pretraživaču pravi snimke igara za Shorts, TikTok i Reels, sa nalozima, pretplatama i bibliotekom snimaka na Cloudflare-u.",
        context: "Moj proizvod, dostupan na bouncereel.com",
        domain: "Snimci igara za Shorts, TikTok i Reels",

        flow: {
          entry: "Nasumičan duel",
          entryLabel: "",
          core: "Igra, odigrana unapred",
          branches: [
            { title: "Slika", badge: "1080×1920, 60 fps" },
            { title: "Zvuk", badge: "Nastaje od svakog udarca" },
            { title: "Narator", badge: "Kokoro, u pretraživaču" },
          ],
          exit: "Gotov MP4",
          exitLabel: "",
          exitNote: "Podešavanja idu u biblioteku",
        },

        overview: [
          "BounceReel pravi kratke snimke igara koje se igraju same: dve loptice probijaju slojeve sve većih brojeva, zastave jedna drugoj seku niti u okrugloj areni, a na fudbalskoj utakmici gol nikad ne stoji u mestu. Izaberete igru, bacite kockicu, podesite dužinu i zvuk i pritisnete Record.",
          "Ništa se ne instalira i nijedan video se ne pravi na serveru. Pretraživač odigra igru, snimi je i sačuva fajl. Server vodi računa o svemu oko toga: nalozi, planovi, naplata, biblioteka i admin panel.",
        ],

        steps: [
          {
            title: "Kockica bira duel",
            body: "Sve što je nasumično dolazi iz jednog broja, seed-a: početne pozicije, uglovi, ko pobeđuje. Isti seed uvek odigra istu igru, do poslednjeg odskoka, pa je snimak potpuno isti kao ono što vidite u pregledu.",
          },
          {
            title: "Igra se uklapa u dužinu videa",
            body: "Pre nego što se bilo šta nacrta, studio odigra celu igru u memoriji. U trci loptica izmeri kada svaka stiže na cilj, promeni im brzine i meri ponovo, sve dok trka ne popuni zadatu dužinu i ne završi se onoliko tesno koliko tražite: od foto-finiša do razlike od deset sekundi.",
          },
          {
            title: "Narator dobija tekst",
            body: "Pobednik se već zna, pa narator može da najavi obe strane i na vreme kaže ko je pobedio. Glas je Kokoro, besplatan model koji radi u samom pretraživaču, na grafičkoj kartici ako je ima.",
          },
          {
            title: "Slika i zvuk se snimaju zajedno",
            body: "Canvas crta 60 frejmova u sekundi, zvuk nastaje od udaraca u igri, a oba idu pravo u jedan MP4. Ako slika ili zvuk zastanu tokom snimanja, studio odbaci taj pokušaj i sam snimi ponovo.",
          },
          {
            title: "Biblioteka čuva recept",
            body: "Fajl dobija autor, a server pamti od čega je napravljen: seed, igru, izgled i rezultat. To je dovoljno da se video ponovo otvori u studiju, napravi još jednom ili izmeni.",
          },
        ],

        features: [
          {
            title: "Tri igre",
            body: "Ball Race sa 15 nizova brojeva, Arena Clash sa 199 zastava i Goal Rush sa 157 klubova i 453 igrača. Svako bacanje kockice daje novi duel.",
          },
          {
            title: "Dužina koju ste tražili",
            body: "Od 20 do 90 sekundi, jednim klizačem. Igra se izračuna tako da se završi baš tada, a poslednji trenutak se pretapa u prvi, pa se video vrti u krug bez reza.",
          },
          {
            title: "Planovi i naplata",
            body: "Četiri plana, jedan besplatan, na mesec ili na godinu. Naplata ide preko Paddle-a, a njegovi potpisani događaji otvaraju, menjaju i gase pretplatu.",
          },
          {
            title: "Biblioteka za svaki nalog",
            body: "Svaki snimak sa rezultatom i linkovima ka YouTube-u, TikTok-u i Instagramu, uz pretragu, filtere i povratak u studio.",
          },
          {
            title: "Admin panel",
            body: "Korisnici, planovi, pretplate i poruke, uz evidenciju ko je šta promenio. Poruka podrške se odmah pojavi na svakoj stranici koju korisnik ima otvorenu.",
          },
          {
            title: "Objavljivanje po rasporedu",
            body: "Snimci za kanale samog BounceReel-a izlaze sami, u vreme zadato u admin panelu: na YouTube Shorts, Instagram Reels i TikTok.",
          },
        ],

        dataset: [],

        results: {
          columns: [],
          rows: [],
          notes: [],
        },

        takeaway: [
          "Sve počiva na jednoj odluci: igra se odigra pre nego što se prikaže. Zato se video završava na vreme, zato narator zna pobednika, zato usporeni snimak kreće tik pred kraj i zato je nekoliko podešavanja dovoljno da se isti video napravi ponovo.",
          "BounceReel je ceo proizvod jednog čoveka. Osmislio sam igre i sajt, napisao studio, API i admin panel, podesio naplatu, a njegove kanale vodim snimcima koje sam pravi.",
        ],

        reels: [
          {
            title: "Ball Race",
            body: "Dve loptice probijaju slojeve sve većih brojeva. Pobeđuje ona koja prva probije poslednji.",
          },
          {
            title: "Arena Clash",
            body: "Svaka zastava visi o nitima i seče tuđe. Pobeđuje poslednja koja ostane.",
          },
          {
            title: "Goal Rush",
            body: "Devedeset minuta, dve strane i jedan gol koji stalno kruži oko terena.",
          },
        ],
        screens: [
          {
            title: "Početna strana",
            body: "Sve tri igre se igraju uživo u zaglavlju, a crta ih isti kod koji crta i snimke.",
          },
          {
            title: "Stranica za svaku igru",
            body: "Pravila, snimljeni primeri i brojevi iza svake igre.",
          },
          {
            title: "Biblioteka snimaka",
            body: "Svaki snimak sa rezultatom i mestima na kojima je objavljen.",
          },
          {
            title: "Planovi",
            body: "Jedan besplatan i tri plaćena, na mesec ili na godinu.",
          },
        ],
      },

      gym: {
        title: "Gym",
        tagline: "Dnevnik treninga koji sam popuni serije, pokaže koji mišić radi i kaže kada da dodate kilažu.",
        description:
          "Aplikacija za trening, napravljena za telefon. Zna koji je dan plana na redu, upiše kilažu i ponavljanja od prošlog puta, meri pauzu i predloži sledeću kilažu. Svaku od 91 vežbe pokazuje anatomska figura u pokretu, sa mišićem koji radi u crvenoj boji. Sve radi i bez interneta, a na server ode čim se veza vrati. Ceo proizvod sam napravio sam: aplikaciju, server i figuru.",
        metaTitle: "Gym - Vuk Cvetković",
        metaDescription:
          "Aplikacija za trening koju je napravio Vuk Cvetković: plan treninga, serija se upisuje jednim dodirom, 91 vežba na anatomskoj figuri, i sve radi bez interneta. React i Cloudflare.",
        context: "Moj proizvod, dostupan na gym.vukcvetkovic.com",
        domain: "Trening snage, na telefonu",

        flow: {
          entry: "Jedan dodir na seriju",
          entryLabel: "",
          core: "Aplikacija na telefonu",
          branches: [
            { title: "Ekran", badge: "Serija odmah pozeleni" },
            { title: "Memorija telefona", badge: "Sačuvano i bez signala" },
            { title: "Tajmer za pauzu", badge: "Kreće sam" },
          ],
          exit: "Nalog na serveru",
          exitLabel: "",
          exitNote: "Stiže čim ima veze",
        },

        overview: [
          "Gym je aplikacija za trening. Plan napišete jednom ili ga uvezete iz fajla, a aplikacija posle toga zna koji je dan na redu, popuni kilažu i ponavljanja za svaku seriju i pokrene pauzu čim seriju štiklirate. Kada sve serije stignu do vrha zadatog opsega, predloži veću kilažu, a odluka je vaša.",
          "Svaku od 91 vežbe pokazuje anatomska figura u snimku od tri sekunde koji se vrti u krug. Mišić koji radi je crven, a oni koji pomažu su svetlonarandžasti. Nalog se dobija uz pozivnicu, svako ima svoj plan, a sve postoji na engleskom i na srpskom.",
        ],

        steps: [
          {
            title: "Plan kaže šta je na redu",
            body: "Sledeći trening je uvek sledeći dan plana, šta god kalendar kaže. Ako propustite utorak, taj trening vas čeka u četvrtak. Dan može i da se preskoči, a dodatni trening ne menja redosled.",
          },
          {
            title: "Serije su već popunjene",
            body: "Kilaža i ponavljanja su od prošlog puta, uz jedno ponavljanje više na prvoj seriji na kojoj ima mesta. Ako serija prođe kako piše, dovoljan je jedan dodir. Kod vežbi sa dugom šipkom piše i koji tegovi idu na svaku stranu.",
          },
          {
            title: "Štiklirana serija se čuva i pokreće pauzu",
            body: "Serija pozeleni, promena se upiše u bazu na samom telefonu i pauza počne da se odbrojava. Aplikacija pamti trenutak kada se pauza završava, pa je vreme tačno i kada je telefon bio zaključan.",
          },
          {
            title: "Server sve dobije posle",
            body: "Sekundu i po posle promene aplikacija je šalje serveru. Kada nema veze, čuva je i pokušava ponovo. Tako svaki uređaj na istom nalogu ima isti plan i iste treninge.",
          },
          {
            title: "Izračuna se sledeća kilaža",
            body: "Na kraju treninga plan preuzme kilaže koje ste podigli. Ako su sve serije stigle do vrha opsega, aplikacija predloži veću kilažu. Ako su ponavljanja dva treninga zaredom ispod opsega, predloži manju. To je uvek samo predlog.",
          },
        ],

        features: [
          {
            title: "91 nacrtana vežba",
            body: "Svaki pokret može da se zaustavi i polako pomera prstom. Uz njega idu mišić izbliza i uputstvo, korak po korak.",
          },
          {
            title: "Figura napravljena za aplikaciju",
            body: "Telo je iz otvorenog anatomskog atlasa Z-Anatomy (CC BY-SA 4.0). Python program mu dodaje kostur sa zglobovima i računa kako se mišići pomeraju kroz 61 položaj, a Blender crta svaku vežbu.",
          },
          {
            title: "Radi i bez signala",
            body: "Aplikacija, plan i sve figure su na telefonu, pa trening u podrumu bez signala teče kao i svaki drugi. Može da se doda na početni ekran i otvara se kao svaka druga aplikacija.",
          },
          {
            title: "Superseti i drop serije",
            body: "Superset ide krug po krug, sa jednom pauzom posle svakog kruga. Za drop seriju aplikacija predloži oko petinu manju kilažu i nastavlja se bez pauze.",
          },
          {
            title: "Statistika i telo",
            body: "Serije po mišiću prikazane na telu, rekordi i procenjen maksimum za jedno ponavljanje, nedeljni prosek težine i dan kada se stiže do cilja.",
          },
          {
            title: "Prijatelji",
            body: "Prijatelji jedan drugom vide plan, treninge i rekorde, a nikada težinu, mere i beleške. Poruke stižu odmah, a kada je aplikacija zatvorena, kao obaveštenje.",
          },
        ],

        dataset: [],

        results: {
          columns: [],
          rows: [],
          notes: [],
        },

        takeaway: [
          "Sve počiva na jednom pravilu: ništa ne čeka internet. Serija se prvo sačuva na telefonu, a na server ide posle, pa aplikacija odgovara odmah i u teretani u kojoj signal dolazi i odlazi.",
          "Gym je ceo proizvod jednog čoveka. Osmislio sam ekrane i pravila treninga, napisao aplikaciju i API i napravio program koji crta svaku vežbu. Logiku treninga, naloge i sinhronizaciju pokrivaju automatski testovi.",
        ],

        reels: [
          {
            title: "Trening",
            body: "Pokrenete dan koji je na redu, štiklirate serije i prihvatite kilažu koju aplikacija predloži.",
          },
          {
            title: "Figura",
            body: "Zaustavite je ili je pomerajte prstom i vidite koji mišić radi.",
          },
          {
            title: "Napredak",
            body: "Nedelja prikazana na telu, vežbe iza svakog mišića, težina, koraci i mere.",
          },
        ],
        screens: [
          {
            title: "Početna strana",
            body: "Figura se menja sa vežbom, a stranica postoji na engleskom i na srpskom.",
          },
          {
            title: "Vežba",
            body: "Pokret, mišići koje pogađa, dani u planu i istorija.",
          },
          {
            title: "Plan",
            body: "Dani treninga sa vežbama i broj serija nedeljno za svaki mišić.",
          },
          {
            title: "Telo",
            body: "Težina po nedeljama i put do cilja, koraci i mere.",
          },
        ],
      },

      objectDetection: {
        title: "Uporedni sistem za detekciju objekata",
        tagline: "Ista slika kroz dva ekosistema mašinskog učenja, sa odgovorom u jednom formatu.",
        description:
          "Moj master rad. Ista slika prolazi kroz YOLOv8m model u Python-u i ML.NET model u .NET-u, oba iza jednog gateway-a koji odgovara u istom formatu, pa isti React frontend iscrtava rezultat bilo kog od njih. Posle ponovnog anotiranja skupa podataka YOLOv8m je dostigao 0,916 mAP@0.5, a ML.NET 0,748.",
        metaTitle: "Uporedni sistem za detekciju objekata - Vuk Cvetković",
        metaDescription:
          "Sistem iz master rada: YOLOv8m u Python-u i ML.NET u .NET-u iza jednog NestJS gateway-a, upoređeni na istom skupu podataka o zaštitnoj opremi.",
        context: "Master rad, Elektronski fakultet u Nišu",
        domain: "Lična zaštitna oprema na gradilištu",

        flow: {
          entry: "React frontend",
          entryLabel: "Slika, multipart/form-data",
          core: "NestJS gateway",
          branches: [
            { title: "FastAPI servis", badge: "Ultralytics YOLOv8m" },
            { title: "ASP.NET Core servis", badge: "ML.NET model" },
          ],
          exit: "",
          exitLabel: "Jedan JSON format: okviri, klase, pouzdanost",
          exitNote: "",
        },

        overview: [
          "Rad istražuje šta se menja kada se isti zadatak detekcije napravi dva puta: jednom u Python-u, koji je standard u istraživanju, i jednom u .NET-u, na kom već radi backend. Sistem obučava YOLOv8m i ML.NET model na istim anotiranim slikama, stavlja oba iza jednog API-ja i pušta sliku kroz jedan ili kroz oba.",
          "Domen je lična zaštitna oprema na gradilištu, sa šest klasa: šlem, prsluk i rukavice, svaka kao prisutna ili odsutna. Ključne su negativne klase: sistem je koristan samo ako može da kaže da neko ne nosi šlem, a ne samo da se šlem nalazi negde u kadru.",
        ],

        steps: [
          {
            title: "Frontend šalje sliku",
            body: "React šalje fajl kao multipart/form-data, a izabrani model ide u posebnom polju. Kada se traže oba, dva zahteva idu paralelno, pa se modeli porede na istoj slici u istom trenutku.",
          },
          {
            title: "Gateway prosleđuje zahtev",
            body: "NestJS je jedina adresa koju frontend poznaje. Prima upload i prosleđuje ga FastAPI ili ASP.NET Core servisu, pa se ML servisi mogu menjati nezavisno od klijenta.",
          },
          {
            title: "Servis radi inferenciju",
            body: "Python učitava sliku u RGB i predaje je YOLOv8m modelu. Težine modela ostaju učitane u memoriji, pa se .pt fajl ne čita pri svakom zahtevu. .NET strana pretvara sliku u MLImage i bira ML.NET model po id-u.",
          },
          {
            title: "Oba servisa vraćaju isti format",
            body: "Klasa, score i okvir kao x1, y1, x2, y2, uz id modela, skup anotacija na kom je obučen i originalne dimenzije slike. .NET strana prvo ograničava koordinate na te dimenzije, pa okvir nikad ne izlazi van slike.",
          },
          {
            title: "Frontend iscrtava rezultat",
            body: "Pošto je odgovor isti u oba slučaja, interfejs nema posebnu granu ni za YOLO ni za ML.NET. Koordinate se skaliraju sa originalne na prikazanu veličinu, a okviri, klase i pouzdanosti se iscrtavaju preko slike.",
          },
        ],

        features: [
          {
            title: "Jedan model ili oba",
            body: "Jedan servis ili oba istovremeno, u dva panela nad istom slikom, uz izbor bilo kog od četiri obučena modela.",
          },
          {
            title: "Podesiv prag pouzdanosti",
            body: "Slajder skriva sve ispod praga, kao što i pravi sistem reaguje samo na predikcije iznad granice, a ne na sve što model vrati.",
          },
          {
            title: "Lista svih detekcija",
            body: "Klasa i score za svaku detekciju. Kada se jedna izabere, izdvaja se na slici, što pomaže kada se u kadru preklapa osam okvira.",
          },
          {
            title: "Okviri, ispuna, zoom i pan",
            body: "Okviri kao linije ili kao ispunjene površine, jedna detekcija ili sve, uz zoom i pan da se okvir uporedi sa pikselima ispod njega.",
          },
          {
            title: "Dva odgovora uporedo",
            body: "Trajanje zahteva, broj detekcija, prosečna pouzdanost, najjača detekcija i koji servis je prvi odgovorio.",
          },
          {
            title: "Provera stanja servisa",
            body: "Gateway, Python API i .NET API javljaju status i vreme odgovora. To su tri odvojena procesa, pa kada jedan ne radi, interfejs pokazuje koji.",
          },
        ],

        dataset: [
          "Skup podataka je sastavljen u Roboflow-u od dva javna skupa, koje sam pregledao i spojio u jedan: 2.911 slika, od čega 2.374 za trening, 290 za validaciju i 247 za test, automatski orijentisanih i svedenih na 640x640. Python strana ga koristi u YOLO formatu, a .NET strana u COCO formatu, jer Model Builder za detekciju očekuje COCO. Tako oba alata dobijaju svoj format, nad istim slikama i istim klasama.",
          "Onda je došao deo koji nisam planirao. Prva verzija je imala 8.813 anotacija, a posle ponovnog pregleda taj broj je narastao na 17.942, što znači da više od polovine objekata nije bilo označeno. Objekat koji postoji na slici, a nema ga u oznakama, tokom obučavanja uči model da je to pozadina, a tokom evaluacije mu se računa kao greška kada ga model ipak detektuje.",
          "Oba modela su obučavana 50 epoha na 640x640, polazeći od unapred obučenih težina, sa istim parametrima za obe verzije skupa, da bi razlika u rezultatima poticala od kvaliteta anotacija, a ne od konfiguracije. Model Builder se zaustavlja na obučenom modelu, pa je za .NET stranu trebao poseban servis za evaluaciju: učitava COCO anotacije, radi predikciju nad validacionim skupom i računa precision, recall, F1 i mAP@0.5, uz matrice konfuzije i precision-recall krive. Tako ML.NET dobija iste metrike koje Ultralytics prikazuje sam.",
        ],

        results: {
          columns: [
            "Model",
            "Anotacije",
            "Precision",
            "Recall",
            "F1",
            "mAP@0.5",
            "mAP@0.5:0.95",
          ],
          rows: ["YOLOv8m", "YOLOv8m", "ML.NET", "ML.NET"],
          notes: [
            "Ponovno anotiranje popravilo je svaku metriku kod oba modela. YOLOv8m je porastao sa 0,790 na 0,916 mAP@0.5, a ML.NET sa 0,580 na 0,748, pa je slabiji model relativno dobio više, 29 procenata prema 16. Loše anotacije su njega najviše i kočile.",
            "YOLOv8m je ispred po brojevima, a najvažnija razlika je u recall-u: 0,867 prema 0,709 na ispravljenom skupu, uz skoro isti precision. Kod zaštitne opreme to je presudno, jer propuštena detekcija znači da sistem čoveka bez opreme prijavi kao ispravno opremljenog, a precision to ne može da pokaže.",
            "Poređenje je fer jer su uslovi bili isti na obe strane: isti domen slika, istih šest klasa i uporedivi parametri, bez posebnog podešavanja za svaki model.",
          ],
        },

        takeaway: [
          "Na rezultat su više uticali podaci nego izbor frameworka. Ponovno anotiranje istih 2.911 slika popravilo je oba modela više nego što iznosi razlika između dva ekosistema, i to nije zaključak koji sam očekivao.",
          "Sa inženjerske strane, zaključci su praktičniji. Python je dao prostor za eksperimentisanje i sam generisao materijal za evaluaciju, .NET je dao model koji se direktno uklapa u ASP.NET Core servis, a zajednički format odgovora omogućava da jedan frontend radi sa oba modela bez ikakve razlike.",
        ],

        reels: [],
        screens: [],
      },

      encryptix: {
        title: "Encryptix",
        tagline: "Tri algoritma šifrovanja iza jednog servisa i heš na oba kraja kao dokaz da je fajl vraćen bez izmene.",
        description:
          "Moj diplomski rad. Desktop klijent šalje ceo folder WCF servisu, koji svaki fajl šifruje AES, RC6 ili XXTEA algoritmom - poslednja dva sam napisao po specifikaciji, bez biblioteke - i beleži SHA-512 heš pre i posle svakog koraka, pa se može dokazati da je fajl vraćen bez izmene. Paralelna obrada je skratila prolaz kroz 150 fajlova sa 68,91 na 44,16 sekundi.",
        metaTitle: "Encryptix - Vuk Cvetković",
        metaDescription:
          "Projekat iz diplomskog rada: Windows Forms klijent i WCF servis koji šifruju ceo folder algoritmom AES, RC6 ili XXTEA i SHA-512 hešom proveravaju da li se fajl vratio neizmenjen.",
        context: "Diplomski rad, Elektronski fakultet u Nišu",
        domain: "Šifrovanje fajlova na desktopu",

        flow: {
          entry: "Folder, pročitan rekurzivno u bajtove",
          entryLabel: "",
          core: "WCF servis",
          branches: [
            { title: "AES", badge: "CBC, iz .NET biblioteke" },
            { title: "RC6", badge: "Ručna implementacija, 20 rundi" },
            { title: "XXTEA", badge: "Ručna implementacija, Fajstelova mreža" },
          ],
          exit: "Po jedan šifrovan fajl za svaki ulazni",
          exitLabel: "",
          exitNote: "SHA-512 upisan pre i posle",
        },

        overview: [
          "Aplikacija radi sa celim folderom, a ne sa pojedinačnim fajlom. Izabere se direktorijum, aplikacija pročita sve u njemu i u svim podfolderima, a zatim jedan od tri simetrična algoritma šifruje ceo skup. Šifrovani fajlovi, dešifrovani fajlovi i heš zapisi upisuju se u foldere koje korisnik izabere.",
          "Algoritma ima tri, a samo je jedan gotov. AES je implementacija iz .NET biblioteke, koju bi koristila svaka ozbiljna aplikacija. RC6 i XXTEA sam napisao po njihovim specifikacijama, i u tome je bio glavni deo posla: proširenje ključa, dopunjavanje blokova, rotacije i namerno prekoračenje celobrojne vrednosti na koje se XXTEA oslanja.",
        ],

        steps: [
          {
            title: "Klijent čita folder",
            body: "Posle izbora foldera, rekurzivni obilazak čita svaki fajl kao niz bajtova, bez obzira na ekstenziju, i čuva ime, ekstenziju, putanju i sadržaj zajedno kao jedan zapis. Sadržaj se ne tumači, pa .txt i .exe prolaze isti put kroz program.",
          },
          {
            title: "Čitanje u pozadini, da prozor ne zablokira",
            body: "U Windows Forms-u sve kontrole pripadaju jednoj, UI niti. Kada bi se veliki folder čitao na njoj, prozor bi se zamrzao, zajedno sa loaderom koji treba da se vrti. Zato se čitanje izvršava kao Task, a nastavak se vraća na sinhronizacioni kontekst forme, jer se samo odatle dugmad smeju ponovo omogućiti.",
          },
          {
            title: "Lista se šalje servisu",
            body: "Klijent poziva WCF servis preko HTTP-a. Zbog količine podataka obe strane su morale drugačije da se konfigurišu: limiti bafera su podignuti na najveću vrednost koju int može da primi, a režim prenosa je prebačen sa buffered na streamed, pa se u baferu drži samo zaglavlje poruke, a ne cela lista fajlova. Tajmaut je deset minuta na obe strane.",
          },
          {
            title: "Servis šifruje, fajl po fajl",
            body: "Izabrani algoritam dobija listu, ključ i, za AES, inicijalizacioni vektor. RC6 i XXTEA rade samo sa celim blokovima, pa svaki dopunjava niz bajtova do veličine bloka i upisuje originalnu dužinu u prva četiri bajta. Tako dešifrovanje zna tačno koliko dopune da odbaci, umesto da pogađa gde se fajl završava.",
          },
          {
            title: "Heš na oba kraja",
            body: "Pored svakog fajla nastaje tekstualni fajl sa četiri SHA-512 vrednosti: pre šifrovanja, posle šifrovanja, pre dešifrovanja i posle dešifrovanja. Važne su prva i poslednja, i moraju biti identične. Na tome se zasniva provera integriteta, i svako može da je ponovi otvaranjem tog fajla.",
          },
        ],

        features: [
          {
            title: "Ceo folder odjednom",
            body: "Sa svim podfolderima, do bilo koje dubine. Izlazna struktura foldera prati ulaznu, a računa se iz putanje svakog fajla u odnosu na koreni folder, a ne praćenjem rekurzije.",
          },
          {
            title: "Tri algoritma, jedna forma",
            body: "AES sa ključem od 32 znaka i IV od 16 znakova, RC6 i XXTEA sa ključem od 16 znakova. Svaki algoritam ima svoj prozor, a svako polje se validira pre nego što se išta upiše.",
          },
          {
            title: "Dokaz da je fajl isti",
            body: "SHA-512 originalnog sadržaja pre šifrovanja poredi se sa SHA-512 sadržaja posle dešifrovanja. Ako su jednaki, ništa nije izgubljeno.",
          },
          {
            title: "Sekvencijalno ili paralelno",
            body: "Oba režima postoje, a bira se jednim checkboxom. U paralelnom režimu lista fajlova se obrađuje u paralelnoj petlji, a pošto nijedan fajl ne zavisi od drugog, ništa ne mora da se zaključava ni spaja. Koliko to vredi, pokazuju rezultati ispod.",
          },
          {
            title: "Progress bar koji prati stvarni posao",
            body: "Dok servis radi, napreduje prema ukupnom broju bajtova, a kada se poziv vrati, cancellation token ga odmah dopuni do kraja. Tako se završava tačno kada i posao.",
          },
          {
            title: "Pregled fajlova pre početka",
            body: "Stablo svih učitanih fajlova, potpuno otvoreno, da se pre početka vidi šta će biti šifrovano.",
          },
        ],

        dataset: [],

        results: {
          columns: ["Režim", "Fajlova", "Šifrovanje (s)", "Dešifrovanje (s)"],
          rows: ["Sekvencijalno", "Paralelno"],
          notes: [
            "Istih 150 fajlova, isti RC6 ključ i isti izlazni folderi, jednom u svakom režimu. Paralelno šifrovanje je trajalo 44,16 sekundi umesto 68,91, a dešifrovanje 40,39 umesto 70,13, za više od trećine kraće u oba smera.",
            "Dobitak dolazi od toga što su fajlovi nezavisni: paralelnoj petlji ne trebaju ni zaključavanje ni redosled, pa nijedan fajl ne čeka prethodni.",
          ],
        },

        takeaway: [
          "Poenta projekta je bila da dva od tri algoritma napišem sam, a ne da ih pozovem iz biblioteke. To su kratki algoritmi u kojima je skoro svaka linija bitna: u kom smeru ide rotacija, gde se čuva originalna dužina, i to da XXTEA zahteva da se aritmetika pri prekoračenju prelije, a ne da baci grešku. Heševi koji se poklapaju dokazuju da je sve tačno, bajt po bajt.",
          "Druga polovina je podela na klijent i servis. Kriptografija radi u servisu, a ne u procesu koji iscrtava prozor, i ista tri algoritma može da koristi svako ko može da pozove taj servis.",
        ],

        reels: [],
        screens: [],
      },

      networkTrafficAnalyzer: {
        title: "Network Traffic Analyzer",
        tagline: "Snimak mrežnog saobraćaja učitan jednom, a svaki paket u njemu proveren na dvanaest protokola.",
        description:
          "Seminarski rad o analizi mrežnog saobraćaja, uz desktop aplikaciju za demonstraciju. Aplikacija otvara .pcapng snimak preko Pyshark-a, prolazi kroz svaki paket sloj po sloj i izvlači podatke svakog protokola - HTTP zaglavlja, DNS upite, TCP flagove, FTP kredencijale - u stablo koje se otvara, uz grafikon raspodele protokola.",
        metaTitle: "Network Traffic Analyzer - Vuk Cvetković",
        metaDescription:
          "Projekat iz seminarskog rada u Python-u: Tkinter aplikacija koja čita .pcapng snimke kroz Pyshark, izvlači dvanaest protokola po paketu i prikazuje raspodelu protokola.",
        context: "Seminarski rad, Elektronski fakultet u Nišu",
        domain: "Analiza snimljenog mrežnog saobraćaja",

        flow: {
          entry: "Snimak u .pcapng formatu",
          entryLabel: "",
          core: "Pyshark, preko Wireshark-ovog tshark-a",
          branches: [
            { title: "Aplikativni protokoli", badge: "HTTP, HTTPS, DNS, FTP, SMTP" },
            { title: "Transport i kontrola", badge: "TCP, UDP, ICMP, ARP" },
            { title: "Adresiranje", badge: "IP, Ethernet" },
          ],
          exit: "Po jedan red za svaki paket",
          exitLabel: "",
          exitNote: "Otvara se u stablo i ulazi u grafikone",
        },

        overview: [
          "Rad obrađuje kako se analizira mrežni saobraćaj i zašto je PCAP postao standardni format za to. Aplikacija to primenjuje u praksi: otvori se snimak, a ona pokaže šta svaki paket nosi, protokol po protokol.",
          "Ispod svega radi Wireshark: Pyshark pokreće njegov tshark, i zato parser razume toliko protokola. Aplikacija nad tim proverava svaki paket po istom skupu pravila i sve rezultate slaže na jedno mesto, što je korisno kada se nešto traži, a još se ne zna u kom je paketu.",
        ],

        steps: [
          {
            title: "Snimak se čita jednom",
            body: "Dijalog prima .pcapng ili .pcap, Pyshark ga otvara i svi paketi se učitaju u listu u memoriji pre nego što se fajl zatvori. Fajl se posle toga više ne čita, pa su filteri brzi: izvršavaju se nad listom, bez ponovnog parsiranja snimka.",
          },
          {
            title: "Svaki paket se čita sloj po sloj",
            body: "Imena protokola se uzimaju iz slojeva samog paketa, a ne iz neke tabele, pa paket pokazuje ono što stvarno sadrži, a statistika na kraju broji stvarne slojeve. Zatim se redom izvršava dvanaest ekstraktora, i svaki prvo proveri da li je njegov protokol prisutan.",
          },
          {
            title: "Svaki ekstraktor proverava pre čitanja",
            body: "Ako paket nema neko polje, to nije greška nego normalan slučaj, pa svaki ekstraktor proveri da li atribut postoji i preskoči ono čega nema. Zato stablo nije ujednačeno: jedan HTTP paket ima desetak polja, sledeći dva, i oba su ispravna.",
          },
          {
            title: "Ono što ide kao čist tekst, tako se i prikazuje",
            body: "HTTP Basic kredencijali su samo base64, bez šifrovanja, pa ih ekstraktor dekodira. FTP šalje korisničko ime i lozinku kao običan tekst, pa se i oni prikažu. To je demonstracija koja je radu trebala: umesto tvrdnje da su ti protokoli nesigurni, dekodirana lozinka stoji u stablu.",
          },
          {
            title: "Rezultati u stablu i na grafikonima",
            body: "Svaki paket postaje jedan red - vreme, izvorna i odredišna IP adresa, dužina, lista protokola - koji se otvara u čvor za svaki protokol i list za svako polje. Isti prolaz vraća i broj pojavljivanja svakog protokola, koji Matplotlib crta kao kružni i stubičasti grafikon, direktno u prozoru.",
          },
        ],

        features: [
          {
            title: "Dvanaest protokola za svaki paket",
            body: "HTTP, HTTPS, DNS, FTP, SMTP, ARP, ICMP, IP, Ethernet, TCP, UDP i FPP, svaki sa svojim ekstraktorom i svojim skupom polja.",
          },
          {
            title: "Filteri po pet kriterijuma",
            body: "Opseg datuma i vremena, izvorna IP adresa, odredišna IP adresa i lista protokola razdvojena zapetama. Prazno vreme znači ceo dan, od 00:00:00 do 23:59:59.",
          },
          {
            title: "Stablo umesto zida teksta",
            body: "Paket, pa protokol, pa polje, a svaki nivo se otvara tek na klik, pa i snimak sa hiljadama paketa ostaje pregledan.",
          },
          {
            title: "Raspodela protokola na prvi pogled",
            body: "Kružni grafikon za udeo i stubičasti grafikon za broj, ponovo iscrtani posle svakog filtera, pa se vidi šta je filter izbacio.",
          },
          {
            title: "Kredencijali u čistom tekstu",
            body: "Dekodirani HTTP Basic kredencijali i FTP korisnička imena i lozinke, što je najkraći argument protiv toga da se ti protokoli koriste bez šifrovanja.",
          },
          {
            title: "Oba PCAP formata",
            body: "Dijalog prima .pcapng i .pcap. Noviji format nosi više metapodataka i više interfejsa, a čita se kroz isti kod.",
          },
        ],

        dataset: [],

        results: {
          columns: [],
          rows: [],
          notes: [],
        },

        takeaway: [
          "Aplikacija radi sa bilo kojim snimkom zato što nijedno polje ne podrazumeva. Paket ne garantuje koja polja nosi, pa je svako čitanje zaštićeno, a polje koje nedostaje je normalan slučaj, ne greška. U dvanaest zasebno napisanih ekstraktora to je svuda eksplicitno, pa snimak sa dva paketa i snimak sa dve hiljade prolaze kroz isti kod, bez ijednog posebnog slučaja.",
          "Zato što se snimak čita samo jednom, sve ostalo radi odmah. Svaki filter, svako prebrojavanje i svaki novi grafikon rade nad listom koja je već u memoriji, pa promena datuma ili IP adrese odmah daje novi prikaz, bez ponovnog čitanja fajla.",
        ],

        reels: [],
        screens: [],
      },

      easyBreathe: {
        title: "Easy Breathe",
        tagline: "Javna merenja polena u Srbiji, svedena na ona koja su važna jednom korisniku.",
        description:
          "Mobilna aplikacija nad otvorenim podacima države. Agencija za zaštitu životne sredine objavljuje merenja polena sa stanica širom Srbije, a aplikacija ih po rasporedu kopira u svoju bazu i filtrira po alergenima koje je korisnik izabrao, u radijusu koji je sam podesio. Rezultat prikazuje na mapi, po nivou koncentracije i kao push notifikaciju kada nivo poraste.",
        metaTitle: "Easy Breathe - Vuk Cvetković",
        metaDescription:
          "React Native i Expo aplikacija nad NestJS API-jem: otvoreni podaci o polenu u Srbiji, preuzeti po rasporedu i filtrirani po lokaciji, radijusu i alergenima koje korisnik izabere.",
        context: "Seminarski rad o sistemima e-uprave, Elektronski fakultet u Nišu",
        domain: "Otvoreni podaci države, polen i alergeni",

        flow: {
          entry: "Pet endpointa otvorenih podataka",
          entryLabel: "",
          core: "Seedovanje po rasporedu",
          branches: [
            { title: "Mesečno", badge: "Alergeni, tipovi, lokacije" },
            { title: "Svakog sata, od 9 do 12", badge: "Poleni, koncentracije" },
          ],
          exit: "Jedna baza, bez duplikata",
          exitLabel: "",
          exitNote: "Svedena na radijus, dan i vaše alergene",
        },

        overview: [
          "Javni podaci postoje i dobri su: Agencija za zaštitu životne sredine svakog dana objavljuje merenja polena sa mernih stanica širom Srbije, kao otvoreni API bez ključa i bez ograničenja. Ali čoveku alergičnom na ambroziju ne kažu da li je danas loš dan tamo gde se nalazi. Aplikacija postoji da bi to rešila.",
          "Zato je posao podeljen na dva dela. API po rasporedu kopira otvorene podatke u svoju bazu, jer telefon ne treba da prolazi kroz stotine hiljada merenja iz cele zemlje da bi odgovorio na lokalno pitanje. Aplikacija zatim nad tom kopijom postavlja jedno pitanje - šta od onoga na šta sam alergičan ima u vazduhu oko mene - i odgovara na mapi, u četiri nivoa i notifikacijom.",
        ],

        steps: [
          {
            title: "Podaci se preuzimaju u dva ritma",
            body: "Pet endpointa se ne menja istom brzinom, pa se ni ne preuzimaju istom brzinom. Alergeni, tipovi alergena i lokacije preuzimaju se prvog u mesecu u devet časova. Poleni i koncentracije, koji se stvarno menjaju, preuzimaju se svakog sata od devet do podne, kada se objavljuju dnevna merenja.",
          },
          {
            title: "Seedovanje može bezbedno da se ponovi",
            body: "Svaki seeder prvo proveri koje id-jeve već ima i ubaci samo nove. Tako satni job koji ne nađe ništa novo ne upiše ništa, isto pokretanje može da se ponovi bez dupliranja merenja, a period koji se traži ide nedelju dana unazad, pa se uhvate i merenja objavljena nekoliko dana nakon što su izmerena.",
          },
          {
            title: "Od lokacije i radijusa do liste stanica",
            body: "Koordinate korisnika i izabrani radijus u kilometrima idu u MongoDB geoprostorni upit, a radijus se prvo deli poluprečnikom Zemlje, jer ga upit očekuje u radijanima. Rezultat su sve merne stanice dovoljno blizu korisnika.",
          },
          {
            title: "Od stanica i datuma do relevantnih merenja",
            body: "Id-jevi tih stanica i današnji datum izdvajaju dnevne zapise o polenu, a svaki zapis sadrži id-jeve koncentracija izmerenih uz njega. Te koncentracije se zatim učitaju i filtriraju po alergenima koje je korisnik izabrao, pa odgovor sadrži samo merenja koja su i blizu i relevantna.",
          },
          {
            title: "Svako merenje dobija nivo i mesto",
            body: "Sam broj ne govori mnogo, pa se svaka koncentracija poredi sa objavljenim granicama za taj alergen i dobija nivo Low, Normal, High ili Very high. Uz merenje se zatim dodaju alergen i stanica, i to se prikazuje na markeru na mapi i u detaljnom prikazu.",
          },
        ],

        features: [
          {
            title: "Izaberite svoje alergene",
            body: "Objavljeno ih je tridesetak, a na profilu se biraju iz liste sa višestrukim izborom. Sve ostalo - mapa, nivoi, notifikacije - prati taj izbor.",
          },
          {
            title: "Vaš radijus, vaš interval",
            body: "Radijus pretrage u kilometrima i na koliko sati se proverava, oba se podešavaju na profilu. Kraći interval znači svežija upozorenja, a duži štedi bateriju.",
          },
          {
            title: "Pregledna mapa",
            body: "Markeri na mernim stanicama u blizini, obojeni po nivou. Klik na marker prikazuje koji su vaši alergeni tu izmereni i koliki je nivo svakog.",
          },
          {
            title: "Četiri nivoa, sa brojevima",
            body: "Low, Normal, High i Very high, svaki sa brojem alergena u blizini na tom nivou. Klik na nivo otvara listu, a klik na stavku prikazuje stanicu, opis i izmerenu vrednost.",
          },
          {
            title: "Notifikacija kada poraste",
            body: "Push notifikacija i poruka u aplikaciji kada neki od izabranih alergena dostigne visoku koncentraciju u blizini, pa aplikacija radi svoj posao i kada nije otvorena.",
          },
          {
            title: "Jednostavni nalozi",
            body: "Registracija i prijava mejlom, a profil čuva alergene, radijus i interval, pa podešavanja idu uz nalog, a ne uz telefon.",
          },
        ],

        dataset: [],

        results: {
          columns: [],
          rows: [],
          notes: [],
        },

        takeaway: [
          "Glavna lekcija je da otvoreni podaci nisu isto što i upotrebljivi podaci. Pet endpointa koji se povezuju preko id-jeva, podaci za celu zemlju i nikakva mogućnost geografskog upita znače da je sva vrednost u kopiranju i spajanju podataka. Najviše inženjerskog posla je bilo u odlukama šta kopirati, koliko često i kako da dvostruko kopiranje ništa ne pokvari.",
          "Druga lekcija je da odgovor mora da stigne sam. Čovek sa alergijom ne otvara aplikaciju da proveri - želi da bude obavešten, u radijusu i intervalu koje jednom podesi. Push notifikacije i backend koji radi po rasporedu pretvaraju javne podatke u upozorenje koje stigne baš onog dana kada je potrebno.",
        ],

        reels: [],
        screens: [],
      },
    },
  },

  games: {
    label: "Igre",
    all: "Sve igre",

    /** The colon is doing grammatical work here: the date Intl prints is
     *  nominative, and "Napravljeno" running into it would want the genitive.
     *  See the note in en.ts. */
    built: "Napravljeno:",

    sound: "Zvuk",

    /** Left in English on purpose: "uživo" says live *play*, not released. See
     *  the note in en.ts. */
    status: {
      live: "Live",
      beta: "Beta",
    },

    index: {
      metaTitle: "Igre - Vuk Cvetković",
      metaDescription:
        "Igre u pretraživaču koje je napravio Vuk Cvetković: 2048, Minolovac, Memorija u dvanaest nivoa, Potapanje brodova protiv četiri protivnika, igra u kojoj se planete spajaju u veće, kocka u 3D od 2×2 do 5×5 i četiri u nizu protiv velemajstora. Svaka ima svoju stranicu.",
      heading: "Igre",
      intro:
        "Igre koje vredi igrati više puta. Svaka ima svoju stranicu, a ispod igre i tekst o tome kako je napravljena, za one koje to zanima.",
    },

    items: {
      twentyFortyEight: {
        name: "2048",

        /** One line, for the card on the index. */
        tagline:
          "Pomerite tablu i sve pločice klize do kraja. Dve pločice sa istim brojem spajaju se u jednu duplo veću, sve do 2048.",

        metaDescription:
          "Igra sa pločicama: pomerajte tablu, spajajte iste brojeve i stignite do pločice 2048.",
        lead: "Pomerite tablu u bilo kom smeru i sve pločice klize do kraja. Dve pločice sa istim brojem spajaju se u jednu duplo veću, a cilj je da napravite pločicu 2048.",

        score: "Rezultat",
        best: "Najbolje",
        highest: "Najveća pločica",
        newGame: "Nova igra",
        undo: "Poništi",
        hint: "Strelice ili WASD, a na telefonu prevlačenje.",

        won: {
          title: "2048",
          body: "Pločica 2048 je na tabli. Ne morate tu da stanete - igra traje dok god ima poteza.",
          keepGoing: "Nastavi",
        },

        over: {
          title: "Nema više poteza",
          body: "Tabla je puna i nijedne dve susedne pločice nisu iste. Ako je presudio poslednji potez, i dalje možete da ga poništite.",
          restart: "Igraj ponovo",
        },

        how: {
          label: "Kako se igra",
          items: [
            {
              title: "Pomera se cela tabla",
              description:
                "Strelice ili WASD na tastaturi, prevlačenje u bilo kom smeru na telefonu. Svaka pločica u jednom potezu ide do kraja, a ne samo jedno polje.",
            },
            {
              title: "Isti brojevi se spajaju",
              description:
                "Dve pločice sa istim brojem postaju jedna duplo veća. Pločica koja se upravo spojila ne može ponovo u istom potezu, pa red od četiri dvojke daje dve četvorke, a ne jednu osmicu.",
            },
            {
              title: "Nova pločica posle svakog poteza",
              description:
                "Pojavljuje se na slobodnom polju i u devet od deset slučajeva je dvojka. Pomeranje koje ništa ne promeni ne računa se kao potez, pa se tada ne pojavljuje nova pločica i ništa ne gubite ako probate.",
            },
            {
              title: "Izaberite ugao i ostanite u njemu",
              description:
                "Držite najveću pločicu u jednom uglu i nikad ne pomerajte tablu od njega. Najveći deo igre je izbegavanje poteza koji je izvlači iz ugla.",
            },
          ],
        },

        close: {
          label: "Kako je napravljeno",
          paragraphs: [
            "Bez canvasa i bez biblioteke za igre. Pločica je element sa dva CSS custom property-ja, pozicija joj je translate izračunat u odnosu na njenu veličinu, a klizanje pretraživač radi kroz compositing. Zato je animacija glatka: potez menja samo transform, pa ništa ne prolazi kroz layout.",
            "Drugi deo je da svaka pločica zadržava isti element dok postoji. Tabla se nikad ne iscrtava ispočetka iz stanja - potez samo menja brojeve na elementima koji već postoje, pa se vidi kako pločica putuje, umesto da nestane i pojavi se na drugom mestu.",
            "Brojevi su običan tekst, pa su oštri kao i ostatak stranice i prate veličinu fonta koju je čitalac podesio. Boje su tokeni iz istog CSS fajla kao i sve ostalo, pa tabla prati prekidač teme u zaglavlju.",
            "Tastatura, prevlačenje prstom i prevlačenje mišem idu kroz istu funkciju, pa uvek rade isto. Strelice pomeraju tablu samo dok je tabla na ekranu, a potez napravljen pre nego što se prethodni završio čeka svoj red umesto da se izgubi, pa brzo igranje nikad ne košta potez.",
          ],
        },
      },

      minesweeper: {
        name: "Minolovac",

        tagline:
          "Otvorite sva polja koja nisu mine. Svaki broj pokazuje koliko mina ga okružuje, a ostalo se zaključuje iz toga.",

        metaDescription:
          "Minolovac u pretraživaču, na početničkoj, srednjoj i ekspertskoj tabli, sa prvim klikom koji je uvek siguran.",
        lead: "Otvorite sva polja koja nisu mine. Broj pokazuje koliko od osam susednih polja krije minu, a sve ostalo se zaključuje iz toga. Tri table, u veličinama iz originalne igre, i prvi klik koji je uvek siguran.",

        boards: "Tabla",
        levels: {
          beginner: "Početnik",
          intermediate: "Srednji",
          expert: "Ekspert",
        },

        mines: "Mine",
        time: "Vreme",
        best: "Najbolje",
        newGame: "Nova igra",
        flagMode: "Zastavice",
        hint: "Klik otvara polje, desni klik ili F postavlja zastavicu, a na telefonu dug pritisak. Klik ili srednji klik na završen broj otvara sva preostala polja oko njega.",

        gridLabel: "Minsko polje",
        cells: {
          hidden: "Zatvoreno",
          flagged: "Zastavica",
          mine: "Mina",
          empty: "Prazno",
          wrong: "Pogrešna zastavica",
        },

        won: {
          title: "Očišćeno",
          body: "Sva polja bez mina su otvorena.",
          record: "Novi najbolji rezultat za ovu tablu.",
          again: "Igraj ponovo",
        },

        lost: {
          title: "Mina",
          body: "Tabla je prikazana onakva kakva je bila. Pogrešne zastavice su označene, i tu je obično bila greška u zaključivanju.",
          again: "Pokušaj ponovo",
        },

        how: {
          label: "Kako se igra",
          items: [
            {
              title: "Prvi klik je siguran",
              description:
                "Mine se postavljaju tek posle prvog klika, dalje od mesta na koje ste kliknuli, pa je prvi potez siguran i uvek otvori slobodan prostor. Počnite bilo gde.",
            },
            {
              title: "Broj pokazuje susedne mine",
              description:
                "To je broj mina u osam polja oko njega. Polje bez ijedne mine u okolini otvara celu oblast odjednom.",
            },
            {
              title: "Označite ono što ste zaključili",
              description:
                "Desni klik na računaru, F na tastaturi, dug pritisak na telefonu. Dug pritisak samo postavlja zastavicu, pa je ne možete slučajno skloniti odmah posle - za to služi režim zastavica, koji vam ionako treba kad ih postavljate više zaredom. Brojač pokazuje broj mina umanjen za broj zastavica.",
            },
            {
              title: "Kliknite na završen broj",
              description:
                "Kad broj ima oko sebe onoliko zastavica koliko pokazuje, klik na njega otvara sva preostala polja oko njega, a isto radi i srednji klik. Ako držite taster, polja koja bi se otvorila utisnu se, pa ih vidite pre nego što se odlučite. Odatle dolazi brzina u ovoj igri, a većina igrača to nikad ne otkrije.",
            },
          ],
        },

        close: {
          label: "Kako je napravljeno",
          paragraphs: [
            "Bez canvasa i bez biblioteke za igre, a za razliku od igre 2048 ovde ništa ne klizi. Nema petlje i ništa se ne kreće preko table: polje je dugme koje menja stanje ili ne, a ekspertska tabla ima četiristo osamdeset takvih. Sve što igra troši je promena klase na elementu.",
            "Mine se postavljaju na prvi klik, a ne na početku, tako da zaobiđu pritisnuto polje i osam oko njega. Tabla podeljena unapred mora ili da dozvoli da se prvim potezom izgubi, što je bacanje novčića, a ne igra, ili da se deli ponovo dok to ne prestane, čime se neprimetno menjaju šanse na ostatku table. Kasno postavljanje daje poštenu tablu i prvi potez koji uvek otvori oblast.",
            "Otvaranje oblasti koristi red, a ne rekurziju, koju bi telefon na četiristo nivoa dubine s pravom odbio. Taj red usput daje i tajming animacije: krug u kom je polje pronađeno govori koliko je daleko od klika, pa svako polje čeka toliko koraka pre otvaranja. Oblast se tako otvara talasom od mesta klika, umesto da se cela tabla promeni odjednom, a to košta jedan custom property i jedno kašnjenje.",
            "Tabla je prava mreža: redovi, polja, broj redova i kolona, i samo jedno polje u redosledu tabulatora, pa se po njoj kreće strelicama umesto tasterom Tab. Igra 2048 mora da bude sakrivena od čitača ekrana i opisana kroz live region, jer šesnaest pločica koje se menjaju na svaki taster ne mogu da se pročitaju. Minsko polje je tabela koja miruje i čeka, a upravo za to mreža i postoji.",
          ],
        },
      },

      memory: {
        name: "Memorija",

        tagline:
          "Okrenite dve kartice i zapamtite šta je bilo ispod njih. Dvanaest nivoa, od četiri kartice do šezdeset, i veća tabla svaki put kad pređete nivo.",

        metaDescription:
          "Memorija u pretraživaču: dvanaest nivoa od četiri kartice do šezdeset, do tri zvezdice po tabli i slobodna igra sa svim tablama otvorenim od početka.",
        lead: "Okrećite po dve kartice i pronađite svaki par. Dvanaest nivoa, svaka tabla veća od prethodne, od četiri kartice do šezdeset, sa trideset različitih sličica. Pređite nivo da otvorite sledeći, ili u slobodnoj igri idite pravo na bilo koju veličinu.",

        modes: "Režim",
        modeNames: {
          campaign: "Nivoi",
          free: "Slobodna igra",
        },

        boards: "Izaberite nivo",
        level: "Nivo",

        /** Three phrases rather than a number and a noun, because "dve
         *  zvezdice" and "pet zvezdica" are different plurals. See en.ts. */
        locked: "Zaključan",
        open: "Još nije pređen",
        stars: ["Jedna zvezdica", "Dve zvezdice", "Tri zvezdice"],

        moves: "Potezi",
        time: "Vreme",
        best: "Najmanje poteza",
        goal: "Zvezdice",
        newGame: "Nova igra",
        hint: "Kliknite na karticu da je okrenete, pa na još jednu. Par ostaje okrenut, a sve ostalo se vraća. Strelicama se krećete po stolu, a Enter okreće karticu.",

        gridLabel: "Kartice",
        cells: {
          hidden: "Zatvorena",
          matched: "{name}, par pronađen",
        },

        messages: {
          pair: "{name}. Par.",
          miss: "{name}. Nije par.",
        },

        pictures: {
          apple: "Jabuka",
          cherries: "Trešnje",
          lemon: "Limun",
          strawberry: "Jagoda",
          watermelon: "Lubenica",
          pear: "Kruška",
          grapes: "Grožđe",
          orange: "Pomorandža",
          banana: "Banana",
          pineapple: "Ananas",
          sun: "Sunce",
          moon: "Mesec",
          cloud: "Olujni oblak",
          rainbow: "Duga",
          snowflake: "Pahulja",
          leaf: "Javorov list",
          tulip: "Lala",
          mushroom: "Pečurka",
          cactus: "Kaktus",
          tree: "Bor",
          rocket: "Raketa",
          balloon: "Balon",
          anchor: "Sidro",
          key: "Ključ",
          crown: "Kruna",
          heart: "Srce",
          star: "Zvezda",
          gem: "Dijamant",
          bell: "Zvono",
          umbrella: "Kišobran",
        },

        won: {
          title: "Svi parovi pronađeni",
          record: "Manje poteza nego ikad na ovom nivou.",
          final: "To je bio poslednji nivo. Ostalo je još samo da osvojite tri zvezdice na svih dvanaest.",
          next: "Sledeći nivo",
          bigger: "Sledeća tabla",
          again: "Igraj ponovo",
        },

        how: {
          label: "Kako se igra",
          items: [
            {
              title: "Dve kartice po potezu",
              description:
                "Kliknite na karticu da je okrenete, pa na drugu. Ako se sličice poklope, obe ostaju okrenute. Ako ne, ostaju otvorene taman toliko da ih zapamtite i onda se zatvaraju, a klik na sledeću karticu ih zatvara odmah.",
            },
            {
              title: "Svaki potez se broji",
              description:
                "Dve kartice su jedan potez, bio par ili ne. Tri zvezdice dobijate ako tablu pređete otprilike jednako brzo kao igrač sa savršenim pamćenjem, dve ako vam treba do pola više poteza, a jednu za to što ste stigli do kraja. Zvezdice za koje igrate gase se kako prelazite svaku granicu.",
            },
            {
              title: "Dvanaest nivoa, svaki veći",
              description:
                "Od dva puta dva do deset puta šest. Pređen nivo otvara sledeći, a za svaki se pamti najmanji broj poteza. Prvih pet nivoa koristi samo jedan deo špila, voće, prirodu ili predmete, a od šestog su u igri svih trideset sličica.",
            },
            {
              title: "Ili preskočite napred",
              description:
                "Slobodna igra otvara sve table odjednom, bez zvezdica i bez zaključavanja. Isti špil i ista pravila, za kad odmah hoćete najveći sto.",
            },
          ],
        },

        close: {
          label: "Kako je napravljeno",
          paragraphs: [
            "Bez canvasa i bez biblioteke za igre, kao i ostale. Kartica je dugme sa dve strane, a okretanje je jedna tranzicija na jednom svojstvu: sloj sa obe strane rotira se za pola kruga oko vertikalne ose, svaka strana sakriva svoju poleđinu, a pretraživač prikazuje onu koja je okrenuta ka vama. Okret ode nekoliko stepeni preko i vrati se, pa kartica deluje kao da ima težinu, a ne kao kvadrat koji se vrti. Svaka kartica ima svoju perspektivu, srazmernu veličini, pa se kartice na najmanjoj i na najvećoj tabli okreću kroz istu dubinu.",
            "Trideset sličica je nacrtano, a ne preuzeto: jedan sprite u stranici, jedan simbol po sličici, a svako lice kartice je referenca na jedan od njih. Svaka je u tri tona iste boje, osnovnom, svetlijem na strani svetla i tamnijem na strani senke, na sopstvenoj podlozi. Sličice zadržavaju boje u obe teme, a samo podloge prate stranicu, pa jabuka zapamćena u svetloj temi izgleda isto i u tamnoj. Zvukovi se prave na isti način, u pretraživaču, od nekoliko oscilatora i kratkog šuma kroz filter, pa na stranici nema nijednog audio fajla.",
            "Kartica ne zna šta je dok se ne okrene. Zatvorene kartice u stranici ne sadrže nijedan odgovor: lice svake kartice je prazno, a sličica se upisuje tek u trenutku okretanja. Špil se meša jednom po tabli i čuva se unutar igre, gde ga stranica ne može pročitati.",
            "Granice za zvezdice su izmerene, a ne izmišljene. Simulirani igrač sa savršenim pamćenjem, koji nikad ne okreće već viđenu karticu osim kad njome zatvara par, odigrao je dvesta hiljada partija na svakoj tabli, a tri zvezdice su broj poteza koji mu je bio dovoljan u devet partija od deset. Prosek mu je bio 1,61 poteza po paru, što je poznat rezultat za ovu igru, i time je simulacija i proverena.",
            "Tabla uvek staje na ekran, jer se tabla koju treba skrolovati ne vidi cela. Na telefonu u uspravnom položaju tabla se okreće za četvrtinu, deset kartica u redu postaje šest, a nijedna kartica ne menja mesto: mreža se puni po kolonama umesto po redovima, strelice zamene ose, a čitač ekrana i dalje prolazi kroz istu tabelu.",
          ],
        },
      },

      accretion: {
        name: "Akrecija",

        tagline:
          "Pustite nebesko telo na drugo. Dva ista se spajaju u sledeće po redu, od Meseca sve do Sunca.",

        metaDescription:
          "Igra spajanja u pretraživaču: puštajte nebeska tela, a dva ista postaju sledeće po redu, od Meseca do Sunca.",
        lead: "Pustite nebesko telo da padne. Dva ista se spajaju u sledeće po redu, od Meseca preko planeta do Sunca, a prostor se puni, bili vi spremni ili ne.",

        score: "Rezultat",
        best: "Najbolje",
        next: "Sledeće",
        newGame: "Nova igra",
        hint: "Pomerajte da nanišanite i kliknite da pustite. Strelice za nišanjenje, razmak za puštanje.",
        sequence: "Niz, od najmanjeg do najvećeg",

        planets: [
          "Mesec",
          "Merkur",
          "Mars",
          "Venera",
          "Zemlja",
          "Neptun",
          "Uran",
          "Saturn",
          "Jupiter",
          "Sunce",
        ],

        over: {
          title: "Nema više mesta",
          body: "Neko telo je predugo iznad linije. Ovde nema plafona, samo linija, a telo koje se zaustavi iznad nje nema kuda dalje.",
          restart: "Igraj ponovo",
        },

        how: {
          label: "Kako se igra",
          items: [
            {
              title: "Nanišanite pa pustite",
              description:
                "Pomerajte telo po vrhu da ga poravnate i kliknite da ga pustite. Stiže samo pet najmanjih, pa sve veće od Zemlje mora da se napravi spajanjem.",
            },
            {
              title: "Dva ista se dodirnu i spoje",
              description:
                "Ne moraju da se pritiskaju ni da se drže: čim se dva ista tela smire jedno uz drugo, postaju sledeće po redu, a ako novo telo završi pored istog takvog, spajanje se nastavlja lančano.",
            },
            {
              title: "Gradite u širinu, a ne u visinu",
              description:
                "Telo pušteno na visoku gomilu se otkotrlja i ne završi tamo gde ste nišanili. Najveći deo igre je držati veća tela pri dnu, jer ona nemaju kuda dalje.",
            },
            {
              title: "Linija je odlaganje, a ne zid",
              description:
                "Ništa ne sprečava telo da pređe iznad nje. Kraj je tek kada neko telo tamo sleti i posle pola sekunde još uvek stoji gore, pa se kratak skok preživi, a Jupiter koji se tu smirio ne.",
            },
          ],
        },

        close: {
          label: "Kako je napravljeno",
          paragraphs: [
            "Bez canvasa, bez biblioteke za fiziku i bez ijedne zavisnosti. Telo je div sa border-radius-om, boja mu je gradijent iz istog CSS fajla kao ostatak stranice, a svaki frejm upisuje po jedan transform na svako telo. Zato se planete skaliraju sa stranicom, ostaju oštre na svakom zumu i ne traže nijedan dodatni zahtev. Univerzalni fizički engine bi sam bio pet puta teži od cele ove igre.",
            "Solver pravi mnogo malih koraka umesto nekoliko velikih, osam po frejmu. U svakom koraku se svaki kontakt rešava kao kruta opruga sa jakim prigušenjem, tela se pomere, pa se svaki kontakt reši još jednom, kruto, čime se poništi brzina koju je opruga dala. Zato se preklapanje ispravi a da nikad ne pređe u odskok, a gomila koja miruje stoji potpuno mirno. Kontakt se otkriva još dok postoji razmak, pa se planeta koja pada zaustavi tačno na površini na koju pada, umesto da utone i bude izbačena nazad.",
            "Ostatak je zaslužan za to što tela deluju teško, a ne gumeno. Trenje deluje između površina, uključujući i rotaciju, pa telo koje klizi počne da se kotrlja. Jak udar poništi rotaciju sa kojom je telo stiglo, pa planeta koja okrzne drugu stane pored nje umesto da se otkotrlja preko celog polja. Udar se potroši tamo gde se desio i ne prenosi se u sledeći korak, pa veliko telo ne odskače od malog. A planeta koja ostane na samom vrhu druge odmah se skotrlja: takva ravnoteža može biti fizički moguća, ali planeta koja stoji na drugoj kao sneško belić izgleda kao da se zaglavila.",
            "Simulacija radi u sopstvenom prostoru od 1200 puta 1650 jedinica i ne zna u kojoj se veličini prikazuje. Jedan transform na jednom elementu skalira ceo prostor na širinu koju mu stranica da, pa promena veličine prozora menja samo taj broj, a ne poluprečnike, pozicije ni korak simulacije. Svaki frejm crta tela između poslednja dva koraka, pa ekran od 120 Hz dobija novu poziciju pri svakom osvežavanju. Nebo u pozadini se crta samo jednom, pri buildu sajta: trista zvezda kao tačke na nekoliko putanja, magline od fraktalnog šuma i četiri sloja koja se pomeraju različitom brzinom dok nišanite.",
          ],
        },
      },

      battleship: {
        name: "Potapanje brodova",

        tagline:
          "Sakrijte pet brodova i pronađite protivničke pre nego što on pronađe vaše. Četiri protivnika, od onog koji puca nasumično do onog koji računa svaki mogući položaj vaše flote.",

        metaDescription:
          "Potapanje brodova u pretraživaču, protiv četiri protivnika: klasična flota na tabli deset puta deset i protivnik koji broji svaki raspored koji dosadašnji hici još dozvoljavaju.",
        lead: "Sakrijte pet brodova i pronađite protivničke pre nego što on pronađe vaše. Puca se naizmenično, jedan hitac po potezu, a težina igre zavisi samo od protivnika koga izaberete: najslabiji puca tamo gde još nije gađao, a najjači prebroji sve moguće položaje vaše flote i gađa polje koje se pojavljuje u najviše njih.",

        /** Činovi, a ne pridevi: "lako" i "teško" govore kako će proći tebi, a
         *  čin govori ko je s druge strane, a to je ono što se bira. */
        opponents: "Izaberite protivnika",
        levels: {
          sailor: {
            name: "Mornar",
            note: "Puca nasumično. Treba mu oko 95 hitaca da potopi flotu, pa morate baš da se potrudite da izgubite.",
          },
          gunner: {
            name: "Nišandžija",
            note: "Posle pogotka gađa okolna polja. Oko 55 hitaca, i kazniće spor početak.",
          },
          captain: {
            name: "Kapetan",
            note: "Pretražuje tablu sistematski. Oko 50 hitaca, fer borba.",
          },
          admiral: {
            name: "Admiral",
            note: "Oko 45 hitaca, blizu najboljeg što je iko postigao. Računajte da ćete izgubiti.",
          },
        },

        shots: "Hici",
        /** ⚠️ Ne "Najbolje". Broj kod kog manje znači bolje, a pod tom rečju se
         *  čita kao poen gde veće znači bolje. Oznaka nosi i jedinicu i smer. */
        best: "Najmanje hitaca",
        toPlace: "Preostalo",
        rotate: "Okreni",
        shuffle: "Rasporedi",
        start: "Počni",
        newGame: "Nova igra",

        /** Naslov iznad svake table, i ime same mreže. */
        sides: {
          enemy: "Protivničke vode",
          own: "Vaša flota",
        },

        /** Šta polje kaže kad na njemu nema šta da se pročita. */
        cells: {
          water: "Voda",
          ship: "Brod",
          miss: "Promašaj",
          hit: "Pogodak",
          sunk: "Potopljeno",
        },

        ships: ["Nosač aviona", "Bojni brod", "Krstarica", "Podmornica", "Razarač"],

        /**
         * Red ispod table posle hica na nju. `{ship}` se zamenjuje imenom iz
         * liste iznad.
         *
         * ⚠️ Brod je glagolom a ne pridevom: krstarica i podmornica su ženskog
         * roda, a razarač i nosač muškog, pa bi "Potopljen" bilo tačno za dva
         * od pet. "Tone" je isto za sve.
         */
        messages: {
          hit: "Pogodak.",
          miss: "Promašaj.",
          sunk: "{ship} tone.",
          waiting: "Protivnik nišani.",
          ready: "Vaš hitac.",
        },

        setupHint:
          "Flota je već raspoređena. Kliknite na brod da ga uzmete, okrenite ga ako treba, pa kliknite na vodu da ga spustite.",
        hint: "Kliknite na polje u protivničkim vodama da pucate. Strelicama se krećete po tabli, Enter puca, a R okreće brod dok ga postavljate.",

        won: {
          title: "Protivnička flota je potopljena",
          body: "Svih pet brodova je na dnu, a vi ste bili brži.",
          record: "U manje hitaca nego ikad protiv ovog protivnika.",
          again: "Igraj ponovo",
        },

        lost: {
          title: "Vaša flota je potopljena",
          body: "Protivnički brodovi su prikazani tamo gde su bili, da vidite šta ste tražili.",
          again: "Pokušaj ponovo",
        },

        how: {
          label: "Kako se igra",
          items: [
            {
              title: "Rasporedite pet brodova",
              description:
                "Flota se rasporedi sama čim se stranica otvori, pa možete odmah da igrate. Kliknite na brod da ga uzmete, okrenite ga i kliknite na polje da ga spustite. Brodovi smeju da se dodiruju, što je standardno pravilo i protivniku manje otkriva.",
            },
            {
              title: "Po jedan hitac, naizmenično",
              description:
                "Pogodak ne donosi drugi hitac, ni vama ni njemu. Prvi pucate vi, protivnik odgovara i igra je gotova čim su pogođena svih sedamnaest polja jedne flote.",
            },
            {
              title: "Pogodak je trag",
              description:
                "Brod je tu i pruža se u jednom od četiri smera. Dva pogotka u liniji otkrivaju smer, a dok brod ne potone, vredi gađati samo krajeve te linije.",
            },
            {
              title: "Birate protiv koga igrate",
              description:
                "Mornaru treba oko devedeset pet hitaca da potopi flotu, nišandžiji pedeset pet, kapetanu pedeset, a admiralu četrdeset pet. Manje od sedamnaest nije moguće. Rekord se čuva posebno za svakog protivnika, jer pobeda nad jednim nije isto što i pobeda nad drugim.",
            },
          ],
        },

        close: {
          label: "Kako je napravljeno",
          paragraphs: [
            "Bez canvasa i bez biblioteke za igre, kao i ostale. More je mreža dugmadi, a flota je sloj iznad nje: po jedan element za svaki brod, preko svih njegovih polja, sa crtežom unutra. Nosač ima poletnu palubu, komandno ostrvo i oznake, podmornica leži nisko i nema ništa na palubi, a ništa od toga ne bi preživelo sečenje na kvadrate - zato je trup jedan oblik celom dužinom, a ne zaobljeni krajevi zalepljeni na svako polje. Svaki brod je nacrtan dvaput: ceo, sa kupolama, dimnjacima i poletnom palubom, i kao sama silueta. Siluetu koriste kopije naslagane ispod trupa da bi mu dale bok, pa se detalji crtaju jednom po brodu umesto osam puta. Brod okrenut u drugom smeru je isti crtež zarotiran za četvrtinu kruga.",
            "Tabla je nagnuta, a brodovi stoje iznad nje, i to stvarno, a ne samo nacrtano. Tabla je zarotirana u 3D, a flota podignuta duž ose koju ta rotacija ostavlja, pa je trup iznad sopstvene senke i pri okretanju pokazuje bok. Perspektive nema nigde, i to namerno: sa tačkom nedogleda dalja ivica bi bila uža od bliže, a na mreži sa imenovanim poljima kolone moraju da ostanu paralelne. Nacrtan je i sam hitac, kako leti od jednog vašeg broda do polja u koje pada, jer je potez ovde jedna flota koja gađa drugu, a ne oznaka koja se pojavi.",
            "Protivnik ne vidi flotu na koju puca, i to je obezbeđeno strukturom koda, a ne obećanjem u komentaru. Funkcija koja bira polje dobija samo dve stvari: listu sopstvenih hitaca i dužine brodova koji su još na površini. Raspored vaše flote joj uopšte nije dostupan, pa nema ni prilike da ga slučajno iskoristi. Koji je brod potonuo zna se javno, kao kad igrač to kaže naglas, i upravo to protivniku sužava izbor.",
            "Najjači od četvorice ne nagađa. Za svaki brod koji je još na vodi prođe kroz sve položaje koje taj brod može da zauzme, izbaci one koje isključuju promašaji ili potopljeni brodovi, i svakom neotkrivenom polju koje preostali položaji pokrivaju doda po glas. Polje sa najviše glasova je sledeći hitac. Traženje i dovršavanje pogotka su ista računica, a ne dva režima: kad nema otvorenih pogodaka, dobija se poznata raspodela sa vrhom u sredini table, a kad postoji pogodak, otpadaju položaji koji ga ne objašnjavaju i sva težina se skupi oko njega.",
            "Dovršavanje pogotka se obično piše kao red polja koja treba probati, i baš tu ovakvi programi najčešće greše: red mora da se čisti svaki put kad brod potone, kad neki drugi hitac razreši polje iz njega i kad dva broda stoje jedan uz drugi. Ovde se polja za dovršavanje izračunavaju iz table u svakom potezu, pa nema šta da se čuva ni šta da zastari. Četiri protivnika, četrdeset hiljada simuliranih partija protiv nezavisno napisanog branioca, i nijedan nedozvoljen hitac.",
          ],
        },
      },

      cube: {
        /** Not the trade name. See the note in en.ts. */
        name: "Kocka",

        tagline:
          "Promešajte je i složite je ponovo, protiv sata. Četiri kocke od 2×2 do 5×5 i piramida, u pravom 3D, a svaki sloj se okreće prevlačenjem.",

        metaDescription:
          "Kocka u 3D u pretraživaču: 2×2, 3×3, 4×4, 5×5 i piramida, slojevi se okreću prevlačenjem, uz sat i najbolje vreme za svaku.",
        lead: "Promešajte je i složite je ponovo. Prevucite sloj da ga okrenete, a prevucite bilo gde oko slagalice da okrenete celu. Sat kreće sa prvim okretom i staje kad je svaka strana ponovo jedne boje.",

        puzzles: "Izaberite slagalicu",
        cube: "Kocka",
        pyramid: "Piramida",

        time: "Vreme",
        moves: "Potezi",
        best: "Najbolje vreme",
        scramble: "Promešaj",
        undo: "Poništi",

        cue: {
          idle: "Promešajte je da počnete",
          ready: "Sat kreće sa prvim okretom",
        },

        hint: {
          cube: "Prevucite nalepnicu da okrenete njen sloj, a prevucite bilo gde oko kocke da okrenete celu. Na tastaturi U, D, L, R, F i B okreću stranu, sa Shiftom u suprotnom smeru, broj pre slova okreće dublji sloj, a strelice okreću celu kocku. Na 2×2 i 3×3 H prikazuje savet.",
          pyramid: "Prevucite nalepnicu da okrenete njen ugao, a prevucite bilo gde oko piramide da okrenete celu. Na tastaturi U, L, R i B okreću ugao, sa Shiftom u suprotnom smeru, 1 pre slova okreće samo vrh, a strelice okreću celu piramidu. H prikazuje savet.",
        },

        messages: {
          scrambled: "Promešano. Sat kreće sa prvim okretom.",
        },

        /** See the note in en.ts. The layers are in the accusative, since the
         *  sentence is "Okreni {layer} {way}", `{piece}` is drawn as colour
         *  chips, and `left` carries its own colon. */
        advice: {
          button: "Savet",
          step: "Korak {n} od {total}",
          left: "Ostalo poteza u ovom koraku:",
          play: "Odigraj",
          close: "Zatvori savet",
          colours: ["bela", "crvena", "zelena", "žuta", "narandžasta", "plava"],
          move: {
            turn: "Okrenite {layer} {way}.",
            half: "Okrenite {layer} za pola kruga.",
            layers: {
              top: "gornji sloj",
              bottom: "donji sloj",
              left: "levu stranu",
              right: "desnu stranu",
              front: "prednju stranu",
              back: "zadnju stranu",
              middle: "srednji sloj",
              tipTop: "gornji vrh",
              tipLeft: "levi vrh",
              tipRight: "desni vrh",
              tipBack: "zadnji vrh",
              cornerTop: "gornji ugao",
              cornerLeft: "levi ugao",
              cornerRight: "desni ugao",
              cornerBack: "zadnji ugao",
            },
            ways: {
              up: "nagore",
              down: "nadole",
              left: "ulevo",
              right: "udesno",
              clockwise: "u smeru kazaljke na satu",
              anticlockwise: "suprotno od kazaljke na satu",
            },
          },
          stages: {
            cross: {
              title: "Beli krst",
              place:
                "Ovo vodi ivicu {piece} ka beloj strani, između belog centra i centra njene druge boje, a bele ivice koje su već tu ostaju na mestu.",
            },
            corners: {
              title: "Beli uglovi",
              out: "Ugao {piece} je u belom sloju, ali na pogrešnom mestu, pa ga prvo izvlačimo u gornji sloj.",
              align: "Ovo dovodi ugao {piece} tačno iznad njegovog mesta.",
              insert: "Ovaj niz spušta ugao {piece} na mesto, belom stranom dole. Ponavlja se dok ugao ne legne.",
            },
            middle: {
              title: "Srednji sloj",
              out: "Ivica {piece} je u srednjem sloju, ali na pogrešnom mestu, pa je prvo izvlačimo gore.",
              align: "Ovo stavlja ivicu {piece} iznad centra njene boje.",
              right: "Ovaj niz spušta ivicu {piece} u srednji sloj, udesno.",
              left: "Ovaj niz spušta ivicu {piece} u srednji sloj, ulevo.",
            },
            yellowCross: {
              title: "Žuti krst",
              align: "Ovo namešta žuti oblik kako niz traži.",
              alg: "Ovaj niz okreće gornje ivice žutom stranom nagore. Nekad treba dvaput.",
            },
            yellowEdges: {
              title: "Žute ivice",
              align: "Ovo poravnava gornje ivice sa centrima ispod njih.",
              alg: "Ovaj niz menja mesta gornjim ivicama, a donje slojeve ostavlja kakvi su bili.",
            },
            yellowCorners: {
              title: "Žuti uglovi na mesto",
              alg: "Ovaj niz premešta tri gornja ugla u krug, a onaj napred desno ostaje gde jeste.",
            },
            yellowTwist: {
              title: "Okretanje žutih uglova",
              twist:
                "Ovaj niz se ponavlja dok gornji ugao napred desno ne pokaže žutu nagore. Donji slojevi se usput razmeste i na kraju se sami vrate.",
              next: "Ovo dovodi sledeći ugao napred desno.",
              finish: "Poslednji okret, i složeno je.",
            },
            layer: {
              title: "Prvi sloj",
              out: "Ugao {piece} je u belom sloju, ali na pogrešnom mestu, pa ga prvo izvlačimo u gornji sloj.",
              align: "Ovo dovodi ugao {piece} tačno iznad njegovog mesta.",
              insert: "Ovaj niz spušta ugao {piece} na mesto, belom stranom dole. Ponavlja se dok ugao ne legne.",
            },
            orient: {
              title: "Žuto gore",
              align: "Ovo namešta uglove kako niz traži.",
              alg: "Ovaj niz okreće gornje uglove žutom stranom nagore. Nekad treba više puta.",
            },
            permute: {
              title: "Poslednji sloj",
              align: "Ovo priprema zamenu.",
              alg: "Ovaj niz menja mesta gornjim uglovima, a donji sloj ostavlja kakav je bio.",
              finish: "Poslednji okret, i složeno je.",
            },
            tips: {
              title: "Vrhovi",
              place: "Ovo okreće vrh {piece} dok se njegove boje ne poklope sa centrom ispod njega.",
            },
            centres: {
              title: "Centri",
              place: "Ovo okreće ugao zajedno sa vrhom dok se njegove tri boje u sredini ne poklope sa stranama oko njega.",
            },
            edges: {
              title: "Ivice",
              place: "Ovo dovodi ivicu {piece} na mesto, a centri i ivice koji su već složeni ostaju gde jesu.",
            },
          },
        },

        won: {
          title: "Složeno",
          record: "Vaše najbolje vreme na ovoj slagalici.",
          again: "Promešaj ponovo",
          next: "Sledeća slagalica",
          assisted: "Složeno uz savete, pa se ne računa u rekord.",
        },

        how: {
          label: "Kako se igra",
          items: [
            {
              title: "Prevucite sloj",
              description:
                "Uhvatite nalepnicu i povucite je u pravcu u kom hoćete da ide njen red ili kolona. Sloj prati prst i uskoči na mesto kad pustite, a brz potez ga sam dovrši do kraja.",
            },
            {
              title: "Prevucite pored nje da je okrenete",
              description:
                "Prevucite bilo gde van slagalice da okrenete celu i pogledate drugu stranu. Kad pustite, ona se ponovo namesti ispred vas, tako da su tri strane uvek lepo vidljive. Na računaru isto radi i desni taster miša na samoj slagalici.",
            },
            {
              title: "Promešajte, pa pobedite sat",
              description:
                "Dugme Promešaj izmeša slagalicu nasumičnim okretima. Sat kreće sa prvim okretom i staje čim je svaka strana jedne boje, a najbolje vreme se čuva za svaku slagalicu posebno. Poništi vraća poslednji okret. Zapeli ste? Savet pokazuje sledeći potez i čemu služi, korak po korak, a slaganje uz savete se ne računa u rekord.",
            },
            {
              title: "Pet slagalica",
              description:
                "Sa 2×2 je najlakše početi, a 3×3 je klasika. Kocke 4×4 i 5×5 imaju dodatne slojeve u sredini, a piramida se okreće po trećinu kruga oko svojih uglova i ima vrhove koji se okreću sami za sebe.",
            },
          ],
        },

        close: {
          label: "Kako je napravljeno",
          paragraphs: [
            "Bez canvasa, bez WebGL-a i bez 3D biblioteke. Slagalica je scena od običnih elemenata, po jedan za svaku nalepnicu, postavljenih u tri dimenzije CSS transformacijama, a pretraživač sam crta perspektivu i računa šta je ispred čega. Kocka 5×5 ima sto pedeset takvih elemenata. Okret upisuje rotaciju samo na nalepnice u sloju koji se okreće, a u rez se ubace dve tamne ploče, tako da unutrašnjost slagalice nikad nije prazna.",
            "Nijedan okret nije nigde zapisan. Slagalica je spisak mesta na kojima nalepnica može da bude, svako sa svojim centrom i smerom u kom gleda, a okret je osa, deo dubine duž nje i ugao. Okret pomera nalepnice koje su u tom delu, a gde koja završi nalazi se tako što se zarotira i potraži mesto koje je tamo. Kocka i piramida mehanički nemaju ništa zajedničko i rade na istom kodu, a 3×3 prolazi klasičnu proveru: R U ponovljeno 105 puta vraća je u složeno stanje.",
            "Prevlačenje se meri kroz istu projekciju kojom pretraživač crta. Proba se svaka osa oko koje nalepnica ispod prsta može da se okrene, i pobeđuje ona čije kretanje na ekranu najbolje prati prst, tako da se pravi sloj okreće iz bilo kog ugla, i to brzinom koja drži nalepnicu ispod prsta. Kad pustite, opruga povuče sloj do najbližeg koraka. Podešena je malo ispod kritičnog prigušenja, pa sloj prebaci za stepen ili dva i vrati se, i zato izgleda kao plastika koja uskače na mesto.",
            "Posle okreta nalepnica uzima položaj mesta na koje je stigla, umesto da zadrži rotaciju kojom je tamo došla. Ta dva položaja mogu da se razlikuju za četvrtinu kruga u ravni same nalepnice, što se ne vidi jer je svaka nalepnica simetrična oko svog centra, i zato se greška zaokruživanja ne skuplja koliko god dugo da se igra.",
            "Svaka nalepnica je osvetljena iz jednog pravca koji je vezan za vas, a ne za slagalicu, pa je gornja strana uvek najsvetlija, a desna najtamnija, kako god da je okrenete. Osvetljenje se preračunava dok se pogled okreće i upisuje se samo kad se promeni toliko da se vidi. I zvuci se prave u pretraživaču: svaki okret su dva klika u razmaku od nekoliko milisekundi preko kratkog, dubokog udarca.",
            "Saveti prate metod koji se uči, a ne najkraće rešenje, jer najkraće rešenje može samo da kaže da je potez jedan bliže cilju, a iz toga se ništa ne nauči. Kocka 3×3 se slaže u sedam koraka metoda sloj po sloj, 2×2 u tri, a piramida u tri, i uz svaki potez ide korak kom pripada, deo na koji se odnosi i, ako je deo niza, sam niz. Gde je korak stvar procene, a ne niza, kao koju belu ivicu spustiti sledeću i kako, kratka pretraga nađe najmanje poteza za taj jedan deo tako da sve što je već složeno ostane na mestu. Plan se ponovo računa kad god slagalica nije tamo gde je plan rekao da će biti, a proveren je tako što je primenjen na hiljadu i petsto nasumičnih mešanja, od kojih je svako složio.",
          ],
        },
      },

      fourInARow: {
        name: "Četiri u nizu",

        tagline:
          "Ubacite disk i složite četiri u nizu pre protivnika. Četiri protivnika, od onog koji jedva gleda do onog koji vidi petnaest poteza unapred.",

        metaDescription:
          "Četiri u nizu u pretraživaču, protiv četiri protivnika: klasična tabla sedam puta šest, diskovi koji padaju i odskaču, i velemajstor koji vidi petnaest poteza unapred.",
        lead: "Ubacujte diskove u tablu i složite četiri u nizu pre protivnika: vodoravno, uspravno ili ukoso. Težinu određuje samo protivnik koga izaberete. Početnik jedva gleda, a velemajstor vidi dalje od vas.",

        opponents: "Izaberite protivnika",
        levels: {
          beginner: {
            name: "Početnik",
            note: "Igra oko sredine i vidi samo svoje četvorke. Neće blokirati vaše.",
          },
          amateur: {
            name: "Amater",
            note: "Uzima pobedu, blokira vašu i nikad vam je ne pokloni. Dve pretnje odjednom ga pobeđuju.",
          },
          master: {
            name: "Majstor",
            note: "Gleda sedam poteza unapred. Zamka neće biti dovoljna, treba vam plan.",
          },
          grandmaster: {
            name: "Velemajstor",
            note: "Vidi i do petnaest poteza unapred i igra najbolje što ume. Računajte da ćete izgubiti, pogotovo kad on igra prvi.",
          },
        },

        wins: "Pobede",
        losses: "Porazi",
        newGame: "Nova igra",

        you: "Vi",

        board: "Tabla",
        column: "Kolona {n}",
        columnFull: "Kolona {n}, puna",

        status: {
          you: "Vaš potez",
          them: "Potez protivnika",
          won: "Četiri u nizu. Pobeda!",
          lost: "Protivnik je prvi složio četiri.",
          draw: "Tabla je puna. Nerešeno.",
        },
        again: "Igraj ponovo",

        moves: {
          you: "Vi: kolona {n}.",
          them: "{name}: kolona {n}.",
        },

        hint: "Kliknite na kolonu da ubacite disk, ili prevucite prstom po vrhu table i pustite. Strelicama birate kolonu, a Enter ubacuje, ili pritisnite broj od 1 do 7.",

        how: {
          label: "Kako se igra",
          items: [
            {
              title: "Pobeđuje četiri u nizu",
              description:
                "Disk pada na najniže slobodno polje u koloni. Pobeđuje ko prvi složi četiri svoja u liniji, vodoravno, uspravno ili ukoso, a ako se tabla pre toga napuni, nerešeno je.",
            },
            {
              title: "Dve pretnje odjednom",
              description:
                "Tri u liniji sa slobodnim četvrtim poljem su pretnja. Jednu protivnik može da blokira, dve ne može, i tako se dobija većina partija: ne jednom dugom zamkom, nego potezom koji otvori dva polja odjednom.",
            },
            {
              title: "Pazite šta je ispod",
              description:
                "Nikad ne ubacujte disk tačno ispod polja na kom protivnik pobeđuje, jer mu time to polje otvarate. Kasno u partiji cela borba je često samo oko toga ko će prvi morati da igra ispod tuđe pretnje.",
            },
            {
              title: "Birate protiv koga igrate",
              description:
                "Četiri protivnika, od početnika do velemajstora, i za svakog se posebno pamte vaše pobede i porazi. Ko igra prvi smenjuje se iz partije u partiju, i to je važno: uz savršenu igru, onaj ko igra prvi i počne u srednjoj koloni uvek pobeđuje.",
            },
          ],
        },

        close: {
          label: "Kako je napravljeno",
          paragraphs: [
            "Bez canvasa i bez biblioteke za igre, kao i ostale. Tabla je crtež položen preko diskova, a ne pozadina ispod njih: jedan komad plastike sa 42 rupe, a svaki disk je malo širi od svoje rupe. Zato disk pada iza prečki između redova i vidi se kroz rupe, kao na pravoj tabli, a ivica svakog diska ostaje skrivena iza plastike. Unutrašnjost svake rupe su dva tanka srpa, jedan gore u senci, a drugi dole osvetljen, i taj par je najveći deo razloga što disk izgleda utisnut u tablu, a ne nacrtan na njoj.",
            "Disk pada pod dejstvom gravitacije, a ne za zadato vreme, pa dug pad niz praznu kolonu i kratak na skoro punu traju koliko bi trajali pravi. Od onoga na šta padne odskoči dvaput, svaki put niže. Kretanje je sama parabola, nacrtana tačnim krivama slobodnog pada, a tri klika koja čujete padaju u ista tri trenutka. Nova igra prazni tablu kao letvica ispod prave: svi diskovi ispadnu kroz dno odjednom, najniži prvi.",
            "Protivnik usput osvežava ocenu pozicije, umesto da je svaki put računa iz početka. Tabla ima 69 linija od četiri polja, svaka linija broji diskove svake boje u sebi, a disk menja samo linije kroz svoje polje, najviše trinaest. Pobeda je brojač koji stigne do četiri, pretnja je tri u liniji sa slobodnim četvrtim poljem, a vrednost cele table je zbir koji se stalno ažurira. Jedini deo prave teorije u tome je parnost: tabla se puni odozdo, pa uz savršenu igru onom ko je igrao prvi pripadnu neparni redovi, a drugom parni. Zato pretnja na sopstvenim redovima vredi više od pretnje na tuđim.",
            "Četiri protivnika se razlikuju po tome koliko daleko gledaju. Početnik uglavnom uzme svoju četvorku kad je vidi, a inače igra oko sredine. Amater gleda tri poteza unapred, što je dovoljno da uzme pobedu, blokira tuđu i nikad je ne pokloni. Majstor gleda sedam poteza unapred i bira među potezima koji su najviše nekoliko poena slabiji od najboljeg, pa se dve partije protiv njega retko odigraju isto. Velemajstor produbljuje pretragu za po jedan potez dok ne istekne trećina sekunde, uz tabelu od 262.144 pozicije koje je već video. Od otvaranja je to trinaest do petnaest poteza unapred, a otprilike od šesnaestog diska obično već zna kako se partija završava.",
            "Svaki od njih skoro uvek pobedi onog ispod sebe. U 60 simuliranih partija po paru, uz smenu ko igra prvi, amater je pobedio početnika 60 puta, majstor amatera 57 puta, a velemajstor majstora 57 puta, uz dve nerešene. Pauza pre nego što se protivnikov disk pomeri i zastanak iznad druge kolone koji ponekad napravi služe samo tome da se potez vidi, jer je izbor tada već napravljen.",
          ],
        },
      },
    },
  },


  /** The command menu, opened with ⌘K or Ctrl+K from any page. Its groups
      reuse the labels the header and the sections already have. */
  palette: {
    label: "Meni komandi",
    open: "Pretraga",
    placeholder: "Idite na sekciju, projekat ili igru",
    empty: "Ništa na sajtu ne odgovara pretrazi.",
    actions: "Radnje",
    copy: "Kopiraj email",
    copied: "Kopirano",
  },
  services: {
    label: "U čemu mogu da pomognem",
    proof: "U praksi",
    items: [
      {
        title: "Razvoj backenda i API-ja",
        description:
          "REST API-ji i servisi u Node.js-u (NestJS, Express) ili .NET-u: modelovanje podataka, autentikacija, kontrola pristupa po ulogama i integracije sa eksternim sistemima.",
      },
      {
        title: "Full-stack razvoj",
        description:
          "Cela funkcionalnost iz jednih ruku: šema baze, API i React ekrani koji ga koriste.",
      },
      {
        title: "AWS arhitektura i deployment",
        description:
          "Postavljanje nove AWS infrastrukture ili poboljšanje postojeće: okruženja, CI/CD pipeline-ovi i analiza troškova i pouzdanosti.",
      },
      {
        title: "Tehnički pregled i konsalting",
        description:
          "Pregled postojećeg koda ili arhitekture: šta prvo popraviti, plan refaktorisanja i procena da li se prepisivanje isplati.",
      },
    ],
  },

  contact: {
    label: "Kontakt",
    intro:
      "Najbrže ćete me dobiti mejlom. Ako imate neki projekat u planu, za početak je dovoljan kratak opis problema.",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },

  footer: {
    backToTop: "Na vrh",
  },

  notFound: {
    metaTitle: "Stranica nije pronađena - Vuk Cvetković",
    status: "404",
    heading: "Stranica nije pronađena",
    body: "Adresa je možda pogrešna ili je stranica premeštena. Link ispod vodi na početnu stranu, a odatle je sve na sajtu udaljeno jedan klik.",
    cta: "Nazad na početnu",
  },
};

export default sr;
