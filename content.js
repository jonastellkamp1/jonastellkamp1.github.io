// Inhalte der Seite. Bilder und Videos liegen in media/.
// Solange eine Liste leer ist, zeigt die Seite Bühnenlicht-Platzhalter.
window.SITE = {
  hero: "media/hero.jpg",            // z. B. "media/hero.jpg" – Querformat, stärkstes Konzertfoto
  heroReels: ["media/reels/02-annisokay.mp4", "media/reels/01-bts.mp4"],       // z. B. ["media/reels/01.mp4", "media/reels/02.mp4", "media/reels/03.mp4"]

  // Events & Live: { src, alt, form }  form: "" normal, "w" breit, "t" hoch
  events: [
    { src: "media/events/01-portrait.jpg", alt: "Schwarz-Weiß-Porträt einer Frau mit Krone aus Metallspitzen", form: "t" }
  ],

  // Reels: { src, poster, title }
  reels: [
    { src: "media/reels/02-annisokay.mp4", poster: "media/reels/02-annisokay.jpg", title: "Annisokay · Live in Oelde" },
    { src: "media/reels/01-bts.mp4", poster: "media/reels/01-bts.jpg", title: "Behind the Scenes" }
  ],

  // Externe Videos (nur verlinken, nicht hochladen)
  links: [
    // { label: "Summer Breeze 2025 – Official Aftermovie", url: "" },
    // { label: "Hunger Podcast auf YouTube", url: "" }
  ]
};
