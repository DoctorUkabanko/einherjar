  S.s1 = {
    id:'s1', num:'Übung 1', title:'Ransomware im Rathaus',
    desc:'Dienstagvormittag – Tag des Zahlungslaufs mit Kassenabschluss.',
    variant:'Tabletop, 90 Minuten · Krisenstab vollständig',
    svg:'ransom',
    img:'img/s1_ransom.jpg',
    credit:'Foto: Wikimedia Commons, Public Domain (Screenshot Lösegeldforderung)',
    brief:'Es ist Dienstag, 10:14 Uhr. Die EDV erhält einen EDR-Alarm (Sophos/Wazuh) auf TS02. Minuten später melden sich erste Nutzer: Dateien auf dem gemeinsamen Laufwerk lassen sich nicht mehr öffnen, Dateiendungen sind verändert. Auf einem Bildschirm im Büroservice erscheint eine Lösegeldforderung. Der Zahlungslauf für heute ist noch nicht abgesetzt, die Kassenabschlusszeit rückt näher.',
    injekt:'Übungsleitung-Injektion: Eine Mitarbeiterin meldet, sie habe gestern eine Rechnung aus einer unbekannten Absenderadresse geöffnet.',
    video:'<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/rMVeLDk4r-I" title="Was ist Ransomware?" allowfullscreen></iframe></div><p style="font-size:.85rem;color:#a99ed6">Video: „What is a Ransomware Attack?“ (Eye on Tech, YouTube). Ergänzend: BSI-Erklärmaterial „Ransomware“ auf bsi.bund.de.</p>',
    lessons:`<div class="card"><h3>📚 Lehrstücke aus Anhalt-Bitterfeld (reale Vorlage)</h3><p style="font-size:.9rem;color:#c9c2ea">Am 9. Juli 2021 fiel der Landkreis Anhalt-Bitterfeld einer Ransomware-Attacke zum Opfer – der erste deutsche Landkreis, der den <strong>Katastrophenfall</strong> erklärte. Was Ihr aus dem Fall für diese Übung mitnehmen sollt:</p>
<ul class="timeline" style="margin-left:1.2rem;font-size:.9rem">
<li><strong>207 Tage Ausfall:</strong> Rund die Hälfte aller Dienste war monatelang offline – ein RTO von „irgendwann“ reicht nicht.</li>
<li><strong>Lösegeld-Ultimatum per Nachricht:</strong> Die Täter drohten, Bürgerdaten (62&nbsp;MB abgezogen!) zu veröffentlichen. Diese Nachricht landete im normalen Posteingang.</li>
<li><strong>Landrat warnt vor Zahlung:</strong> „Wer einmal zahlt, gilt als zahlungswillig“ – die politische Linie gehört vorher geklärt.</li>
<li><strong>Bundeswehr-Amtshilfe:</strong> Ohne eigene Forensik-Kompetenz hilft am Ende nur externes Krisenmanagement (Kap. 7: Hersteller-Einbindung).</li>
<li><strong>Katastrophenfall:</strong> Diese Stufe hatte zur Folge, dass überregional Hilfskräfte entsendet wurden – für Ilsede wäre das Stufe 3 mit Anzeige an das Landratsamt.</li>
</ul></div>`,
    tasks:`<ul class="tasks">
      <li>Festlegung der <strong>Störfallstufe (2 oder 3)</strong> nach Kap. 2 des Notfallhandbuchs</li>
      <li><strong>Netztrennung:</strong> Umfang und Zeitpunkt der Segmentierung; physische Trennung der Backup-Repositories VEEAM01/veeam02, ipbs01 und Band-Bibliothek (Kap. 6.1)</li>
      <li><strong>Meldepflichten</strong> bewerten: Erstmeldung binnen 24 h, 72-Stunden-Frist, Abschlussbericht – Rechtsstelle und Datenschutzbeauftragte einbinden</li>
      <li><strong>Kommunikation:</strong> Personalinfo, Intranet, Öffentlichkeitsarbeit nur mit Freigabe der Krisenstab-Leitung</li></ul>`,
    roles:['Krisenstab-Leitung (F. Meinecke)','IT-Koordination (M. Brecht)','IT-Sicherheit (M. Weppner)','Recht &amp; Datenschutz (U. Kleis)','Öffentlichkeitsarbeit (H. Haußfmann)','Finanzen (M. Brandt)','Personal (S. Wilke Pätzold)','Bürgerservice (B. Gerstmann)'],
    first:'k1',
    nodes:{
      k1:{q:'Der EDV-Leiter meldet die Verschlüsselungsspuren. Krisenstab-Leitung: Wie reagieren Sie zuerst?',
        roles:['Krisenstab-Leitung','IT-Koordination','IT-Sicherheit'],
        media:'img/s1_encryption.gif',
        mediaType:'gif',
        mediaCaption:'Animierte Szenario-Eröffnung: Die Verschlüsselung frisst sich durch den Rathaus-Share.',
        inject:'10:14 Uhr – EDR-Alarm Sophos/Wazuh auf TS02. Zusätzlich laufen auf FILESERVER01 Batch-Jobs mit ungewöhnlichen Rename-Mustern.',
        opts:[
          {t:'Stufe 1 („interne Störung“) – EDV arbeitet allein, keine Einberufung', d:'Verharmlosen.', good:false, next:'k1b',
           fb:'Mit Stufe 1 bleibt Ihr unter Radar: keine Einberufung, keine externen Meldungen. Genau der Fehler, der in Anhalt-Bitterfeld zum 207-Tage-Ausfall beitrug.'},
          {t:'Stufe 3 (Katastrophen-Äquivalent), sofortige Krisenstab-Sitzung um 11:00, Übungsleitung + IT-Sicherheit informiert', d:'Alle haben Klarheit.', good:true, next:'k2',
           fb:'Richtig. Stufe 3 löst Kapitel-3-Prozess aus: Krisenstab komplett, Protokollführung (Anhang C) aktiv, Übungsleitung über alle weiteren Eskalationsschritte informiert.'},
          {t:'Stufe 2 („Teilausfall“) – Warten, ob es nur die eine Maschine ist', d:'Halbgare Eskalation.', good:false, next:'k2',
           fb:'Halbwahr: Verschlüsselungsaktivität auf mehreren Shares ist nie ein Teilausfall. Immerhin: Der Krisenstab tritt zusammen.'}]
      },
      k1b:{q:'Die „interne Störung“ eskaliert in 20 Minuten auf vier weitere Shares. Jetzt erst Stufe 3?',
        roles:['Krisenstab-Leitung'],
        opts:[
          {t:'Jetzt hochstufen, Krisenstab um 11:00, Fehler in den Auswertungsprotokoll', d:'Verspätete Korrektur.', good:true, next:'k2', fb:'Besser spät als nie – aber Sie haben der Ausbreitung wertvolle Zeit gegeben und die Personalinfo verzögert. Zeitverlust notieren.'},
          {t:'Bei Stufe 1 bleiben, EDV nachts drauf ansetzen', d:'Festgefahren.', good:false, next:'k2', fb:'Sie geben der Verschlüsselung freie Bahn. Ohne Backup-Isolation droht Anhalt-Bitterfeld-Szenario: 207 Tage Ausfall.'}]
      },
      k2:{q:'Der Zahlungslauf (Finanzen) wartet, Kasse schließt um 12:00. Entscheidung:',
        roles:['Krisenstab-Leitung','Finanzen','IT-Koordination'],
        media:'https://www.youtube-nocookie.com/embed/8Wop1MCniLE',
        mediaType:'video',
        mediaCaption:'Hintergrund (deutsch): „Was ist Ransomware? Daten schützen und im Ernstfall richtig reagieren“ – BSI, YouTube.',
        opts:[
          {t:'Zahlungslauf STOPPEN, Netztrennung der betroffenen Segmente, physische Isolation VEEAM01/veeam02, ipbs01, Band-Bibliothek (Stecker ziehen), Austausch über Auswirkung auf Bürgerzahlungen', d:'Kernfolge der Reihenfolge.', good:true, next:'k3',
           fb:'Korrekter Krisenstab-Entscheid: Zahlungslauf gestoppt (Schutz vor Betrug durch manipulierte Konten), Backups physisch isoliert – genau die Lehre aus dem Anhalt-Bitterfeld-Fall, wo die Backups knapp entkommen sind.'},
          {t:'Zahlungslauf läuft lassen („hat garantiert nichts damit zu tun“), EDV prüft weiter', d:'Betrieb vor Sicherheit.', good:false, next:'k2b',
           fb:'Der Zahlungslauf auf kompromittierter Infrastruktur kann Betrugsmaschen der Angreifer bedienen (manipulierte Empfängerkonten). Betriebskontinuität heißt hier: Zahlungslauf STOPPEN.'},
          {t:'Alles sofort vom Netz nehmen, auch Gadenstedt – totale Isolation', d:'Übermaß.', good:false, next:'k2b',
           fb:'Übertreibt: Gadenstedt (GS01, GS15, GS21, GTS01, veeam02) ist sauber. Kapitel 6.1 ordnet gezielte Segmentierung an, kein Full-Shutdown, der auch die eigene Last-Trennung kapppt.'}]
      },
      k2b:{q:'Rückbesinnung: Was muss als nächstes konkret passieren?',
        roles:['IT-Koordination'],
        opts:[
          {t:'Zahlungslauf stoppen, Backups physisch isolieren, dann im Übungsprotokoll festhalten', d:'Korrektur.', good:true, next:'k3', fb:'Gute Korrektur – aber Verspätung notieren.'},
          {t:'Erst Forensik: Wo kam es her, wie sind die Daten verschlüsselt?', d:'Analyse vor Isolation.', good:false, next:'k3', fb:'Die Ausbreitung ist schneller als jede Analyse. Ohne sauberen Wiederanlauf-Bestand droht die lösegeldpflichtige Sackgasse – 207 Tage Ausfall inklusive.'}]
      },
      k3:{q:'Die Rechtsstelle (U. Kleis) fragt: Welche Meldepflichten und Fristen gelten jetzt?',
        roles:['Recht &amp; Datenschutz','Krisenstab-Leitung'],
        opts:[
          {t:'Erstmeldung binnen 24 h: BSI (Kritisches-Dienst-Verdacht nach § 8b BSIG); DSB prüft 72-Stunden-Frist Art. 33 DSGVO bzgl. Bürgerdaten; Niedersächsisches Landesamt告知; Landratsamt wegen Stufe-3-Rechtsfolgen; Staatsanwaltschaft Kontakt aufnehmen', d:'Volles Spektrum korrekt getaktet.', good:true, next:'k4',
           fb:'Perfekt: Allen Fristen und Behörden wird gleichzeitig begegnet, die Fristenüberwachung läuft über Recht + DSB. Genau der Prozess, der in Anhalt-Bitterfeld Stunden kostete, weil niemand zuständig war.'},
          {t:'Erst interne Klärung, Meldungen nur, wenn wirklich citizen data betroffen ist', d:'Beruhigung vor Recht.', good:false, next:'k3b',
           fb:'Fristen laufen ab dem Kenntnisstand – nicht ab dem Ende der internen Klärung. Eine überschrittene 72-Stunden-Frist ist selbst meldepflichtig mit Begründung.'},
          {t:'Nur den Datenschutzaufsicht informieren, Rest später', d:'Teilweise.', good:false, next:'k4',
           fb:'Halblebig: Das BSI bekommt keine Erstmeldung, das Landratsamt nicht – worauf bei Stufe 3 die Rechtsgrundlage für externe Unterstützung beruht.'}]
      },
      k3b:{q:'Zeit vergeht – wie behandeln Sie die Fristen jetzt?',
        roles:['Recht &amp; Datenschutz'],
        opts:[
          {t:'Alle Meldungen sofort nachholen + verspätete Frist dokumentieren + LDA über Verzögerung informieren', d:'Schadensbegrenzung.', good:true, next:'k4', fb:'Richtig: Verspätung eingestehen, Begründung nachreichen – strafrechtliche Risiken minimieren.'},
          {t:'Nur wenn Journalisten nachfragen', d:'Gravierend.', good:false, next:'k4', fb:'Meldepflichten sind nicht abhängig von Presseinteresse. Aufsichtsbehörden reagieren empfindlich auf verspätete, unaufgeforderte Meldungen.'}]
      },
      k4:{q:'Der Bund der Steuerzahler ruft an, die Lokalpresse auch, und die Infothek hat 23 Anrufe in 10 Minuten. Aufgabe für Personal &amp; ÖA: Wer wird in welcher Reihenfolge auf welchem Weg informiert?',
        roles:['Personal (S. Wilke Pätzold)','ÖA (H. Haußfmann)','Infothek (M. Hawer)','Bürgermeister'],
        opts:[
          {t:'Reihenfolge: 1. Belegschaft (Mentana-/beBPo-Alarm + Intranet, „Systemausfall, Ratße ist für Bürgerdienst geschlossen, 12:00 Info-Treffen in der Aula“), 2. Bürger (Website-Banner, Aushänge, Presse), 3. Presse (Meldung + Ansprechpartner), 4. Fachbehörden/Landratsamt', d:'Innen zuerst, außen klar.', good:true, next:'k5',
           fb:'Genau die Kapitel-8-Logik: Erst die Beschäftigten (die sonst durch Gerüchte blockiert sind), dann Bürger, dann Presse – immer mit klaren Ansprechpartnern und Botschaften.'},
          {t:'Presse zuerst („wir kontrollieren die Story“), Belegschaft dann', d:'ÖA ohne Freigabe.', good:false, next:'k4b',
           fb:'ÖA erfolgt nur mit Freigabe der Krisenstab-Leitung (Kap. 8). Und: Beschäftigte hören zuerst aus der Presse – der Vertrauensschaden ist massiv.'},
          {t:'Niemand informiert, bis EDV „grünes Licht“ gibt', d:'Informationslockdown.', good:false, next:'k5',
           fb:'Gerüchte füllen jedes Kommunikationsvakuum. In Anhalt-Bitterfeld kursierten in den ersten Stunden genau dadurch Panik-Nachrichten unter Belegschaft und Bürgern.'}]
      },
      k4b:{q:'Die Belegschaft hat es aus der Presse erfahren. Schadenbegrenzung?',
        roles:['Personal','ÖA','Infothek'],
        opts:[
          {t:'Sofort Inneninfo (Mentana + Intranet + Abteilungsleiter-Telefonkette) mit Rechenschaft für den Schritt, Sprechzeit für Fragen, alleiniger Sprecher bleibt ÖA', d:'Wiedergutmachen.', good:true, next:'k5', fb:'Bergungsversuch gut: Transparenz über den Fehler, eine Stimme nach außen, innere Telefonkette für Nicht-Mitarbeiter am PC.'},
          {t:'Sagen, „das war ein Test“, um Ruhe zu bewahren', d:'Falschmeldung.', good:false, next:'k5', fb:'Akute Vertrauens- und rechtliche Probleme (irreführende Erklärung). Nie Lügen als Krise beherrschen.'}]
      },
      k5:{q:'Die Rathaus-Türen öffnen um 08:00 für Bürger. Schließen? Was läuft weiter? Entscheidung (Bürgerservice + Bürgermeister):',
        roles:['Bürgerservice (B. Gerstmann)','Krisenstab-Leitung','Bürgermeister'],
        media:'img/s1_geschlossen.jpg',
        mediaType:'img',
        mediaCaption:'Bildref.: „Closed“-Tafel – die Rathaus-Türen blieben in Anhalt-Bitterfeld monatelang für normale Verwaltungsgänge geschlossen.',
        opts:[
          {t:'Rathaus komplett für Bürgerbetrieb schließen, Notfallkommunikation an Türen + Website; nur terminierte Notttermine für Kasse/Standesamt in der Aula (mit Papier-Formularen), Fristen für Bürger (z.&nbsp;B. Antragsfristen, Widerspruch) öffentlich pausieren – Rechtsstelle legt Rechtsgrundlage fest', d:'Konsequent, aber extrem.', good:true, next:'k6',
           fb:'Genau die Anhalt-Bitterfeld-Lektion: Ohne IT kein anständiger Bürgerdienst. Transparent schließen schlägt Chaos in kleinen Räumen; Rechtsstelle sichert Fristenregelung (z.&nbsp;B. Wiedereinsetzung in den vorigen Stand, Hemmung von Fristen).'},
          {t:'Rathaus offen lassen, Bürger nutzen PC im Foyer, die können doch selbst nicht verschlüsselt sein – EDV aber', d:'Illusion.', good:false, next:'k5b',
           fb:'Genau das ist die Falle: Türen öffnen, obwohl die Fachanwendungen offline sind. Frustrierte Bürger, haufenweise umsonst zugelassene Leute, kein Serviceergebnis.'},
          {t:'Öffnungszeiten beibehalten, aber nur zum Abgeben von Papieranträgen und Termin vereinbaren', d:'Kompromiss.', good:false, next:'k6',
           fb:'Halblebig: Klarer wäre die Schließung. Mit Öffnung wird der Eindruck erweckt, „die arbeiten ja“, aber lange Wartezeiten vor leeren Fenstern erzeugen unnötige Frustration.'}]
      },
      k5b:{q:'Schlangestand am Foyer, 15-minütige Wartezeit, Klagen. Jetzt?',
        roles:['Bürgerservice'],
        opts:[
          {t:'Jetzt schließen: Türen zu, Notfallanträge über Schallschutzklappe/Kassenfenster, sichtbarer Aushang mit Wiederaufnahmetermin', d:'Klarer Kompromiss.', good:true, next:'k6', fb:'So rettet man die Situation noch: Türen zu, aber Service sichtbar erreichbar. Genau das, was die Übung fördern sollte.'},
          {t:'Lassen, die Bürger verstehen das schon', d:'Weiter so.', good:false, next:'k6', fb:'Umsonst zwingen Bürger zu warten, die ohnehin nichts bekommen – Frust und Imageverlust ohne Nutzen. Die Auswertung wird das als Maßnahme听 führen.'}]
      },
      k6:{q:'Die Presse drängt auf eine Stellungnahme. Bitte formulieren Sie den Kern der Pressemitteilung (ÖA + Leitung + Recht):',
        roles:['ÖA (H. Haußfmann)','Krisenstab-Leitung','Recht (U. Kleis)'],
        media:'img/s1_presse.jpg',
        mediaType:'img',
        mediaCaption:'Bildref.: Pressekonferenz-Mikrophone. In Anhalt-Bitterfeld gab die ÖA Informatıonen teils schneller frei, als die Krisenstabilisierung laufen konnte.',
        opts:[
          {t:'Entwurf: „Die Gemeinde Ilsede ist Ziel einer IT-Sicherheitsattacke geworden. Systeme sind vorsorglich getrennt, Wiederherstellung läuft. Bürgerdienste sind bis auf Weiteres geschlossen, Fristen sind hemmend ausgesetzt. Wir fragen Bürger, keine Anfragen zu Kreditkartendaten – im Zweifel Kontakt aufnehmen. Rückfragen: Frau Haußfmann. Details zu Identität und Ursache folgen nach abgeschlossener Analyse.“ (Abstimmung: Leitung + Recht vor Freigabe)', d:'Fakten klar, keine Spekulation.', good:true, next:'k7',
           fb:'Starke PM: Fakten, Konsequenzen, konkrete Bürgerhinweise, klarer Ansprechpartner. Keine Spekulation über Täter oder Ursache, keine technische Panikmache.'},
          {t:'„Unsere IT ist gesichert, keine Bürgerdaten betroffen“ – baldige Entwarnung versprechen, Details später', d:'Falsche Entwarnung.', good:false, next:'k6b',
           fb:'Sie wissen es noch nicht (62 MB Datenabfluss sind noch nicht erkannt!). Wenn sich herausstellt, dass Bürgerdaten publik werden, ist die nächste Meldung ein Desaster (s. Anhalt-Bitterfeld-Kommunikationslecks).'},
          {t:'Gar nichts sagen, bis alles wieder läuft – dann Chronik veröffentlichen', d:'Communications-Blackout.', good:false, next:'k7',
           fb:'Gerüchte füllen das Vakuum (LKZ, FB-Gruppen). In Anhalt-Bitterfeld kursierten unbestätigte „Alles weg“-Berichte, die später mühsam entkräftet werden mussten.'}]
      },
      k6b:{q:'Die falsche Entwarnung ist draußen. Was folgt?',
        roles:['ÖA','Recht','Krisenstab-Leitung'],
        opts:[
          {t:'Korrektur-Meldung: „Erste Bewertung war zu optimistisch, wir korrigieren“ + konkrete Handlungsempfehlung für Bürger (z.&nbsp;B. Kreditkartenabfragen beobachten), Schadensbereitschaft signalisieren', d:'Transparenz wagt.', good:true, next:'k7', fb:'Die einzige sinnvolle Bergung: Fehler einstehen, Bürger konkret schützen (Hotline, FAQ, Antivirus-Checks), sonst verliert die ÖA jede Glaubwürdigkeit für den Rest der Krise.'},
          {t:'Meldung ignorieren, einfach weitersagen', d:'Katastrophenkurs.', good:false, next:'k7', fb:'Die falsche Meldung wird zum viralen Zitat. Journalisten zitieren Sie monatelang damit. In Anhalt-Bitterfeld ist das genau passiert – die ÖA verlor jahrelang an Ruf.'}]
      },
      k7:{q:'Erpresser-Injektion: Erpresser senden eine „Videobotschaft“ (das Fake-Video unten) und drohen mit Veröffentlichung der Bürgerdaten innerhalb von 7 Tagen, wenn nicht 2 Mio. € in Bitcoin fließen. Krisenstab-Leitung: Wie reagieren Sie?',
        roles:['Krisenstab-Leitung','Recht &amp; Datenschutz','Finanzen','IT-Koordination'],
        media:'img/s1_erpesser.gif',
        mediaType:'gif',
        mediaCaption:'Fake-Videobotschaft des Erpressers (Übungsmedium, animiert): „READ-ME_FOR_DECRYPT.txt“.',
        inject:'Übungsleitung-Injektion: Erpressernachricht trifft per E-Mail an info@ilsede.de mit Links zu drei echten Bürgerdaten-Samples.',
        opts:[
          {t:'Keine Verhandlung durch die Gemeinde; Kontakt nur über Rechtsstelle, Staatsanwaltschaft/LKA informieren, Zahlung ablehnen, DSB/juristische Stellen über konkrete Bürgerdaten kümmern, Eventuell Amtshilfe (wie Anhalt-Bitterfeld: Bundeswehr/BAFA) anfragen', d:'Linie halten, Behörden einbinden.', good:true, next:'k8',
           fb:'Konservative, rechtssichere Linie: Kommunen zahlen grundsätzlich nicht; Strafverfolgung wird eingebunden; Kommunikation läuft allein über die Freigabe der Leitung. Anhalt-Bitterfeld-Warnung: „Wer einmal zahlt, gilt als zahlungswillig.“'},
          {t:'Verhandeln und über Finanzen Budget für Lösegeld vorbereiten – Zahlung spart Wochen Wiederanlauf', d:'Pragmatismus.', good:false, next:'k7b',
           fb:'Auch wenn wirtschaftlich verlockend: Zahlung finanziert künftige Angriffe, bietet keine Garantie und ist juristisch heikel. Eine solche Entscheidung wäre jedenfalls Leitung + Recht + Finanzbehörde vorbehalten – in der Praxis: nein.'},
          {t:'Erpresser kontaktieren und um Zeit verhandeln, dann entscheiden', d:'Diplomatie?', good:false, next:'k8',
           fb:'Kontakt mit Erpressern ohne Recht + Strafverfolgung ist riskant (Beweismaterial). Zumindest nicht verboten – aber es signalisiert Verhandlungsbereitschaft und verlängert die Krise.'}]
      },
      k7b:{q:'Finanzen hat die 2 Mio. € vorbereitet. Letzte Chance: Vollstrecken?',
        roles:['Krisenstab-Leitung','Finanzen','Recht'],
        opts:[
          {t:'Zahlung stornieren, Behördenlinie fahren, Notlage mit Landratsamt + Kommunalaufsicht klären', d:'Rückzug.', good:true, next:'k8', fb:'Stark: Ausstieg vor der Zahlung erzeugt keine Vorbelastung. Kommunalaufsicht + LDA werden eingebunden – genau die Aufwärtsspirale, die der Katastrophenfall organisiert.'},
          {t:'Zahlung durchführen', d:'Erpressung beliefert.', good:false, next:'k8', fb:'Sie haben der Erpressung nachgegeben. Für die Auswertung: Eskalation der Wehrlosigkeit, nächste Attacke ist wahrscheinlicher, Diskussion über legality solcher Zahlungen entsteht.'}]
      },
      k8:{q:'Letzte Phase: 5 Tage Ausfall, Entscheidung über Sicht nach vorn (Wiederanlauf + Pressekonferenz). Was zuerst?',
        roles:['Krisenstab-Leitung','IT-Koordination','ÖA','Finanzen'],
        opts:[
          {t:'Wiederanlauf nach RTO-Liste (Kap. 7), Monatspressearchiv für Pressekonferenz, Schadensermittlung (Anhalt-Bitterfeld-Lehre: Bundeswehr/BSI-Forensik), Maßnahmenliste für Kap. 9 mit Verantwortlichen', d:'Plan, Protokoll, Outreach.', good:true, next:'done',
           fb:'Exakt der Ablauf nach Kap. 9.2: Direkt-Nachbesprechung, Auswertung binnen 10 Arbeitstagen, Korrekturen ins Handbuch, Übungsnachweis fortgeschrieben.'},
          {t:'Pressekonferenz absetzen und „wir haben alles unter Kontrolle“ sagen', d:'Falscher Ton.', good:false, next:'done', fb:'Nach 5 Tagen Ausfall mit geplatzter Erpressung passt „unter Kontrolle“ nicht zu den Fakten. Journalisten werden das konterkarieren.'}]
      },
      done:{final:true}
    }
  };
