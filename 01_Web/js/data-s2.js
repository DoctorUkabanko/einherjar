/* ============ ÜBUNG 2 & 3: Szenariodaten (nach neutralem Feedback-Modell) ============ */
/* Funktionsbezeichnungen statt Personennamen; Konsequenztexte sofort, Wertung nur in der Auswertung */

var S2 = {
  id:'s2', num:'Übung 2', title:'Standortausfall Rathaus',
  desc:'Brand im Rathaus am Wochenende – am Montag 07:30 ist das Gebäude unbetretbar.',
  variant:'Tabletop, 90 Minuten · Krisenstab + Bauhof + Bürgerservice',
  svg:'fire',
  img:'img/s2_brand.jpg',
  credit:'Foto: San Bernardino County Fire, Wikimedia Commons, Public Domain',
  brief:'Sonntagabend: Brand im Rathaus. Das Gebäude ist am Montag 07:30 unbetretbar, der Serverraum nicht erreichbar. Die Außenstelle Gadenstedt ist intakt (DC, SQL, Fachanwendungen, Terminalserver, OPSI, zweites Backup-Repository). Rund 90 Beschäftigte stehen vor verschlossenen Türen, der Bürgerverkehr beginnt um 08:00.',
  injekt:'Übungsleitung-Injektion: Die Feuerwehr teilt mit, dass der Serverraum mit Löschwasser in Berührung kam – Zeitrahmen für Zugriff unbekannt.',
  tasks:`<ul class="tasks">
      <li><strong>Wiederanlauf-Reihenfolge</strong> nach Kap. 7.2: Welche Kerndienste lassen sich aus Gadenstedt versorgen, was muss aus Backups neu aufgebaut werden?</li>
      <li><strong>Ersatzarbeitsplätze</strong> organisieren: Gadenstedt (~30 Plätze), Bauhof-Büro (8 Plätze) – Gebäudemanagement (Kap. 6.4)</li>
      <li><strong>Bürgerverkehr</strong> in den Papier-Notbetrieb überführen (Kap. 8) – Bürgerservice</li>
      <li><strong>Kommunikation</strong> an Belegschaft und Öffentlichkeit; Abstimmung Feuerwehr/Schadenslage über das Gebäudemanagement</li></ul>`,
  roles:['Krisenstab-Leitung','IT-Koordination','Gebäudemanagement','Bürgerservice','Personalwesen','Öffentlichkeitsarbeit','Finanzwesen'],
  first:'m1',
  nodes:{
    m1:{q:'Montag 07:35. Das Rathaus ist gesperrt. Was ist Ihre erste Priorität?',
      opts:[
        {t:'Belegschaft informieren (Sammelstellen/Homeoffice-Anordnung für alle, die es technisch können); Bürgerinfo an Türen und auf der Website', d:'Menschen zuerst, dann Systeme.', res:'sofortkontakt', sev:'good', next:'mB',
         fb:'Personal und Einsatzfähigkeit gehen dem technischen Wiederanlauf voraus. Ohne klare Ansage am Montagmorgen entsteht Chaos am Tor – mit der Sammelstellen-Regelung und der Website-Info haben alle Beschäftigten und die ersten Bürger eine verlässliche Referenz.'},
        {t:'Sofort Server in Gadenstedt hochfahren und Dienste rekonstruieren, Belegschaft später', d:'Technik zuerst.', res:'timeloss', sev:'warn', next:'mA',
         fb:'Technisch nicht falsch gedacht – aber rund 90 Beschäftigte wissen nicht, wohin. Die Wiederanlauf-Teams der IT können das parallel starten, die Personalinfo darf aber nicht warten.'},
        {t:'Pressekonferenz für 09:00 ansetzen', d:'Öffentlichkeitsarbeit zuerst.', res:'compliance', sev:'bad', next:'mC',
         fb:'Vor der ersten Belegschafts- und Bürgerinfo ist eine PK zu früh – Sie hätten noch nichts Konkretes zu sagen (Kap. 8). Außerdem hätte niemand intern die eigene Rolle und Anweisung gehört, bevor Journalisten Fragen stellen.'}]
    },
    mA:{q:'Beim Hochfahren in Gadenstedt fehlen AD/DNS-Synchronisation (Rathaus-DC ausgefallen). Wie lösen Sie das?',
      opts:[
        {t:'DC in Gadenstedt als Master bestätigen/promoten (FSMO-Rollen prüfen), DHCP/DNS aus der Außenstelle aktivieren, Terminalserver für Homeoffice-Zugriff freigeben', d:'Gadenstedt trägt.', res:'sofortkontakt', sev:'good', next:'mB',
         fb:'Genau diese Architektur – doppelt vorgehaltene Infrastrukturdienste Rathaus/Gadenstedt (Kap. 7) – ist der Grund für die Außenstelle. Mit Terminalserver-Zugriff können elsőrangige Fachanwendungen aus dem Homeoffice bedient werden.'},
        {t:'Auf Cloud-Dienste ausweichen und Hotfailover beim Hosting-Provider anfragen', d:'Externer Fallback.', res:'timeloss', sev:'warn', next:'mX',
         fb:'Machbar, aber: Die kritischen Fachanwendungen (H&H, DMS, WINOWIG) liegen teilweise extern gehostet oder lokal – der externe Fallback adressiert nicht das Kernproblem und kostet wertvolle Zeit.'}]
    },
    mB:{q:'Bürgerdienst 08:00: Besucher stehen vor verschlossenen Türen. Entscheiden Sie für den Bürgerservice:',
      opts:[
        {t:'Papier-Notbetrieb am Bauhof/auf dem Vorplatz mit Aushängen, Ausweisdienste und Notbestellung mit minimalen Belegen; Online-Terminalbuchung hin auf Gadenstedt-Terminalserver', d:'Notbetrieb nach Kap. 8.', res:'sofortkontakt', sev:'good', next:'mD',
         fb:'Genau der Papier-Notbetrieb aus Kap. 8: Service bleibt erreichbar, begrenzte Leistungsfähigkeit wird transparent kommuniziert.'},
        {t:'Bürgerdienst komplett für die Woche absagen', d:'Stillstand.', res:'nocontact', sev:'bad', next:'mX',
         fb:'Für Passanten, Standesamtstermine und Sozialleistungen bricht alles weg. Der minimale Notbetrieb ist Pflicht, nicht Kür.'},
        {t:'Bürger warten lassen bis zum Serverraum-Zugriff (Frist unklar), dazwischen virtuelle Termine', d:'Blockade abwarten.', res:'timeloss', sev:'warn', next:'mX',
         fb:'Die Löschwassersituation macht den Zeitrahmen unplanbar – Warten auf unbestimmte Zeit ist keine organisierte Lösung.'}]
    },
    mD:{q:'Injektion: Die Kassenführung meldet – bargeldlose Zahlungen funktionieren nicht, da Kassenserver im Rathaus stehen. Standesamt hat heute 2 Trauungen. Entscheidung?',
      opts:[
        {t:'Kassenabschluss auf Papier umstellen (Notkassenbuch aus dem Notfallkoffer), Trauungen in Gadenstedt/Friedhofskapelle verschieben, Paare telefonisch informieren', d:'Notbetrieb greift.', res:'sofortkontakt', sev:'good', next:'mE',
         fb:'So sieht kleinräumiger Notbetrieb aus: Papierprozesse sind vorbereitet (Kap. 8), Standesamt koordiniert mit dem Personalwesen die Alternative.'},
        {t:'Trauungen absagen und auf Wiederherstellung hoffen', d:'Unnötige Härte.', res:'image', sev:'bad', next:'mE',
         fb:'Verschieben statt absagen – Lebensereignisse sind sensibel, die Öffentlichkeitswirkung einer Absage wäre erheblich.'}]
    },
    mC:{q:'Nach der Belegschaftsinfo: Struktur der PK um 09:00?',
      opts:[
        {t:'Leitung spricht Fakten (Brand, Gebäude gesperrt, Notbetrieb läuft, Krippendienst erreichbar), technische Details/Firewall-Ursache bleiben außen vor', d:'Klare Fakten.', res:'sofortkontakt', sev:'good', next:'mB2',
         fb:'Fakten, nächste Schritte, Ansprechpartner – keine Spekulation über Ursachen während laufender Ermittlung.'},
        {t:'Gebäudemanagement führt die PK und geht auf mutmaßliche Brandursache ein', d:'Spekulieren.', res:'legal', sev:'bad', next:'mB2',
         fb:'Spekulation über die Ursache vor Abschluss der Ermittlungen ist riskant – keine Vermutungen nach außen.'}]
    },
    mB2:{q:'Wiederanlauf-Reihenfolge: Was kommt zuerst?',
      opts:[
        {t:'1. AD/DNS (Gadenstedt) 2. Zahlungsverkehr/Kasse 3. H&H 4. DMS – gemäß RTO-Liste Kap. 7', d:'RTO-Liste konsequent.', res:'sofortkontakt', sev:'good', next:'mE',
         fb:'Korrekt: Die RTO-Reihenfolge aus Kapitel 7 ist genau für diesen Fall aufgestellt.'},
        {t:'Erst Bürodienste/E-Mail, danach Fachanwendungen', d:'Komfort vor Kernaufgaben.', res:'timeloss', sev:'warn', next:'mE',
         fb:'E-Mail ist wichtig, aber Kasse, H&H und DMS haben kürzere RTOs – die Liste aus Kap. 7.2 ist priorisiert.'}]
    },
    mE:{q:'Injektion: Feuerwehr meldet um 11:00 – Serverraum betretbar, aber Wasserschäden an 2 Racks. Rückfrage: Rechenzentrentaufbau extern prüfen?',
      opts:[
        {t:'Ja: Hardware prüfen lassen (Hersteller/BSI-Verfahren), betroffene Server aus dem Backup-Repository in Gadenstedt auf übrige Hardware/VM-Host restaurieren, Ersatzhardware beantragen (Finanzwesen/Notbestellung)', d:'Restore + Beschaffung parallel.', res:'sofortkontakt', sev:'good', next:'done',
         fb:'Guter Gesamtverlauf: Restore aus dem zweiten Repository, Beschaffung über die Notbestell-Konvention – Zahlen wirtschaftlich vertretbar.'},
        {t:'Nein: Alles wieder ans Netz, wir brauchen die Systeme heute', d:'Kurzschlussrisiko!', res:'tech', sev:'bad', next:'done',
         fb:'Wassergeschädigte Hardware darf nicht blind ans Netz – Kurzschluss-/Korrosionsrisiko auch für das Netz-Backend. Trocknung/Prüfung zuerst.'}]
    },
    mX:{q:'Rückbesinnung: Was ist jetzt die wichtigste Einzelmaßnahme?',
      opts:[
        {t:'Belegschaft organisieren und Wiederanlauf nach RTO-Liste starten', d:'Zurück auf Kurs.', res:'sofortkontakt', sev:'good', next:'mB2', fb:'Gute Korrektur – zurück auf Kurs. Der Verlust an Zeit bleibt in der Auswertung sichtbar.'},
        {t:'Warten auf Gebäudeklärung', d:'Passivität.', res:'passiv', sev:'bad', next:'mB2', fb:'Passivität verlängert den Ausfall unnötig. Wiederanlauf beginnt mit dem, was da ist: Gadenstedt.'}]
    },
    done:{final:true}
  }
};

