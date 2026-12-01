// Inhalte der Seite. Bilder und Videos liegen in media/.
// Solange eine Liste leer ist, zeigt die Seite Bühnenlicht-Platzhalter.
window.SITE = {
  hero: "media/hero.jpg",            // z. B. "media/hero.jpg" – Querformat, stärkstes Konzertfoto
  heroReels: ["media/reels/02-annisokay.mp4", "media/reels/03-dogbite.mp4", "media/reels/01-bts.mp4"],       // z. B. ["media/reels/01.mp4", "media/reels/02.mp4", "media/reels/03.mp4"]

  // Events & Live: { src, alt, form }  form: "" normal, "b" groß, "w" breit, "t" hoch
  events: [
    { src: "media/events/01-summer-breeze.jpg", alt: "Feuerwerk über der Hauptbühne beim Summer Breeze", form: "b" },
    { src: "media/events/09-flammen-buehne.jpg", alt: "Band in Pose auf dem Bühnensteg vor Flammensäulen", form: "b" },
    { src: "media/events/46-federmaske-blau.jpg", alt: "Maskierter Musiker mit Federkopfschmuck im Profil, blaues Licht", form: "bt" },
    { src: "media/events/03-rock-am-ring-himmel.jpg", alt: "Musiker auf der Bühne vor Gewitterhimmel und Publikum bei Rock am Ring" },
    { src: "media/events/54-konfetti-rot.jpg", alt: "Sänger mit Locken im roten Konfettiregen vor blauem Himmel", form: "t" },
    { src: "media/events/27-halle-totale.jpg", alt: "Totale einer Konzerthalle mit Holzdecke, Pyrotechnik auf der Bühne und vollem Saal", form: "b" },
    { src: "media/events/38-rot-pommesgabel.jpg", alt: "Sängerin in rotem Licht mit Haarschmuck aus Spitzen und Pommesgabel", form: "t" },
    { src: "media/events/48-saenger-cap.jpg", alt: "Schwarz-Weiß: Sänger mit Cap schreit ins Mikro und zeigt auf die Nase", form: "t" },
    { src: "media/events/43-rar-feuerwerk-gruen.jpg", alt: "Grünes Feuerwerk über der Hauptbühne bei Rock am Ring", form: "b" },
    { src: "media/events/06-sprung.jpg", alt: "Schwarz-Weiß: Sänger springt mit Mikrofonkabel von der Bühne", form: "t" },
    { src: "media/events/67-mandala-sw.jpg", alt: "Schwarz-Weiß: Sänger vor einer riesigen ornamentalen Projektion", form: "w" },
    { src: "media/events/12-luftschlangen.jpg", alt: "Luftschlangen regnen auf das Publikum beim Impericon Festival" },
    { src: "media/events/74-kontorsion-sw.jpg", alt: "Schwarz-Weiß: Performerin in der Brücke auf der Bühne", form: "t" },
    { src: "media/events/88-scowl-edit.jpg", alt: "Grafisch bearbeitetes Livefoto: Sängerin mit blauen Haaren und Schleife", form: "t" },
    { src: "media/events/28-halle-balkon.jpg", alt: "Blick vom Balkon auf die volle Halle mit Lichtstrahlen", form: "t" },
    { src: "media/events/86-architects-flammen.jpg", alt: "Flammensäulen über der Hauptbühne beim Summer Breeze" },
    { src: "media/events/85-rollstuhl-crowdsurf.jpg", alt: "Crowdsurfer im Rollstuhl über den Händen des Publikums", form: "w" },
    { src: "media/events/81-fan-skull-makeup.jpg", alt: "Schwarz-Weiß: Fan mit Totenkopf-Make-up und Schirmmütze am Gitter", form: "t" },
    { src: "media/events/11-drums-kopfueber.jpg", alt: "Sänger kopfüber vor dem Schlagzeug, Drummer im Hintergrund", form: "t" },
    { src: "media/events/29-fan-zunge.jpg", alt: "Fan streckt am Gitter die Zunge raus und zeigt die Pommesgabel", form: "t" },
    { src: "media/events/65-buehne-laser.jpg", alt: "Band auf der Bühne vor vollem Infield und Laserstrahlen" },
    { src: "media/events/45-headbang-gitter.jpg", alt: "Schwarz-Weiß: Fan schleudert am Gitter die Haare", form: "t" },
    { src: "media/events/76-folie.jpg", alt: "Performer schreit hinter blutverschmierter Folie in blau-rotem Licht", form: "t" },
    { src: "media/events/66-rote-haare-gitarre.jpg", alt: "Sänger mit roten Haaren und herzförmiger Sonnenbrille an der roten Gitarre", form: "t" },
    { src: "media/events/40-gitarre-hoch.jpg", alt: "Gitarrist reckt die Gitarre im Gegenlicht nach oben", form: "t" },
    { src: "media/events/05-flammenwerfer.jpg", alt: "Performer mit Totenkopfmaske und Flammenwerfer im roten Nebel", form: "b" },
    { src: "media/events/50-high-five-gitter.jpg", alt: "Schwarz-Weiß: Musiker klatscht am Gitter Fans ab", form: "b" },
    { src: "media/events/42-arena-von-der-buehne.jpg", alt: "Blick von der Bühne über Musiker hinweg auf die volle Arena in blauem Licht", form: "b" },
    { src: "media/events/23-dornenkrone.jpg", alt: "Schwarz-Weiß: maskierter Sänger mit Dornenkrone und ausgebreiteten Armen" },
    { src: "media/events/68-goth-tanz.jpg", alt: "Fan in Goth-Outfit tanzt auf dem Rock-am-Ring-Gelände", form: "t" },
    { src: "media/events/04-konfetti-halle.jpg", alt: "Konfettiregen über dem Publikum in einer Konzerthalle" },
    { src: "media/events/53-saengerin-rar.jpg", alt: "Sängerin vor dem Rock-am-Ring-Logo in türkisem Licht", form: "t" },
    { src: "media/events/22-flammen-drums.jpg", alt: "Blick vom Schlagzeug auf Flammensäulen und Publikum" },
    { src: "media/events/26-band-am-boden.jpg", alt: "Band liegt nach dem Konzert auf der Bühne, dahinter die volle Halle" },
    { src: "media/events/56-maske-gold.jpg", alt: "Sängerin mit goldener Maske und Strahlenkrone zeigt die Pommesgabel", form: "t" },
    { src: "media/events/37-saenger-crowdsurfing.jpg", alt: "Schwarz-Weiß: Sänger surft über das Publikum und reckt das Mikro hoch", form: "b" },
    { src: "media/events/83-saengerin-blau.jpg", alt: "Sängerin mit Zopf beugt sich im blauen Nebel nach vorn", form: "w" },
    { src: "media/events/08-lichtermeer.jpg", alt: "Schwarz-Weiß: Sänger von hinten vor einem Meer aus Handylichtern", form: "w" },
    { src: "media/events/77-arena-rot.jpg", alt: "Volle Arena in rotem Licht, Funkenfontänen auf der Bühne, Blick von den Rängen", form: "b" },
    { src: "media/events/19-thrown-silhouette.jpg", alt: "Silhouette des Sängers vor dem leuchtenden Bandlogo von Thrown" },
    { src: "media/events/31-roter-saenger.jpg", alt: "Sänger in rotem Licht mit Bewegungsunschärfe", form: "t" },
    { src: "media/events/75-co2-blau.jpg", alt: "Sänger mit CO2-Kanone im blauen Licht, Funken und Nebel", form: "t" },
    { src: "media/events/34-crowdsurferin-kuss.jpg", alt: "Schwarz-Weiß: Crowdsurferin mit Kussmund wird vom Security aufgefangen" },
    { src: "media/events/41-wasserdusche.jpg", alt: "Sänger mit Cap schleudert Wasser in blauem Licht", form: "t" },
    { src: "media/events/30-erste-reihe.jpg", alt: "Schwarz-Weiß: schreiende Fans in der ersten Reihe am Gitter", form: "t" },
    { src: "media/events/18-messer.jpg", alt: "Sängerin mit blonder Perücke, Messer und Mikrofon in rotem Licht", form: "t" },
    { src: "media/events/25-moshpit.jpg", alt: "Schwarz-Weiß: Mann mit Bandana mitten im Publikum" },
    { src: "media/events/80-drummer-blau.jpg", alt: "Maskierter Drummer im blauen Gegenlicht hinter den Becken", form: "t" },
    { src: "media/events/58-tanzende-fan.jpg", alt: "Tanzender Fan mit fliegenden Haaren im Festivalgelände", form: "t" },
    { src: "media/events/78-pickelhaube-schnee.jpg", alt: "Maskierter Musiker mit Pickelhaube im blauen Licht und Schneegestöber", form: "t" },
    { src: "media/events/33-strudel.jpg", alt: "Schwarz-Weiß: Publikum von oben als Strudel mit Bewegungsunschärfe" },
    { src: "media/events/52-dj-tuerkis.jpg", alt: "Musiker am Pult in türkisem Nebel" },
    { src: "media/events/57-utopia-stage.jpg", alt: "Utopia Stage bei Rock am Ring mit Funkenfontänen und vollem Infield", form: "w" },
    { src: "media/events/79-backstage-spiegel.jpg", alt: "Schwarz-Weiß: Musiker zieht backstage vor dem Spiegel die Maske zurecht", form: "w" },
    { src: "media/events/69-today-tomorrow-forever.jpg", alt: "Banner TODAY. TOMORROW. FOREVER. über der Rennstrecke bei Rock am Ring" },
    { src: "media/events/17-goldener-anzug.jpg", alt: "Sänger im glitzernden Anzug im orangen Bühnennebel", form: "b" },
    { src: "media/events/47-maske-und-saenger.jpg", alt: "Schwarz-Weiß: maskierter Gitarrist und Sänger mit Cap auf der Bühne", form: "t" },
    { src: "media/events/63-funkenkanone.jpg", alt: "Sänger mit Funkenkanone in blauem Licht", form: "t" },
    { src: "media/events/84-rollstuhl-summer-breeze.jpg", alt: "Rollstuhlfahrer wird vor der Summer-Breeze-Hauptbühne über die Menge getragen", form: "b" },
    { src: "media/events/36-saenger-im-publikum.jpg", alt: "Schwarz-Weiß: Sänger lehnt sich zu den Fans in der ersten Reihe" },
    { src: "media/events/62-sprung-ilove.jpg", alt: "Sänger springt vor dem roten Schriftzug ILOVE", form: "w" },
    { src: "media/events/24-summer-breeze-pyro.jpg", alt: "Flammenstrahlen auf der Hauptbühne beim Summer Breeze" },
    { src: "media/events/35-maske-gruen.jpg", alt: "Maskierter Musiker im Kapuzenpulli in grünem Licht", form: "t" },
    { src: "media/events/61-orbit-stage-kreis.jpg", alt: "Sänger mitten im Publikum vor der Orbit Stage", form: "w" },
    { src: "media/events/60-infield-sonnenuntergang.jpg", alt: "Volles Infield bei Rock am Ring im Abendlicht", form: "b" },
    { src: "media/events/49-saenger-ueber-crowd.jpg", alt: "Schwarz-Weiß: Sänger lehnt sich im Gegenlicht über die Menge" },
    { src: "media/events/02-flammen-silhouette.jpg", alt: "Maskierter Sänger in Uniform als Silhouette vor einer Flammenwand", form: "t" },
    { src: "media/events/55-gasmaske.jpg", alt: "Sänger reckt eine Gasmaske mit Fühlern in die Luft", form: "t" },
    { src: "media/events/21-behemoth-sw.jpg", alt: "Schwarz-Weiß: Sänger mit Kopfschmuck und Gitarre, Arme in die Luft" },
    { src: "media/events/32-co2-kanone.jpg", alt: "Maskierter Musiker schießt mit einer CO2-Kanone über das Publikum" },
    { src: "media/events/10-kreuz.jpg", alt: "Maskierter Sänger hält ein Kreuz in rot-blauem Licht", form: "t" },
    { src: "media/events/59-regenbogen-fan.jpg", alt: "Fan schreit unter einem Regenbogen über dem Infield", form: "t" },
    { src: "media/events/73-blur-sw.jpg", alt: "Schwarz-Weiß: Sängerin mit Zöpfen in Bewegungsunschärfe vor Scheinwerfern", form: "t" },
    { src: "media/events/20-dead.jpg", alt: "Sängerin im Profil vor blauem Licht und dem Schriftzug DEAD" },
    { src: "media/events/44-fans-schreien.jpg", alt: "Zwei Fans schreien Arm in Arm in die Kamera", form: "w" },
    { src: "media/events/82-locken-sw.jpg", alt: "Schwarz-Weiß: Sängerin mit fliegenden Locken schreit ins Mikro", form: "t" },
    { src: "media/events/39-rot-gebeugt.jpg", alt: "Sänger mit blondem Haar beugt sich in rotem Gegenlicht nach vorn", form: "t" },
    { src: "media/events/87-behemoth-gitarre-sw.jpg", alt: "Schwarz-Weiß: maskierter Gitarrist mit Kapuze und V-Gitarre", form: "w" },
    { src: "media/events/14-konfetti-crowdsurferin.jpg", alt: "Crowdsurferin im Konfettiregen beim Impericon Festival" },
    { src: "media/events/15-utopia-pyro.jpg", alt: "Pyrotechnik, Luftschlangen und Rauch an der Utopia Stage bei Rock am Ring" }
  ],

  // Porträts & Shootings: { src, alt, form }  Hochformat 4:5, form "q" für Querformat
  portraits: [
    { src: "media/portraits/01-portrait.jpg", alt: "Schwarz-Weiß-Porträt einer Frau mit Krone aus Metallspitzen" },
    { src: "media/portraits/02-portrait.jpg", alt: "Porträt einer Frau mit Hörner-Geste vor orange-gelbem Licht" },
    { src: "media/portraits/07-treppenhaus.jpg", alt: "Schwarz-Weiß: Mann im Treppenhaus zeigt in die Kamera" },
    { src: "media/portraits/15-bandfoto.jpg", alt: "Schwarz-Weiß-Bandfoto: vier Musiker in dunklen Jacken vor grauem Studiohintergrund", form: "qw" },
    { src: "media/portraits/06-facepaint.jpg", alt: "Porträt mit Corpsepaint und hochstehenden Haaren vor rotem Hintergrund", pos: "50% 100%" },
    { src: "media/portraits/03-throatcut.jpg", alt: "Musiker mit Fischerhut, Gesicht im Schatten, mit grafischem Fadenkreuz" },
    { src: "media/portraits/09-spiegel-efeu.jpg", alt: "Frau hinter einem runden Spiegel mit Ausschnitten für Augen und Mund, umgeben von Efeu" },
    { src: "media/portraits/13-liegend.jpg", alt: "Frau in schwarzem Kleid liegt mit ausgebreitetem Haar auf weißem Boden", form: "q", pos: "12% 50%" },
    { src: "media/portraits/10-blond.jpg", alt: "Musiker mit blondem Haar blickt nachdenklich nach unten", form: "q" },
    { src: "media/portraits/08-langhaar.jpg", alt: "Schwarz-Weiß: Musiker mit langen Haaren im Container-Gang" },
    { src: "media/portraits/12-schwarze-naegel.jpg", alt: "Nahaufnahme: Gesicht mit Sommersprossen zwischen Händen mit schwarzen Nägeln" },
    { src: "media/portraits/14-knocked-loose-edit.jpg", alt: "Grafisches Porträt eines Musikers auf gelbem Grund mit Schriftzug" }
  ],

  // Reels: { src, poster, title }
  reels: [
    { src: "media/reels/02-annisokay.mp4", poster: "media/reels/02-annisokay.jpg", title: "Annisokay · Live in Oelde" },
    { src: "media/reels/03-dogbite.mp4", poster: "media/reels/03-dogbite.jpg", title: "Dogbite · Live" },
    { src: "media/reels/12-tourteaser-2027.mp4", poster: "media/reels/12-tourteaser-2027.jpg", title: "Kanonenfieber · Tourteaser 2027" },
    { src: "media/reels/07-kanonenfieber-graspop.mp4", poster: "media/reels/07-kanonenfieber-graspop.jpg", title: "Kanonenfieber · Graspop" },
    { src: "media/reels/08-glanzlichter.mp4", poster: "media/reels/08-glanzlichter.jpg", title: "Vibecheck · Rock am Ring" },
    { src: "media/reels/05-kanonenfieber-novarock.mp4", poster: "media/reels/05-kanonenfieber-novarock.jpg", title: "Kanonenfieber · Nova Rock" },
    { src: "media/reels/04-heaven-shall-burn.mp4", poster: "media/reels/04-heaven-shall-burn.jpg", title: "Heaven Shall Burn · Live in Frankfurt" },
    { src: "media/reels/06-non-est-deus-hellfest.mp4", poster: "media/reels/06-non-est-deus-hellfest.jpg", title: "Non Est Deus · Hellfest" },
    { src: "media/reels/09-heaven-shall-burn-braunschweig.mp4", poster: "media/reels/09-heaven-shall-burn-braunschweig.jpg", title: "Heaven Shall Burn · Live in Braunschweig" },
    { src: "media/reels/10-graz.mp4", poster: "media/reels/10-graz.jpg", title: "Live in Graz" },
    { src: "media/reels/13-ratata.mp4", poster: "media/reels/13-ratata.jpg", title: "Ratata · Live" },
    { src: "media/reels/01-bts.mp4", poster: "media/reels/01-bts.jpg", title: "Behind the Scenes" }
  ],

  // YouTube-Mitarbeiten: { id, short (großer Titel), tag (rechts), title, role (links), thumb, more: { label, url } }  (Vorschaubild liegt lokal, YouTube lädt erst nach Klick)
  videos: [
    { id: "goA3bfp22Tw", short: "Summer Breeze", tag: "Official Aftermovie 2026", title: "Summer Breeze 2026 · Official Aftermovie", role: "Camera Operator · Lightup Production", thumb: "media/videos/summer-breeze-2026.jpg" },
    { id: "hiFjp8sM27k", short: "Full Force", tag: "Festival-Trailer", title: "Full Force Festival 2024 · Welcome to your Holidays!", role: "Head of Production · Videoteam", thumb: "media/videos/full-force-2024.jpg" },
    { id: "DWrw2K7LYdI", short: "splash!", tag: "Official Aftermovie 2023", title: "splash! 2023 · Official Festival Aftermovie", role: "Head of Production", thumb: "media/videos/splash-2023.jpg" },
    { id: "mGD9oL5xQQQ", short: "Unterwegs", tag: "Musikvideo · Noah068 feat. Leo06acht", title: "Noah068 feat. Leo06acht · Unterwegs", role: "Musikvideo komplett · Konzept, Kamera & Schnitt", thumb: "media/videos/noah068-unterwegs.jpg" },
    { id: "4JkbEj5NNwc", short: "Dicke Bertha", tag: "Live-Video · Kanonenfieber", title: "Kanonenfieber · Dicke Bertha (live at Kanonenfest 2026)", role: "Kamera · offizielles Live-Video", thumb: "media/videos/kanonenfieber-dicke-bertha.jpg" },
    { id: "zJAw-8UVmSc", short: "Cursed", tag: "Interview · Paleface Swiss", title: "Paleface Swiss · CURSED Album-Interview", role: "Konzept, Redaktion, Kamera & Interview · für Impericon", thumb: "media/videos/paleface-swiss-cursed.jpg" },
    { id: "vo0CnLn-aNc", short: "Hunger #11", tag: "Podcast · Dogbite", title: "Hunger Podcast #11 · Dogbite", role: "Host · mein Interview-Podcast", thumb: "media/videos/hunger-11-dogbite.jpg", more: { label: "Alle Folgen auf YouTube", url: "https://www.youtube.com/@HUNGERPODCAST" } },
    { id: "yBKyvgcqnDQ", short: "Auf Tour", tag: "Tellevision · Equipment", title: "Das braucht Ihr auf Tour!", role: "Mein Tour-Equipment · eigener Kanal Tellevision", thumb: "media/videos/tellevision-tour-equipment.jpg" }
  ],

  // Externe Videos (nur verlinken, nicht hochladen)
  links: [
    // { label: "Summer Breeze 2025 – Official Aftermovie", url: "" }
  ]
};
