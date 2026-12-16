// SALight Projektjournal – hier neue Beiträge eintragen.
// Die folgenden drei Einträge sind DEMOINHALTE, die du später anpassen kannst.
// Ein Projektbild ist optional: cover: "/images/projekte/dateiname.webp"

export const journalProjects = [
  {
    id: "shot-fuellstation",
    title: "Automatische Shot-Füllstation",
    category: "Bastelprojekt",
    subtitle: "Drei Getränke, eine Stellfläche und eine möglichst einfache Bedienung.",
    status: "Konzept / Prototyp",
    tags: ["Arduino", "Pumpentechnik", "Sensorik"],
    cover: null,
    accent: "green",
    facts: [
      ["Projektart", "Eigenbau"],
      ["Schwerpunkt", "Elektronik & Mechanik"],
      ["Stand", "Konzept / Prototyp"],
    ],
    sections: [
      {
        heading: "Die Idee",
        paragraphs: [
          "Eine kompakte Station, die ein abgestelltes Schnapsglas erkennt und auf Knopfdruck eine ausgewählte Sorte dosiert. Zwei oder vier Zentiliter sollen auswählbar sein.",
          "Ziel ist eine praktische und unkomplizierte Bedienung – ohne unnötige Technik im ersten Entwicklungsschritt.",
        ],
      },
      {
        heading: "Der technische Ansatz",
        paragraphs: [
          "Drei separate Pumpen versorgen eine gemeinsame Abfüllposition. Eine einfache Anwesenheitserkennung prüft, ob ein Glas bereitsteht; die Füllmenge wird zunächst über eine kalibrierte Laufzeit gesteuert.",
        ],
        bullets: ["Drei Getränke zur Auswahl", "2 cl oder 4 cl je Portion", "Glaserkennung vor dem Start"],
      },
      {
        heading: "Wie es weitergeht",
        paragraphs: [
          "Hier können später Fotos, Konstruktionszeichnungen, Erkenntnisse und Änderungen am Prototyp dokumentiert werden. Dieser Text ist ein Beispiel und noch kein fertiger Projektbericht.",
        ],
      },
    ],
  },
  {
    id: "unreal-visualizer",
    title: "Showvisualisierung in Unreal Engine",
    category: "Know-how",
    subtitle: "Von der MVR-Datei zur interaktiv beleuchteten virtuellen Bühne.",
    status: "Workflow / Experimente",
    tags: ["Unreal Engine 5", "MVR", "MagicQ"],
    cover: null,
    accent: "blue",
    facts: [
      ["Projektart", "Know-how"],
      ["Schwerpunkt", "Visualisierung"],
      ["Stand", "Workflow / Experimente"],
    ],
    sections: [
      {
        heading: "Worum es geht",
        paragraphs: [
          "Eine Veranstaltungsbühne lässt sich virtuell vorbereiten und betrachten. Besonders spannend wird es, wenn die Scheinwerfer nicht nur als statische Objekte auftauchen, sondern auf externe Steuerdaten reagieren.",
        ],
      },
      {
        heading: "Mein bisheriger Weg",
        paragraphs: [
          "Nach dem MVR-Import entsteht die Umgebung mit Boden, Himmel und Bühnenobjekten. Für die Ansteuerung der Fixtures wird eine Verbindung zur Lichtsoftware aufgebaut.",
          "In diesem Artikel lässt sich später Schritt für Schritt dokumentieren, welche Einstellungen funktioniert haben, wo Schwierigkeiten auftraten und wie sie gelöst wurden.",
        ],
      },
      {
        heading: "Wichtige Themen",
        bullets: ["MVR-Import und Szenenaufbau", "Netzwerkverbindung zur Lichtsteuerung", "Pan, Tilt und Pixel-Mapping"],
      },
    ],
  },
  {
    id: "led-pixel-projekte",
    title: "LED- und Pixelsteuerung",
    category: "Bastelprojekt & Know-how",
    subtitle: "Eigene LED-Effekte entwickeln und in eine Showsteuerung integrieren.",
    status: "Experimente",
    tags: ["ESP32", "WLED", "Art-Net"],
    cover: null,
    accent: "violet",
    facts: [
      ["Projektart", "Elektronik"],
      ["Schwerpunkt", "LED-Steuerung"],
      ["Stand", "Experimente"],
    ],
    sections: [
      {
        heading: "Warum Pixelsteuerung?",
        paragraphs: [
          "Einzelne LEDs gezielt anzusteuern eröffnet viele Möglichkeiten: Lichtbilder, Lauflichter und eigene Effekte, die über eine zentrale Licht- oder Mediensteuerung eingebunden werden können.",
        ],
      },
      {
        heading: "Technische Bausteine",
        paragraphs: [
          "Mögliche Komponenten sind ein ESP32, adressierbare LED-Streifen und Protokolle wie Art-Net. Entscheidend sind eine stabile Stromversorgung, die richtige Datenleitung und ein sauberes Mapping der Pixel.",
        ],
        bullets: ["Adressierbare LEDs und Controller", "Spannungsversorgung und Datenführung", "Anbindung an Showsoftware"],
      },
      {
        heading: "Platz für deine Erkenntnisse",
        paragraphs: [
          "Hier lassen sich später Schaltpläne, Messergebnisse, Fotos und konkrete Fehlerlösungen ergänzen. Auch dieser Text dient zunächst als Demoartikel.",
        ],
      },
    ],
  },
];
