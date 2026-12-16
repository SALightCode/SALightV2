---
title: Shot Füllstation
category: Bastelprojekt
subtitle: Eine Automatische Schnaps Befüllung
status: In Arbeit
accent: green
order: 1
published: true
cover: /images/projekte/kompakte-automatische-shotglas-fullstation.png
---
## 1. Die Idee

Jeder kennt es. Auf einer Party muss immer jemand mit der Flasche rum rennen und Shots verteilen. Dabei geht meistens Etwas daneben. Wie geil wäre es denn bitte, wenn ich mein Pinnchen einfach reinstelle, einen Knopf drücke und es automatisch befüllt. 

## 2. Hardware und Konstruktion

Mit ESP Controllern habe ich bereits die ersten guten Erfahrungen gemacht. Also sollte dieser auch in diesem Projekt Einzug finden. Ein ESP, drei Pumpen, 3 Taster und ein Sensor der Erfasst ob ein Pinnchen vorhanden ist oder nicht. So einfach ist das.  

![](/images/projekte/esp.png)

## 3. Software und Webinterface

Das Herzstück der Steuerung bildet ein ESP32-Mikrocontroller. Über drei Taster lässt sich das gewünschte Getränk auswählen und anschließend automatisch in einer Menge von 2 cl oder 4 cl dosieren.

Zusätzlich ist ein browserbasiertes Webinterface geplant. Darüber sollen sich die Füllmengen einstellen, Statistiken über ausgegebene Getränke abrufen und die aktuellen Zustände der Ein- und Ausgänge (I/O) überwachen lassen. So können Einstellungen und Anpassungen bequem über das Smartphone oder den Computer vorgenommen werden.

## 4. Der Aufbau

![](/images/projekte/schaltplan-fur-automatische-shot-fullstation.png)