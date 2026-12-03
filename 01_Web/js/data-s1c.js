/* ============ ÜBUNG 1: "RANSOMWARE IM RATHAUS" – Teil C (Tag 3 – Woche 3) ============
   Wird per Object.assign(S1.nodes, S1_NODES_C) eingehängt.
   ============================================================================ */

var S1_NODES_C = {
    n13:{ day:'Tag 3 · Donnerstag · 15:00 Uhr', phase:'Pressemitteilung',
      q:'Die Lokalpresse drängt seit Stunden auf eine Stellungnahme; erste Artikel mit Halbwissen erscheinen online. Wie verfährt die Öffentlichkeitsarbeit mit der Krisenstab-Leitung?',
      roles:['Öffentlichkeitsarbeit','Krisenstab-Leitung','Rechts- und Datenschutzstelle'],
      media:'img/s1_presse.jpg', mediaType:'img',
      mediaCaption:'Bildref.: Pressekonferenz-Mikrofone. Vorschnelle Entwarnungen kosten später Glaubwürdigkeit.',
      opts:[
        {t:'Schriftliche Pressemitteilung jetzt herausgeben: Bestätigung eines Cyberangriffs, Systeme vorsorglich getrennt, Bürgerdienste mit Einschränkungen (Website und Aushang), konkrete Bürgerhinweise (Fristen, Ansprechpartner, Vorsicht bei Anrufen mit „IT-Support“), ein benannter Sprecher, keine Angaben zu Täter, Ursache oder Lösegeld (laufende Ermittlung)', res:'komm', sev:'good',
         fb:'Eine saubere PM hat fünf Bausteine: Faktenstand, Auswirkungen für Bürger, Handlungsempfehlungen, Ansprechpartner, nächste Update-Ankündigung. Keine Spekulation über Täter und Ursache schützt die Ermittlung – und die Gemeinde davor, später korrigieren zu müssen.'},
        {t:'„Unsere Systeme sind gesichert, Bürgerdaten sind nicht betroffen“ – so eine beruhigende Meldung gebe man jetzt heraus', res:'komm', sev:'bad',
         fb:'Genau das weiß an Tag 3 niemand: Der Datenabfluss von ca. 60 MB ist erst durch die Forensik bestätigt worden. Eine voreilige Entwarnung wird mit dem ersten Leak-Datensatz widerlegt – der Glaubwürdigkeitsschaden (Anhalt-Bitterfeld lässt grüßen) ist größer als jede vorübergehende Beruhigung.'},
        {t:'Gar nichts sagen, bis alles wieder läuft – dann veröffentlicht man die Chronik des Vorfalls', res:'komm', sev:'bad',
         fb:'Gerüchte füllen jedes Vakuum, und die Erpresser kontrollieren die Narrative über ihr Leak-Portal. Wer schweigt, überlässt die Deutungshoheit anderen – Wasserstandsmeldungen in kürzeren Abständen sind besser als Perfektion am Ende.'},
        {t:'Pressemitteilung nur mündlich an die beiden Lokalredaktionen durchgeben, keine schriftliche Version verbreiten', res:'komm', sev:'warn',
         fb:'Mündliche Hintergrundgespräche ergänzen – ersetzen aber keine schriftliche Version. Ohne verbindlichen Wortlaut entstehen Zitate, die die Gemeinde später nicht mehr einordnen kann. Schriftliche Freigabe über die Krisenstab-Leitung ist der Standardweg.'},
        {t:'Eine technische Pressekonferenz ansetzen, in der die IT-Koordination den Angriff im Detail erklärt (Mailserver-Logs, Verschlüsselungsalgorithmus)', res:'komm', sev:'bad',
         fb:'Technische Details helfen Journalisten nicht – und der Gemeinde aktiv: Sie legen Einblick in die Sicherheitsarchitektur offen und können Ermittlungen stören. Sprachebene bleibt die lagebezogene Öffentlichkeitsarbeit: was, wie lange, welche Folgen, was tun.'}],
      next:'n14'},
    n14:{ day:'Woche 2 · Montag · 09:00 Uhr', phase:'Betroffeneninformation &amp; DSGVO',
      q:'Die Forensik bestätigt: 60 MB personenbezogener Daten (u. a. Name, Adresse, Steuer-ID, Bankverbindung von Bürgerinnen und Bürgern) sind abgeflossen. Die Erpressungsfrist endet morgen. Wie behandelt die Gemeinde die DSGVO-Betroffenheit?',
      roles:['Rechts- und Datenschutzstelle','Krisenstab-Leitung','Bürgermeisterin/Bürgermeister','Öffentlichkeitsarbeit'],
      opts:[
        {t:'Betroffene mit vertretbarem Aufwand einzeln informieren (Art. 34 DSGVO), parallel öffentliche Bekanntmachung mit Verhaltensempfehlungen (Kontoauszüge prüfen, Phishing-Warnung), die 72-Stunden-Meldung an die Aufsichtsbehörde war längst erfolgt – nun die Verdachtsmomente konkretisieren und die Betroffeneninformation dokumentieren', res:'fristen', sev:'good',
         fb:'Art. 34 DSGVO verlangt die Information der Betroffenen, „es sei denn, dies erfordert einen unverhältnismäßigen Aufwand“ – dann tritt die öffentliche Bekanntmachung an deren Stelle. Beides kombiniert (Direktinfo für belastbare Fälle, Bekanntmachung für die Fläche) ist die praxistaugliche und rechtssichere Lösung. Die Doku gehört in das Fallarchiv für Aufsicht und Versicherung.'},
        {t:'Auf eine Betroffeneninformation verzichten – die Daten „seien ja nur gestohlen, nicht veröffentlicht“ worden', res:'fristen', sev:'bad',
         fb:'Abfluss ist bereits eine Datenschutzverletzung – die Veröffentlichung durch die Erpresser ist nur die Zugespitzung. Wer Betroffene nicht informiert, nimmt Haftungsrisiken und den Vertrauensverlust bei der ersten Veröffentlichung in Kauf.'},
        {t:'Alle 20.000 Bürgerinnen und Bürger per Standardschreiben informieren – Sicherheitshalber', res:'fristen', sev:'warn',
         fb:'Der umgekehrte Overkill: Masseninformation ohne Prüfung der tatsächlichen Betroffenheit erzeugt Angst, Flut an Rückfragen und bindet Personal, das gerade anderswo gebraucht wird. Die Verhältnismäßigkeit (Art. 34 DSGVO) erlaubt Gesamtbekanntmachung plus gezielte Einzelinfo.'},
        {t:'Betroffeneninformation erst nach Ablauf der Erpressungsfrist – vielleicht passiert ja doch nichts', res:'fristen', sev:'bad',
         fb:'Die DSGVO-Fristen und die Fürsorgepflicht gegenüber den Bürgern laufen nicht parallel zur Täter-Uhr. Das vertrödelnde Warten verspielt die Zeit für die 72-Stunden-Nachmeldung und setzt die Gemeinde den Vorwurf des Verschleppens aus.'},
        {t:'Betroffeneninformation mit Verhaltensempfehlungen vorbereiten und unmittelbar nach der endgültigen Risikoabwägung (Leak-Frist) veröffentlichen – sämtliche Schritte datiert dokumentieren', res:'fristen', sev:'good',
         fb:'Vorbereitet und datiert dokumentiert: So bleibt die Gemeinde handlungsfähig, verpasst keine Frist und kann im Nachhinein belegen, wann welche Entscheidung mit welcher Begründung fiel. Rechtsstelle und ÖA arbeiten hier Hand in Hand.'}],
      next:'n15'},
    n15:{ day:'Woche 2 · Dienstag · 12:00 Uhr', phase:'Ultimatum verstreicht',
      q:'Das Erpresser-Ultimatum ist abgelaufen, ohne dass gezahlt wurde. Am Abend erscheinen die ersten Bürgerdaten auf dem Leak-Portal. Reaktion der Gemeinde?',
      roles:['Krisenstab-Leitung','Rechts- und Datenschutzstelle','Öffentlichkeitsarbeit','IT-Sicherheit'],
      inject:'Injektion: Regionale und überregionale Medien greifen die Veröffentlichung auf. Betroffene Bürger rufen im Rathaus an und sind verunsichert und teils verärgert.',
      opts:[
        {t:'Bereits vorbereitete Kommunikation aktivieren: Aktualisierte Website- und Aushang-Infos, Bürgertelefon mit geschulten Kräften und FAQ, Hinweise zu Kontoauszügen/Phishing, enge Abstimmung mit Polizei/Staatsanwaltschaft, was öffentlich gesagt werden darf; Sprecher-Disziplin halten', res:'komm', sev:'good',
         fb:'Der Leak ist der vorbereitete Worst Case – wer an Tag 3 die Pressearbeit sauber vorbereitet und eine Betroffenen-FAQ aufgesetzt hat, aktiviert jetzt nur noch. Das Bürgertelefon ist der wichtigste Kanal: persönliche Einordnung statt weiterer Panik in sozialen Medien.'},
        {t:'Auf die Leak-Veröffentlichung nicht reagieren – „das betreffe ja nur die Täter-Plattform“', res:'komm', sev:'bad',
         fb:'Journalisten und Bürger finden die Daten längst – die Nichtreaktion der Gemeinde wird selbst zur Story („Verwaltung schweigt zu Bürgerdaten-Leak“). Damit eskaliert die reputative Seite des Vorfalls unabhängig von der technischen.'},
        {t:'Sofort Rechtsmittel gegen das Leak-Portal prüfen lassen und alles zurückholen', res:'fristen', sev:'warn',
         fb:'Rechtliche Schritte gegen Leak-Portale gehören in die Strategie der Ermittlungsbehörden – die Gemeinde selbst hat kaum Zugriff. Nicht falsch, aber als Hauptreaktion verzichtbar: Sie bindet Kapazität, ohne die eigentliche Pflicht (Betroffenen-Information und Bürgertelefon) zu ersetzen.'},
        {t:'Bürgermeisterin/Bürgermeister tritt live in einer rasch angesetzten Pressekonferenz auf, bestätigt den Leak und ordnet die Aufklärung personell an', res:'komm', sev:'good',
         fb:'Sichtbare Führung im kritischen Moment: Die Spitze der Kommune übernimmt die Verantwortung, ohne technische Details zu liefern. Wichtig bleibt die Abstimmung mit den Ermittlern und die Verbindung zur vorliegenden Kommunikation (FAQ, Website, Bürgertelefon) – ein Mosaik statt Wildwuchs.'}],
      next:'n16'},
    n16:{ day:'Woche 2–3', phase:'Wiederanlauf &amp; Normalbetrieb',
      q:'Die neu installierten Kerndienste (AD, Kasse, E-Mail) laufen wieder, Fachanwendungen werden gestaffelt nach RTO-Liste hochgezogen. Was begleitet den Wiederanlauf organisatorisch?',
      roles:['IT-Koordination','Finanzwesen','Personalwesen','Bürgerservice','Krisenstab-Leitung'],
      opts:[
        {t:'Der Krisenstab bleibt in reduzierter Besetzung aktiv, bis der Regelbetrieb vollständig wiederhergestellt ist; tägliche Lageberichte, geschlossene Restaufgaben (Gehaltszahlungen, Fördermittel-Abrufe, Standesamtstermine), definiertes Enddatum „Störfall beendet“ mit Abschlussprotokoll', res:'forensic', sev:'good',
         fb:'Der Störfall endet nicht mit dem ersten laufenden Server, sondern mit dem dokumentierten Abschluss: Alle Fachanwendungen, alle Zahlungsläufe, alle Bürgerdienste nachweislich wieder verfügbar, Protokoll geschlossen, Störfallstufe aufgehoben. Reduzierter Stab = Führung bleibt, Ritualbelastung sinkt.'},
        {t:'Der Stab wird direkt nach dem Start der ersten Systeme aufgelöst – „ab jetzt ist es Routine“', res:'forensic', sev:'bad',
         fb:'Der Rückweg in den Normalbetrieb ist die fehleranfälligste Phase: Fachanwendungen kehren gestaffelt zurück, Bürger- und Personalfragen häufen sich, die Passwort-Resets erzeugen laufend kleine Störungen. Ohne Stab bleibt keine zentrale Verlaufs- und Entscheidungsinstanz – er bleibt solange reduziert bestehen, bis alles läuft.'},
        {t:'Alle Fachanwendungen gleichzeitig wieder hochfahren, um den Rückstand sofort komplett abzubauen', res:'forensic', sev:'warn',
         fb:'Parallel-Hochlauf überfordert die IT-Kapazität und den Helpdesk: Jede Anwendung produziert Rückfragen (Passwörter, Datenstände, Fehlfunktionen). Der gestaffelte Start nach RTO-Priorität hält den Support belastbar und Fehler beherrschbar.'},
        {t:'Übergangsweise alle Prozesse weiter auf Papier laufen lassen und schauen, dass die Systeme „fertig“ werden', res:'forensic', sev:'warn',
         fb:'Der Papiermodus ist ein Notanker, kein Dauerzustand: Jeder Paper-Tag erzeugt zusätzlich Rekonstruktionsarbeit in den Systemen. Sobald eine Fachanwendung sauber läuft, wird ihr Prozess sofort zurückgeholt – sonst verdoppelt sich der Aufwand.'}],
      next:'n17'},
    n17:{ day:'Woche 3 · Freitag', phase:'Lessons Learned &amp; Nachbereitung',
      q:'Der Regelbetrieb ist wiederhergestellt, die Ermittlungen laufen extern weiter. Wie schließt die Gemeinde die Übung/den Störfall organisatorisch ab?',
      roles:['Krisenstab-Leitung','IT-Koordination','Rechts- und Datenschutzstelle','Personalwesen','Öffentlichkeitsarbeit'],
      opts:[
        {t:'Auswertungsgespräch mit allen Beteiligten, Maßnahmenliste mit Verantwortlichen und Terminen (Kap. 9.2), Verbesserungen ins Notfallhandbuch zurückspielen (Eintrittsvektor Mail: Awareness-Training; Alerting: EDR-Feintuning; Passwortlisten: Aktualisierung; Exfiltration: DTA-Überwachung), Übungsprotokoll archivieren, Festlegung der nächsten Übung', res:'forensic', sev:'good',
         fb:'Der Wert einer Krise liegt in der institutionalisierten Nacharbeit: Was hat funktioniert (Backups, Notfallkoffer, Telefonkette), was nicht (Reaktionszeit EDR, Awareness der Belegschaft, Fristenverantwortlichkeit). Ohne Rückspiel in das Handbuch und eine datierte Maßnahmenliste bleibt die nächste Krise eine Wiederholung.'},
        {t:'Abschlussbericht nur intern in der IT-Abteilung erstellen – die Abteilung wisse schließlich, was zu tun sei', res:'forensic', sev:'bad',
         fb:'Der Vorfall war ein Organisationsvorfall, kein IT-Vorfall. Ein Abschlussbericht ohne Krisenstab, Fachbereiche und Leitung verliert die entscheidenden Aussagen (Kommunikation, Personal, Recht) – und die Maßnahmen wirken nur, wenn sie die ganze Verwaltung erreichen.'},
        {t:'Alles dokumentieren, aber keine Maßnahmen ableiten – „ein solcher Fall komme ja ohnehin nicht wieder“', res:'forensic', sev:'bad',
         fb:'Kommunen sind nach Berufsgruppen und der Realität der letzten Jahre Zielgruppe Nr. 1 für Ransomware. Ohne Maßnahmenableitung (Awareness, Backuptests, Fristenprozesse, Verträge) bleibt das Risiko vollständig bestehen – nur ohne Handlungsdruck.'},
        {t:'Auswertung durchführen, Maßnahmenliste und Handbuch-Updates vornehmen und zusätzlich eine Reality-Check-Übung in 6 Monaten terminieren, um die neuen Abläufe zu testen', res:'forensic', sev:'good',
         fb:'Die beste Form der Nachhaltigkeit: Der Wortlaut „Wir üben das in 6 Monaten wieder“ wandert mit Datum in das Protokoll. Einherjar (also diese Plattform) ist genau dafür gebaut – die nächste Übung kann direkt hier wieder anlaufen.'}],
      next:'done'}
};

