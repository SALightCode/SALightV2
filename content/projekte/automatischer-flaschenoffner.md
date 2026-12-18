---
title: Automatischer Flaschenöffner
category: Bastelprojekt
subtitle: öffnet Flaschen Automatisch
status: Abgeschlossen
accent: violet
order: 1
published: true
cover: /images/projekte/whatsapp-image-2026-12-17-at-14-18-28-3.jpeg
tags:
  - Arduino
  - ESP32
  - WS2815
  - CAD
---
# Automtischer Flaschenöffner

## 1. Die Idee

zugegeben, die Idee ist nicht von mir. Eines Tags kahm ein Kumpel auf die Idee, dass es doch Menga cool wäre, wenn Flaschen Automatisch geöffnet, und die Korken gesammelt werden.

![](/images/projekte/whatsapp-image-2026-12-17-at-14-18-28-1.jpeg)

## 2. Die Planung

Die erste Skizze und CAD Konstruktion waren schnell angelegt.  
Basis bildet ein Aluminiumprofil worauf eine eigens 3D konstruierte Halterung für das Transparente Beschleunigunsrohr montiert wird.  
Die Flasche soll ein einer Halterung positioniert werden, damit dann ein Pneumatik Zylinder den Deckel abschießen kann. Dabei spielen Zylinderkraft und Winkel eine besondere Rolle mehr dazu später...  
Während des Prozesses fanden wir es ganz cool, wenn der Deckel über den eh bereits vorhandenen Zentralstaubsauger abgesaugt werden können.  
Um den Unterdruck nicht negativ zu beeinflussen, muss ein Schieber angesteuert werden, welcher kurz vor dem Abschuss das Saugrohr freigibt.

## 3. Die Steuerung

Nachdem nun das Grobe Konzept bestand, habe ich mich parallel zur Fertigung des Öffners an die Programmierung gesetzt.  
Gesteuert wird das ganze System über einen Arduino. Dieser wurde damals gewählt, weil er bereits zur Verfügung stand und ich einige erfolgreiche kleinere Projekte mit diesem bearbeitet habe.

![](/images/projekte/whatsapp-image-2026-12-17-at-14-18-28-2.jpeg)

## 4. Der Ablauf

Der WS2815 LED Streifen, welcher hinter dem Transparenten Rohr sitzt, zeigt durch seine Farben den Zustand an.  
grün = bereit, blaues lauflicht = Prozess, rot = abschuss, gelb = erneut drücken.

Im Ruhezustand pulsiert das Licht langsam grün. Jetzt kann jederzeit der Starttaster gedrückt werden.  
Im LCD Display ist die Aufschrift "Automatischer Bieröffner" zu lesen.  
Nach dem Drücken wird der Schieber für die Absaugung über ein Elektromagnetventil pneumatisch geöffnet. Das Lauflicht startet und der Zentralstaubsauger wird über ein Relais angesteuert.

Sobald der Staubsauger auf Drehzahl ist, wird der Deckel über einen einfach wirkenden Zylinder abgeschossen. Der Deckel ist kurz durch das Rohr zu sehen, ehe dieser abgesaugt wird.  
zuguterletzt hört man den Deckel nur noch durch die PVC Rohre klimpern.  

Während des gesamten Prozesses ist ein Ladebalken auf dem LCD Display zu sehen.  
Nach dem Abschuss werden verschiedene lustige Texte angezeigt.  
Kurz darauf wird der Tages und Gesamtzähle eingeblendet.  
Wenn die Pipe gelb leuchtet kann eine neue Flasche geöffnet werden. Dies ist besonders dann von Vorteil, wenn man schnell 3 oder 4 Flaschen hintereinander öffnen möchte.  
Aber Achtung! Nur für geübte Bediener.

![](/images/projekte/whatsapp-image-2026-12-17-at-14-18-28-3.jpeg)

![](/images/projekte/whatsapp-image-2026-12-17-at-14-24-25.jpeg)

## 5. Updates

Damit die Kronkorken gesammelt werden können wurde noch ein Zyklonabscheider hinzugefügt. Dieser wurde zwischen das Saugerrohr und dem Beschleunigungs-Tunnel gesetzt.  

![](/images/projekte/whatsapp-image-2026-12-17-at-14-24-25-1.jpeg)