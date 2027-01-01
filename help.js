// Hilfeseite in beiden Sprachen. Sie erklärt nur, was man der App nicht von selbst ansieht.
// Ein Abschnitt hat eine Überschrift (title) und Blöcke: Text ist ein Absatz, {head, steps} eine nummerierte Anleitung.
// Namen von Knöpfen müssen so heißen wie in index.html und lang.js.
const HELP = {
  de: [
    { title: "Deine Daten", blocks: [
      "Fahrzeuge, Einträge und Fotos liegen nur in diesem Browser auf diesem Gerät. Die App schickt sie an keinen Server.",
      "Wenn du die Browserdaten löschst, sind auch deine Einträge weg. Safari kann sie außerdem von selbst löschen, wenn du die App länger nicht benutzt. Sichere sie deshalb regelmäßig.",
      "In einem anderen Browser oder auf einem anderen Gerät siehst du deine Einträge erst, wenn du dort eine Sicherung importierst."] },
    { title: "Sichern und wiederherstellen", blocks: [
      { head: "Sichern", steps: [
        "Tippe in den Einstellungen auf „Jetzt sichern“. Alle Fahrzeuge kommen samt Fotos in eine Datei.",
        "Auf dem Handy öffnet sich meist das Teilen-Menü, sonst lädt der Browser die Datei herunter.",
        "Lege die Datei am besten außerhalb dieses Geräts ab, zum Beispiel in iCloud Drive oder Dropbox."] },
      { head: "Wiederherstellen oder auf ein neues Handy wechseln", steps: [
        "Öffne die App dort, wo du die Daten brauchst, und gehe in die Einstellungen.",
        "Wähle unter „Daten importieren (JSON)“ deine Sicherung aus.",
        "Tippe auf „Alle wiederherstellen“. Schon vorhandene Fahrzeuge aus der Sicherung werden dabei überschrieben."] },
      "Große Fotos werden in der Sicherung auf 1600 Pixel verkleinert. Behalte die Originale, wenn sie dir wichtig sind."] },
    { title: "Auf den iPhone-Home-Bildschirm", blocks: [
      "Als Web-App hat CycleTwin einen eigenen Speicher. Was du in Safari eingetragen hast, erscheint dort nicht von selbst. Tippe deshalb vorher in Safari auf „Jetzt sichern“.",
      { steps: [
        "Öffne CycleTwin in Safari und tippe auf „Teilen“. Siehst du den Knopf nicht, öffne zuerst das Seitenmenü neben der Adresse.",
        "Wähle „Zum Home-Bildschirm“.",
        "Schalte „Als Web-App öffnen“ ein, falls es angezeigt wird, und tippe auf „Hinzufügen“.",
        "Öffne CycleTwin über das neue Symbol und importiere dort deine Sicherung."] },
      "Benutze danach nur noch das Symbol, sonst verteilen sich deine Einträge auf zwei Orte."] },
    { title: "So rechnet die App", blocks: [
      { head: "„ca.“ bei den Kilometern", text: "Die Kilometer pro Jahr ergeben sich aus deinen Kilometerständen. Fehlt ein Stand zum Jahreswechsel, verteilt die App die Strecke nach Tagen auf beide Jahre. Mit einem Stand vom 31. Dezember wird der Wert genau." },
      { head: "„Nächste HU“", text: "Die App rechnet ab deinem letzten Eintrag vom Typ „HU“ 24 Monate weiter. Fällig ist die HU bis zum Ende des angezeigten Monats. Gibt es noch keinen Eintrag, zählt die Erstzulassung: 24 Monate beim Motorrad, 36 beim Auto. Fehlt auch sie, schätzt die App die erste HU aus dem Baujahr." },
      "Das gilt für privat genutzte Fahrzeuge in Deutschland. Maßgeblich ist immer der Termin auf deiner Plakette."] }
  ],
  en: [
    { title: "Your data", blocks: [
      "Vehicles, entries and photos are stored only in this browser on this device. The app does not send them to any server.",
      "If you clear your browser data, your entries are gone too. Safari may also delete them by itself if you don’t use the app for a while. So back them up regularly.",
      "In another browser or on another device, you only see your entries after importing a backup there."] },
    { title: "Back up and restore", blocks: [
      { head: "Back up", steps: [
        "Tap “Back up now” in the settings. All vehicles and their photos go into one file.",
        "On a phone the share menu usually opens, otherwise the browser downloads the file.",
        "It is best to store the file somewhere other than this device, for example in iCloud Drive or Dropbox."] },
      { head: "Restore or move to a new phone", steps: [
        "Open the app where you need the data and go to the settings.",
        "Choose your backup under “Import data (JSON)”.",
        "Tap “Restore all”. Vehicles from the backup that are already there will be overwritten."] },
      "Large photos are reduced to 1600 pixels in the backup. Keep the originals if they matter to you."] },
    { title: "Add to the iPhone Home Screen", blocks: [
      "As a web app, CycleTwin has its own storage. What you entered in Safari does not appear there by itself. So tap “Back up now” in Safari first.",
      { steps: [
        "Open CycleTwin in Safari and tap “Share”. If you don’t see the button, open the page menu next to the address first.",
        "Choose “Add to Home Screen”.",
        "Turn on “Open as Web App” if it is shown, then tap “Add”.",
        "Open CycleTwin from the new icon and import your backup there."] },
      "From then on use only the icon, otherwise your entries end up in two places."] },
    { title: "How the app calculates", blocks: [
      { head: "“ca.” next to kilometres", text: "Kilometres per year are worked out from your mileage readings. If there is no reading at the turn of the year, the app spreads the distance across both years by days. A reading on 31 December makes the value exact." },
      { head: "“Next inspection (HU)”", text: "HU is the mandatory German vehicle inspection. The app counts 24 months from your last “Inspection (HU)” entry. It is due by the end of the month shown. If there is no entry yet, the first registration counts: 24 months for motorcycles, 36 for cars. If that is missing too, the app estimates the first inspection from the year of manufacture." },
      "This applies to privately used vehicles in Germany. The date on your inspection sticker always takes precedence."] }
  ]
};