/* ---------- Bewertungslogik: Handlungsfelder statt Punktekonto ---------- */
var S1_RES = {
  eskalation:{name:'Eskalation & Krisenstab', good:'Früh einberufen, klare Stufen, Protokoll von Anfang an.', part:'Grundsätzlich richtig eskaliert, aber die Störfallstufe war zunächst zu niedrig angesetzt – das kostet Reaktionszeit.', bad:'Zögerliche Eskalation kostete Reaktionszeit und Entscheidungssicherheit.'},
  material:{name:'Notfallunterlagen & Offline-Material', good:'Notfallkoffer und Offline-Listen lagen griffbereit und wurden konsequent genutzt.', part:'Der Notfallkoffer war griffbereit, aber nicht vollständig genutzt – Offline-Kopien und Fristenlisten konsequenter einsetzen.', bad:'Digitale Unterlagen waren über das betroffene Netz nicht erreichbar – Offline-Kopien fehlten oder wurden nicht genutzt.'},
  netz:{name:'Netztrennung & Backup-Schutz', good:'Segmentierte Trennung und physisch isolierte Backups haben den Wiederanlauf gesichert.', part:'Netztrennung erfolgte, aber zu grob, zu spät oder mit Restore-Risiko – die Backup-Sicherheit war teilweise in Gefahr.', bad:'Zu grob, zu spät oder gar nicht getrennt: Backups und Systeme blieben der Malware ausgeliefert.'},
  zahlung:{name:'Zahlungsverkehr & Kasse', good:'Zahlungslauf gestoppt, Papier-Kassenbetrieb etabliert, Betrugsrisiko begrenzt.', part:'Zahlungslauf wurde gestoppt, die Umsetzung blieb aber lückenhaft – Doppelprüfungen und Dokumentation nachziehen.', bad:'Zahlungen auf kompromittierter Infrastruktur: Betrugs- und Haftungsrisiken blieben bestehen.'},
  fristen:{name:'Meldepflichten & Behördenwege', good:'ZAC, Staatsanwaltschaft, DSGVO- und Versicherungsmeldungen liefen parallel und fristgerecht.', part:'Meldungen liefen an, aber nicht alle fristgerecht oder vollständig – Fristenverantwortlichkeit fester verankern.', bad:'Fristen (24 h/72 h) wurden verpasst oder Meldungen blieben aus: Aufsichts-, Versicherungs- und Haftungsfolgen.'},
  komm:{name:'Information & Kommunikation', good:'Intern vor extern, klare Kanäle, ein Sprecher, Betroffene informiert – Gerüchte blieben klein.', part:'Kommunikation lief an, aber mit Lücken oder falscher Reihenfolge – Freigaben und Kanäle disziplinierter einhalten.', bad:'Kommunikationsvakanzen oder voreilige Aussagen haben Vertrauen und Führungsfähigkeit beschädigt.'},
  losegeld:{name:'Lösegeld-Entscheidung', good:'Keine Zahlung, kein Alleingang: Recht und Ermittlungsbehörden führten den Täterkontakt.', part:'Keine Zahlung – aber im Umgang mit den Erpressern blieben Risiken (Alleingänge oder voreilige Öffentlichkeit).', bad:'Kontakt oder Zahlungsbereitschaft signalisiert: weitere Erpressungen und rechtliche Grauzonen.'},
  forensic:{name:'Forensik & Wiederanlauf', good:'Forensisch gesichert, nach RTO-Liste wieder angelaufen, Passwörter komplett erneuert, Lessons Learned fixiert.', part:'Wiederanlauf lief an, aber ohne saubere forensische Basis – Re-Infektionsrisiko und offene Ursachenfragen bleiben.', bad:'Wiederanlauf ohne forensische Basis: Re-Infektionsrisiko, unklare Ursache, keine belastbare Nachbereitung.'}
};

