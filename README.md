# Projekt Einherjar 🛡️

**Krisenstab-Übungsplattform der Gemeinde Ilsede**
Live unter: https://notfall-uebung.gjallarhorn.me

In der nordischen Mythologie sind die **Einherjar** die Krieger, die in Walhalla täglich üben, damit sie am Tag von Ragnarök bereit sind. Genau dafür steht diese Plattform: Wir üben den Ernstfall, bevor er eintritt.

## Inhalt
Digitale Durchführung der drei Krisenstab-Übungen aus Kapitel 9.1 des IT-Notfallhandbuchs **Bifröst v0.4**:

1. **Übung 1 – „Ransomware im Rathaus"** (Tabletop, 90 Min., Dienstagvormittag, Zahlungslauf/EDR-Alarm)
2. **Übung 2 – „Standortausfall Rathaus"** (Brand, Montag 07:30, Serverraum unbetretbar)
3. **Übung 3 – „Stromausfall + Alarmierungslücke"** (GISBO nur manuell alarmierbar, 60–90 Min.)

Jede Übung folgt dem Muster: Lagebild → Videobotschaft → ausführliche Aufgabenstellung inkl. der im Krisenstab angesprochenen Funktionen → verzweigte Entscheidungspfade → Auswertung (gewählter Lösungsweg + Auswirkungen der Abweichungen).

## Struktur
```
Einherjar/
├── 01_Web/               # Web-App (statisch, React-frei, Single Page)
│   ├── index.html
│   └── img/logo.svg
└── README.md
```

## Deployment
Statische Seite auf dem VPS unter `/var/www/domains/notfall-uebung.gjallarhorn.me`, nginx vHost mit Let's-Encrypt-Zertifikat (SAN des Hauptzertifikats `gjallarhorn.me` muss ggf. erweitert werden).

## Änderungen
Bitte ausschließlich über Pull Requests / direkten Push in dieses Repo.
