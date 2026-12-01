// Inhalte der Seite. Bilder und Videos liegen in media/.
// Solange eine Liste leer ist, zeigt die Seite Bühnenlicht-Platzhalter.
window.SITE = {
  hero: "",            // z. B. "media/hero.jpg" – Querformat, stärkstes Konzertfoto
  heroReels: [],       // z. B. ["media/reels/01.mp4", "media/reels/02.mp4", "media/reels/03.mp4"]

  // Events & Live: { src, alt, form }  form: "" normal, "w" breit, "t" hoch
  events: [],

  // Reels: { src, poster, title }
  reels: [],

  // Externe Videos (nur verlinken, nicht hochladen)
  links: [
    // { label: "Summer Breeze 2025 – Official Aftermovie", url: "" },
    // { label: "Hunger Podcast auf YouTube", url: "" }
  ]
};
