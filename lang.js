// Englische Texte. Schlüssel ist der deutsche Text aus index.html, {0} und {1} sind Platzhalter.
// Fehlt ein Eintrag, zeigt die App den deutschen Text. Gespeicherte Werte (Typ, Fahrzeugtyp, Farbe) bleiben immer deutsch.
const EN = {
  // Eintragstypen
  "Wartung/Inspektion": "Servicing", "Reparatur": "Repair", "Verschleißteile": "Wear parts", "Umbau/Zubehör": "Mods/accessories",
  "HU": "Inspection (HU)", "Pflege/Einlagerung": "Care/storage", "Sonstiges": "Other", "Kilometerstand": "Mileage",
  // Fahrzeugtypen
  "Naked Bike": "Naked bike", "Chopper": "Chopper", "Rennmaschine": "Sports bike", "Klassik": "Classic", "Reiseenduro": "Adventure bike",
  "Enduro": "Enduro", "Tourer": "Tourer", "Roller": "Scooter", "Elektro": "Electric", "Auto": "Car",
  // Akzentfarben
  "Blau": "Blue", "Petrol": "Teal", "Grün": "Green", "Ocker": "Ochre", "Orange": "Orange", "Violett": "Purple", "Pink": "Pink", "Grau": "Grey",
  // Monate
  "Jan.": "Jan", "Feb.": "Feb", "März": "Mar", "Apr.": "Apr", "Mai": "May", "Juni": "Jun", "Juli": "Jul", "Aug.": "Aug", "Sep.": "Sep", "Okt.": "Oct", "Nov.": "Nov", "Dez.": "Dec",
  // Allgemein
  "Sichern": "Save", "Abbrechen": "Cancel", "Löschen": "Delete", "Bearbeiten": "Edit", "Wirklich löschen?": "Really delete?", "Bitte wählen": "Please choose",
  "‹ Zurück": "‹ Back", "‹ Übersicht": "‹ Overview", "Ungesicherte Eingaben verwerfen?": "Discard unsaved changes?",
  // Dashboard und Details
  "Noch kein Fahrzeug angelegt.": "No vehicle added yet.", "Fahrzeug anlegen": "Add vehicle", "Fotos ({0})": "Photos ({0})",
  "Nächste HU": "Next inspection (HU)", "Keine HU eingetragen": "No inspection recorded", "Erstzulassung ergänzen": "Add first registration",
  "Erste HU": "First inspection", "Erste HU, geschätzt": "First inspection, estimated",
  "1 Monat überfällig": "1 month overdue", "{0} Monate überfällig": "{0} months overdue", "Diesen Monat fällig": "Due this month",
  "In 1 Monat fällig": "Due in 1 month", "In {0} Monaten fällig": "Due in {0} months",
  "ab {0}": "from {0}", "bis {0}": "to {0}", "ca. {0}": "ca. {0}", "Kilometer {0}": "Kilometres {0}", "Kosten {0}": "Costs {0}",
  "Stand erfassen": "Record mileage", "Details": "Details", "Kosten pro Jahr": "Costs per year", "Kilometer pro Jahr": "Kilometres per year",
  "Kosten je Eintragstyp": "Costs by entry type", "Noch keine Einträge": "No entries yet", "Noch keine Kosten": "No costs yet", "Gesamt": "Total", "{0} %": "{0}%",
  "Dafür braucht es zwei Stände mit unterschiedlichem Datum.": "This needs two mileage readings with different dates.",
  "„ca.“: über den Jahreswechsel nach Tagen verteilt. Ein Stand zum Jahresende macht den Wert genau.": "“ca.”: spread by days across the turn of the year. A reading at the end of the year makes the value exact.",
  // Timeline
  "Stand {0} km": "Mileage {0} km", "Neuer Eintrag": "New entry", "Typ filtern": "Filter by type", "Alle": "All", "Keine Einträge.": "No entries.",
  "Titel": "Title", "Datum *": "Date *", "Typ *": "Type *", "Kilometerstand *": "Mileage (km) *", "Letzter Stand: {0} km": "Last reading: {0} km",
  "Kosten in Euro": "Cost in euros", "Notiz": "Note",
  "Bitte Datum, Typ und Kilometerstand ausfüllen.": "Please fill in date, type and mileage.",
  "Bitte den Kilometerstand als ganze Zahl eingeben, zum Beispiel 12.500.": "Please enter the mileage as a whole number, for example 12,500.",
  "Bitte die Kosten als Betrag eingeben, zum Beispiel 1.200,50.": "Please enter the cost as an amount, for example 1,200.50.",
  "Zum {0} sind mindestens {1} km nötig.": "The mileage on {0} must be at least {1} km.",
  "Ein späterer Stand hat {0} km. Höher darf der Stand am {1} nicht sein.": "A later reading shows {0} km. The mileage on {1} cannot be higher than that.",
  // Garage
  "ausgewählt": "selected", "Fahrzeug hinzufügen": "Add vehicle", "Neues Fahrzeug": "New vehicle", "Anlegen": "Add", "Fahrzeug löschen": "Delete vehicle",
  "Marke": "Make", "Modell": "Model", "Marke *": "Make *", "Modell *": "Model *", "Fahrzeugtyp": "Vehicle type", "Baujahr": "Year of manufacture", "Erstzulassung": "First registration",
  "Farbe": "Colour", "Hubraum (cm³)": "Displacement (cc)", "Leistung (kW)": "Power (kW)", "Kennzeichen": "Number plate", "Reifengrößen": "Tyre sizes",
  "Besonderheiten": "Special features", "Geschichte": "History",
  "Bitte Marke, Modell und Fahrzeugtyp ausfüllen.": "Please fill in make, model and vehicle type.",
  "Wirklich löschen? Einträge in der Timeline, die mit gelöscht werden: {0}": "Really delete? Timeline entries that will be deleted too: {0}",
  // Fotos
  "Foto": "Photo", "Fotos hinzufügen": "Add photos", "Noch keine Fotos.": "No photos yet.", "Hochladen ist in dieser Ansicht nicht verfügbar.": "Uploading is not available in this view.",
  "Lade Foto {0} von {1} …": "Loading photo {0} of {1} …", "{0} Foto(s) konnten nicht hochgeladen werden.": "{0} photo(s) could not be uploaded.",
  "Sichern fehlgeschlagen. Die Fotos sind unverändert.": "Saving failed. The photos are unchanged.",
  // Einstellungen, Export und Import
  "Einstellungen": "Settings", "Version {0}": "Version {0}", "Änderungen": "Changes", "Sprache": "Language", "Akzentfarbe": "Accent colour", "Daten exportieren (JSON)": "Export data (JSON)", "Exportieren": "Export", "Noch kein Fahrzeug": "No vehicle yet",
  "Daten importieren (JSON)": "Import data (JSON)", "{0} Einträge und {1} Fotos in der Datei": "In the file: {0} entries, {1} photos",
  "Dieses Fahrzeug gibt es schon. „Ersetzen“ überschreibt seine Stammdaten und {0} vorhandene Einträge.": "This vehicle already exists. “Replace” overwrites its details and existing entries ({0}).",
  "Ersetzen": "Replace", "Als Kopie anlegen": "Add as a copy", "Importieren": "Import", "fahrzeug": "vehicle",
  "Export ist in dieser Ansicht nicht verfügbar.": "Export is not available in this view.", "Sichere Foto {0} von {1} …": "Saving photo {0} of {1} …",
  "Ein Foto ließ sich nicht laden, es wurde nichts exportiert.": "A photo could not be loaded, nothing was exported.",
  "Letzter Export: {0}": "Last export: {0}", "Noch kein Export vermerkt": "No export recorded yet", "Export fällig": "Export due",
  "Exportiert.": "Exported.", "Export nicht durchgeführt.": "Export was not completed.",
  "Alle Fahrzeuge": "All vehicles", "Mit Fotos in einer Datei": "With photos in one file", "Jetzt sichern": "Back up now", "Datei ablegen": "Store file", "CycleTwin-Sicherung": "CycleTwin-backup",
  "Die Sicherung wäre zu groß. Bitte exportiere die Fahrzeuge einzeln.": "The backup would be too large. Please export the vehicles one by one.",
  "Die Sicherung ist bereit. Tippe auf „Datei ablegen“.": "The backup is ready. Tap “Store file”.",
  "Sicherung abgebrochen.": "Backup cancelled.", "Sicherung erstellt.": "Backup created.", "Sicherung fehlgeschlagen. Es wurde keine Datei erstellt.": "Backup failed. No file was created.",
  "Sicherung erstellt, aber {0} Foto(s) ließen sich nicht lesen und fehlen darin.": "Backup created, but {0} photo(s) could not be read and are missing from it.",
  "Sicherung mit {0} Fahrzeug(en)": "Backup with {0} vehicle(s)", "Schon vorhanden, mit {0} Einträgen": "Already here, entries: {0}", "Noch nicht vorhanden": "Not here yet",
  "„Alle wiederherstellen“ überschreibt die schon vorhandenen Fahrzeuge mit dem Stand aus der Datei.": "“Restore all” overwrites the vehicles already here with the data from the file.",
  "Alle wiederherstellen": "Restore all", "Nur fehlende importieren": "Import missing ones only",
  "Fotos können in dieser Ansicht nicht hochgeladen werden, es wurde nichts importiert.": "Photos cannot be uploaded in this view, nothing was imported.",
  "Fotos ließen sich nicht hochladen, es wurde nichts importiert.": "The photos could not be uploaded, nothing was imported.",
  "Import fehlgeschlagen. Es wurde nichts geändert.": "Import failed. Nothing was changed.",
  "Die Datei ist kein gültiger Export dieser App.": "This file is not a valid export from this app.",
  // Hilfe und Hinweis beim ersten Start. Der Text der Hilfeseite steht in help.js.
  "Hilfe": "Help", "Daten, Sichern, App-Symbol und Berechnungen": "Data, backup, app icon and calculations",
  "Deine Daten bleiben hier": "Your data stays here", "Verstanden": "Got it", "Mehr in der Hilfe": "More in the help",
  "CycleTwin speichert alles nur in diesem Browser. Wenn du die Browserdaten löschst, sind deine Einträge weg. Sichere sie deshalb regelmäßig.": "CycleTwin stores everything only in this browser. If you clear your browser data, your entries are gone. So back them up regularly.",
  // Statusmeldungen
  "Lade …": "Loading …", "Sichert …": "Saving …", "Gesichert.": "Saved.", "Sichern fehlgeschlagen.": "Saving failed.", "Laden fehlgeschlagen.": "Loading failed.", "Daten werden noch geladen.": "Data is still loading.",
  "Sichern fehlgeschlagen. Deine Eingaben stehen noch hier, bitte versuche es noch einmal.": "Saving failed. Your input is still here, please try again.",
  "Löschen fehlgeschlagen. Es wurde nichts gelöscht.": "Deleting failed. Nothing was deleted.",
  "Vorschau: Eingaben werden nicht gesichert.": "Preview: your input will not be saved."
};