/* ---------- Vergleichsmaßstab: reale Kommunalfälle ---------- */
var S1_CMP = {
  cases:[
    {name:'Anhalt-Bitterfeld (Juli 2021)', facts:['Erster deutscher Landkreis, der wegen Ransomware den Katastrophenfall erklärte','Weitgehender Ausfall rund 207 Tage','Ca. 62 MB Bürgerdaten abgeflossen, Leak-Drohung per Nachricht','Keine Zahlung – Landrat: „Wer einmal zahlt, gilt als zahlungswillig“','Externe Amtshilfe, u. a. Bundeswehr']},
    {name:'Rhein-Pfalz-Kreis (Oktober 2022)', facts:['Angriff am 21.10.2022, bemerkt am 22.10. – alle 600 PCs vom Netz genommen','„Notverwaltung“ mit nicht vernetzten Rechnern eingerichtet','Normalbetrieb laut Kreis erst nach Monaten wieder herstellbar','Rund 15.000 betroffene Datensätze, keine Zahlung','Öffentliche Bürgerwarnung, u. a. wegen Kontodaten']},
    {name:'Schriesheim (April 2023)', facts:['Server verschlüsselt, Verwaltungsbetrieb weitgehend ausgefallen','Kein Kontakt zu den Erpressern aufgenommen','Daten mehrerer hundert Bürgerinnen und Bürger erschienen im Darknet','Neuaufbau der Server mit höheren Sicherheitsstandards']}
  ],
  sources:'Vergleichsfälle: Landkreis Anhalt-Bitterfeld (Juli 2021, dokumentiert im Bifröst-Projekt), Rhein-Pfalz-Kreis (Oktober 2022, u. a. Comparitech und KOMMUNAL), Stadt Schriesheim (April 2023, KommunalWiki der Heinrich-Böll-Stiftung).'
};