var S3 = {
  id:'s3', num:'Übung 3', title:'Stromausfall + Alarmierungslücke',
  desc:'Stromausfall im Rathaus bei laufendem Betrieb – parallel Brandgeruch im Treppenhaus.',
  variant:'Laufender Betrieb, 60–90 Minuten · Krisenstab + Bauhof',
  svg:'power',
  img:'img/s3_server.jpg',
  credit:'Foto: BalticServers (CC BY-SA 3.0), Wikimedia Commons',
  brief:'Donnerstag 10:20: Stromausfall im gesamten Rathaus. USV überbrückt (geschätzte Haltezeit 20 Minuten). Parallel meldet eine Sachbearbeiterin Brandgeruch im Treppenhaus. Kritisch: Die technische Brandalarmierung ist NICHT verknüpft – das Alarmierungssystem alarmiert nur manuell über die Alarmierungs-PCs, die mit dem Strom ausfallen.',
  injekt:'Übungsleitung-Injektion: Die Netzbetreiberin meldet „Netzstörung, Wiederanlauf frühestens 2 Stunden“. Der Brandgeruch wird stärker.',
  tasks:`<ul class="tasks">
      <li><strong>Priorisierte Herunterfahrreihenfolge</strong> festlegen (AD, SQL, H&H, DMS) – IT-Koordination (Kap. 6.2)</li>
      <li><strong>Manuelle Alarmierung</strong> ohne PC/Netz/Telefonie sicherstellen: Hilferuf-Kette, Notruf 112, Hausalarm – Gebäudemanagement/Brandschutz</li>
      <li><strong>Maßnahme ableiten:</strong> Prüfung einer technischen Verknüpfung der Brandalarmierung (Erkenntnis in die Verbesserungsmaßnahmen, Kap. 9)</li>
      <li><strong>Protokollführung</strong> nach Anhang C inklusive Übergabe an Bauhof/Bauhalle</li></ul>`,
  roles:['Krisenstab-Leitung','IT-Koordination','Gebäudemanagement/Brandschutz','Personalwesen','Rechts- und Datenschutzstelle'],
  first:'p1',
  nodes:{
    p1:{q:'USV hält noch ~20 Minuten, Brandgeruch steigt. Die Glaskanone der Entscheidungen: Was zuerst?',
      opts:[
        {t:'Evakuierung einleiten (Hausalarm händisch/mündlich) und Gebäude räumen lassen; parallel EDV: kontrollierte Herunterfahrliste nach Kap. 6.2 abarbeiten', d:'Menschen raus, Server sauber runter.', res:'human', sev:'good', next:'pB',
         fb:'Menschenschutz vor Technik. Die kontrollierte Reihenfolge (AD → SQL → H&H → DMS) bewahrt Konsistenz für den Wiederanlauf.'},
        {t:'Erst Server sauber herunterfahren, Evakuierung, wenn Brandalarm offiziell ausgelöst wird – der aber wegen Stromausfall gar nicht auslöst!', d:'Technik-Falle.', res:'human', sev:'bad', next:'pA',
         fb:'Achtung: Die technische Alarmierung liegt mangels Verknüpfung STILL. Das ist der Kern dieser Übung. Menschenrettung zuerst (Leben vor Sache).'},
        {t:'Abwarten, ob der Geruch „was wird“', d:'Riskantes Zögern.', res:'human', sev:'bad', next:'pC',
         fb:'Bei Rauchentwicklung zählt jede Minute. Abwarten kostet Evakuierungszeit und bringt keine Information, die die Entscheidung ändert.'}]
    },
    pA:{q:'Die Server stehen noch an. Herunterfahrliste im USV-Reststrom – wie priorisieren?',
      opts:[
        {t:'AD → SQL → H&H → DMS; alles andere direkt hart aus', d:'Kernfolge der Reihenfolge.', res:'tech', sev:'good', next:'pB2',
         fb:'Korrekt – exakt die Priorisierung aus Kap. 6.2.'},
        {t:'Alles sofort hart abschalten – Strom sparen', d:'Brutal aber effektiv?', res:'tech', sev:'bad', next:'pX',
         fb:'Hartes Abschalten riskiert Datenbankinkonsistenz (SQL/Exchange/DMS) und verlängert den Wiederanlauf deutlich.'}]
    },
    pB:{q:'Gebäude ist geräumt. Der Hausalarm hat NICHT automatisch ausgelöst – wie alarmieren Sie die Feuerwehr?',
      opts:[
        {t:'Notruf 112 über Mobiltelefone, Bauhof als Infopoint am Sammelplatz, Hilferuf-Kette über Festnetz der Nachbargebäude/Bauhalle', d:'Redundante Wege nutzen.', res:'human', sev:'good', next:'pB2',
         fb:'Genau das ist die manuelle Alarmierungskette, die das System mangels Verknüpfung erfordert – Protokollführung (Anhang C) dokumentiert die Timeline für die Auswertung.'},
        {t:'Auf die Brandmeldeanlage warten – die springt doch sicher an?', d:'Verlass auf Technik, die fehlt.', res:'human', sev:'bad', next:'pX',
         fb:'Nein: Die BMA ist an die ausgefallene Technik gekoppelt (Alarm-PCs ohne Strom). Nur der manuelle Weg funktioniert.'}]
    },
    pB2:{q:'Injektion: Netzprovider meldet 2 Stunden Stillstand. USV nicht ausreichend. Personal fragt: Heimgang oder Sammelstelle?',
      opts:[
        {t:'Homeoffice-Tag für Beschäftigte mit Notebook/Akku, Sammelplatz mit Info-Hinweis, Rückkehr nur nach Freigabe; Bürgertelefon über die Infothek mobil', d:'Geordnet verteilen.', res:'compliance', sev:'good', next:'pD',
         fb:'Pragmatisch und sicher: Gebäude bleibt tabu, Arbeit geht weiter, Infothek fängt Bürgeranrufe ab.'},
        {t:'Alle im Bauhof-Büro einsperren und dort Arbeitsplätze improvisieren', d:'Eng und unsicher.', res:'compliance', sev:'warn', next:'pD',
         fb:'8 Plätze im Bauhof-Büro sind Notfalllösung für wenige – nicht für den ganzen Stab während eines Brandszenarios am selben Grundstück.'}]
    },
    pD:{q:'Brandgeruch konkretisiert sich zu Schwelbrand in der Elektroverteilerdurchklemmung. Gebäudemanagement/Bauhof entscheiden?',
      opts:[
        {t:'Feuerwehr ist längst unterwegs (112), Zugang nur Feuerwehr, Bauhof sperrt Zufahrten, keine eigenen Löschange an Verteilern', d:'Profis arbeiten lassen.', res:'human', sev:'good', next:'pE',
         fb:'Keine Eigenlöschung an elektrischen Verteilern – Feuerwehr übernimmt, Bauhof sichert Umfeld und Übergabe an die Bauhalle.'},
        {t:'Bauhof löscht selbst mit Handlöscher am Verteiler', d:'Eigeninitiative am falschen Objekt.', res:'human', sev:'bad', next:'pE',
         fb:'Unter Strom unkontrolliert löschen ist gefährlich und kann stärkeren Schaden verursachen – Feuerwehr ist die richtige Instanz.'}]
    },
    pE:{q:'Strom kehrt nach 2:10 h zurück. Wie starten Sie wieder an?',
      opts:[
        {t:'Gebäudefreigabe erst nach Feuerwehr/Brandschau; dann Kontrolle USV/Systeme, Systeme in Reihenfolge wieder hochfahren, Protokoll abschließen, Verbesserungsmaßnahme „technische Verknüpfung BMA“ festzurren', d:'Geordneter Rückweg.', res:'tech', sev:'good', next:'done',
         fb:'Freigabe, technischer Restart nach Reihenfolge, Dokumentation – und die zentrale Erkenntnis (Alarmierungslücke!) wird als Maßnahme festgeschrieben (Kap. 9).'},
        {t:'Alle sofort wieder ins Haus, Rechner an, weiterarbeiten', d:'Zu schnell.', res:'compliance', sev:'bad', next:'done',
         fb:'Ohne Brandschau kein Betreten. Und ohne protokollierte Übergabe (Anhang C) verliert die Übung ihren Erkenntniswert.'}]
    },
    pC:{q:'Jetzt handeln: Was ist der erste Schritt?',
      opts:[
        {t:'Evakuierung + manuelle Alarmierung starten, parallel geordnetes Herunterfahren', d:'Aufholen.', res:'human', sev:'good', next:'pB', fb:'Gute Korrektur – der Zeitverlust bleibt in der Auswertung sichtbar.'},
        {t:'Erst verifizieren, ob wirklich etwas brennt', d:'Weitere Verzögerung.', res:'human', sev:'bad', next:'pX', fb:'Der Geruch allein rechtfertigt die Evakuierung. Verifikation auf Kosten der Fluchtzeit ist gefährlich.'}]
    },
    pX:{q:'Letzte Chance, den Schaden zu begrenzen:',
      opts:[
        {t:'Manuelle Alarmierung (112 + Hilferuf-Kette) und geordnetes Herunterfahren nach Liste', d:'Notfallprogramm.', res:'human', sev:'good', next:'done', fb:'Besser spät als nie – die Verspätungen landen in der Auswertung.'},
        {t:'Abwarten bis USV leer', d:'Kollisionskurs.', res:'tech', sev:'bad', next:'done', fb:'Mit leerer USV fallen Systeme unkontrolliert aus – Datenverlustrisiko und keinerlei Alarmierung in der Zwischenzeit.'}]
    },
    done:{final:true}
  }
};
