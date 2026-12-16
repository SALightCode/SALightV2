---
title: Showvisualisierung in Unreal Engine
category: Know-how
subtitle: Von der MVR-Datei zur interaktiv beleuchteten virtuellen Bühne.
status: Workflow / Experimente
accent: blue
order: 20
published: true
cover: ''
tags:
- Unreal Engine 5
- MVR
- MagicQ
facts:
- label: Projektart
  value: Know-how
- label: Schwerpunkt
  value: Visualisierung
- label: Stand
  value: Workflow / Experimente
---

## Worum es geht

Eine Veranstaltungsbühne lässt sich virtuell vorbereiten und betrachten. Besonders spannend wird es, wenn die Scheinwerfer nicht nur als statische Objekte auftauchen, sondern auf externe Steuerdaten reagieren.

## Mein bisheriger Weg

Nach dem MVR-Import entsteht die Umgebung mit Boden, Himmel und Bühnenobjekten. Für die Ansteuerung der Fixtures wird eine Verbindung zur Lichtsoftware aufgebaut.

In diesem Artikel lässt sich später Schritt für Schritt dokumentieren, welche Einstellungen funktioniert haben, wo Schwierigkeiten auftraten und wie sie gelöst wurden.

## Wichtige Themen

- MVR-Import und Szenenaufbau
- Netzwerkverbindung zur Lichtsteuerung
- Pan, Tilt und Pixel-Mapping
