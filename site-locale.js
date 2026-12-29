const translations = new Map(([
  ['How it works', 'So funktioniert es'],
  ['Features', 'Funktionen'],
  ['Formats', 'Formate'],
  ['Additional Releases', 'Weitere Versionen'],
  ['Additional Releases ↗', 'Weitere Versionen ↗'],
  ['DOWNLOAD', 'HERUNTERLADEN'],
  ['Download app', 'App herunterladen'],
  ['Main navigation', 'Hauptnavigation'],
  ['Language', 'Sprache'],
  ['YOUR PHOTO. YOUR MODEL. FULL COLOR.', 'DEIN FOTO. DEIN MODELL. VOLLE FARBE.'],
  ['Color from', 'Farbe vom'],
  ['photo to ', 'Foto zum '],
  ['print.', 'Druck.'],
  ['Turn any 3D model into a multicolor print with a photo as your guide. Preview, tune, and export — no manual painting, no cloud uploads.', 'Verwandle jedes 3D-Modell mithilfe eines Fotos in einen mehrfarbigen Druck. Vorschau, Anpassung und Export – ohne manuelles Bemalen oder Cloud-Uploads.'],
  ['Download for your computer', 'Für deinen Computer herunterladen'],
  ['See how it works', 'So funktioniert es'],
  ['Free & open source', 'Kostenlos und Open Source'],
  ['Private by design', 'Datenschutz ist integriert'],
  ['Detecting the latest app release…', 'Neueste App-Version wird gesucht …'],
  ['ChromaForge app preview showing a colorized 3D model', 'ChromaForge-Vorschau mit einem kolorierten 3D-Modell'],
  ['Export ↗', 'Exportieren ↗'],
  ['COLORIZE MODEL', 'MODELL KOLORIEREN'],
  ['Source files', 'Quelldateien'],
  ['3D model · 2.4 MB', '3D-Modell · 2,4 MB'],
  ['Reference · 2048 px', 'Referenz · 2048 px'],
  ['Color mapping', 'Farbzuordnung'],
  ['Tri-planar projection', 'Tri-planare Projektion'],
  ['Projection plane', 'Projektionsebene'],
  ['Top', 'Oben'],
  ['Filament colors', 'Filamentfarben'],
  ['6 colors', '6 Farben'],
  ['Export format', 'Exportformat'],
  ['3MF — color + geometry', '3MF – Farbe + Geometrie'],
  ['Files stay on your device', 'Dateien bleiben auf deinem Gerät'],
  ['3D Preview', '3D-Vorschau'],
  ['Reference', 'Referenz'],
  ['84 × 110 × 84 mm', '84 × 110 × 84 mm'],
  ['Drag to orbit', 'Ziehen zum Drehen'],
  ['Scroll to zoom', 'Scrollen zum Zoomen'],
  ['Colorization updated', 'Kolorierung aktualisiert'],
  ['Reset colorization', 'Kolorierung zurücksetzen'],
  ['IMAGE-DERIVED PALETTE', 'PALETTE AUS DEM BILD'],
  ['Ready to print', 'Druckbereit'],
  ['6 filament colors', '6 Filamentfarben'],
  ['01 PHOTO-TO-PRINT WORKFLOW', '01 FOTO-ZU-DRUCK WORKFLOW'],
  ['MADE FOR YOUR WORKFLOW', 'FÜR DEINEN WORKFLOW'],
  ['3D printing files', '3D-Druckdateien'],
  ['Any reference photo', 'Jedes Referenzfoto'],
  ['Multi-filament palettes', 'Mehrfilament-Paletten'],
  ['100% on-device', '100 % lokal'],
  ['SIMPLE BY DESIGN', 'EINFACH DURCHDACHT'],
  ['From inspiration', 'Von der Inspiration'],
  ['to ', 'zum '],
  ['filament.', 'Filament.'],
  ['Skip the hours of vertex painting. ChromaForge uses your image to map color across your model, then gives you the controls to make it print-ready.', 'Spare dir stundenlanges Bemalen von Eckpunkten. ChromaForge überträgt die Farben deines Bildes auf das Modell und bietet dir die Einstellungen für den Druck.'],
  ['01 / IMPORT', '01 / IMPORTIEREN'],
  ['Bring your own', 'Bring deine Dateien mit'],
  ['Open a 3D model and any image. Drop them right into the workspace to get started.', 'Öffne ein 3D-Modell und ein beliebiges Bild. Ziehe beides in den Arbeitsbereich, um loszulegen.'],
  ['02 / COLORIZE', '02 / KOLORIEREN'],
  ['Make it yours', 'Gestalte es nach Wunsch'],
  ['Project color from the top, front, or every side. Tune the palette to match your filament count.', 'Projiziere Farben von oben, vorne oder allen Seiten. Passe die Palette an die Anzahl deiner Filamente an.'],
  ['+ controls', '+ Einstellungen'],
  ['03 / PRINT', '03 / DRUCKEN'],
  ['Ready for your slicer', 'Bereit für den Slicer'],
  ['Export color data with your model and continue in the slicer you already love.', 'Exportiere die Farbdaten mit deinem Modell und arbeite in deinem bevorzugten Slicer weiter.'],
  ['geometry only', 'nur Geometrie'],
  ['BUILT FOR MAKERS', 'FÜR MAKER GEMACHT'],
  ['Your colors.', 'Deine Farben.'],
  ['Your control.', 'Deine Kontrolle.'],
  ['A focused desktop tool that keeps the creative part simple — and the files right where they belong.', 'Ein schlankes Desktop-Tool, das Kreativität einfach hält – und deine Dateien dort lässt, wo sie hingehören.'],
  ['See every adjustment live', 'Jede Änderung live sehen'],
  ['Orbit, zoom, and inspect your model as color changes.', 'Drehe, zoome und prüfe dein Modell während sich die Farben ändern.'],
  ['Fit the palette to your printer', 'Palette an den Drucker anpassen'],
  ['Choose from 2–16 colors, extracted from your reference.', 'Wähle 2–16 Farben aus deiner Vorlage.'],
  ['Keep your files private', 'Deine Dateien bleiben privat'],
  ['Colorization runs on your computer. No uploads, no account.', 'Die Kolorierung läuft auf deinem Rechner. Keine Uploads, kein Konto.'],
  ['LIVE PREVIEW', 'LIVE-VORSCHAU'],
  ['REFERENCE', 'REFERENZ'],
  ['COLORIZED MODEL', 'KOLORIERTES MODELL'],
  ['Projection', 'Projektion'],
  ['PALETTE', 'PALETTE'],
  ['PIXEL TO POLYGON', 'VOM PIXEL ZUM POLYGON'],
  ['ALL ON YOUR DEVICE', 'ALLES LOKAL AUF DEINEM GERÄT'],
  ['PLAYS WELL WITH YOUR TOOLS', 'KOMPATIBEL MIT DEINEN TOOLS'],
  ['Bring a file.', 'Bring eine Datei.'],
  ['Leave with color.', 'Nimm Farbe mit.'],
  ['Common formats in, slicer-friendly formats out. Your original design stays yours.', 'Gängige Eingabeformate, slicerfreundliche Ausgabe. Dein Originaldesign bleibt deins.'],
  ['IMPORT MODEL', 'MODELL IMPORTIEREN'],
  ['REFERENCE IMAGE', 'REFERENZBILD'],
  ['EXPORT MODEL', 'MODELL EXPORTIEREN'],
  ['STL doesn’t store standard color data. Choose 3MF, OBJ, or AMF to preserve your colorization.', 'STL speichert keine standardisierten Farbdaten. Wähle 3MF, OBJ oder AMF, um die Farben beizubehalten.'],
  ["STL doesn't store standard color data. Choose 3MF, OBJ, or AMF to preserve your colorization.", 'STL speichert keine standardisierten Farbdaten. Wähle 3MF, OBJ oder AMF, um die Farben beizubehalten.'],
  ['READY WHEN YOU ARE', 'BEREIT, WENN DU ES BIST'],
  ['Your next print', 'Dein nächster Druck'],
  ['has more ', 'wird bunter: '],
  ['color.', 'mehr Farbe.'],
  ['Free to download. Open source forever. Start with the photo you love.', 'Kostenloser Download. Für immer Open Source. Beginne mit deinem Lieblingsfoto.'],
  ['Installer downloads appear here with each app release.', 'Hier erscheinen die Installer-Downloads für jede App-Version.'],
  ['Made for the joy of making.', 'Für die Freude am Selbermachen.'],
  ['MIT licensed · Free forever', 'MIT-Lizenz · Für immer kostenlos'],
  ['Source code ↗', 'Quellcode ↗'],
  ['Build from source ↗', 'Aus dem Quellcode bauen ↗'],
  ['Platform pages', 'Plattformseiten'],
  ['Choose another platform', 'Andere Plattform wählen'],
  ['← ChromaForge home', '← ChromaForge-Startseite'],
  ['macOS download', 'macOS herunterladen'],
  ['Windows download', 'Windows herunterladen'],
  ['Linux download', 'Linux herunterladen'],
  ['DOWNLOAD FOR MACOS', 'DOWNLOAD FÜR MACOS'],
  ['DOWNLOAD FOR WINDOWS', 'DOWNLOAD FÜR WINDOWS'],
  ['PORTABLE LINUX APPIMAGE', 'PORTABLE LINUX-APPIMAGE'],
  ['Colorful prints.', 'Farbenfrohe Drucke.'],
  ['Made on Mac.', 'Auf dem Mac erstellt.'],
  ['Made on Windows.', 'Unter Windows erstellt.'],
  ['Made on Linux.', 'Unter Linux erstellt.'],
  ['Get the universal ChromaForge app for Apple silicon and Intel Macs. Your models and reference images stay on your computer.', 'Hol dir die universelle ChromaForge-App für Apple Silicon und Intel-Macs. Deine Modelle und Referenzbilder bleiben auf deinem Rechner.'],
  ['Download the 64-bit ChromaForge installer for Windows 10 and 11. Colorize models locally and export files for your slicer.', 'Lade den 64-Bit-Installer für Windows 10 und 11 herunter. Koloriere Modelle lokal und exportiere Dateien für deinen Slicer.'],
  ['One portable AppImage for most x86_64 Linux distributions. Download it and run it directly, or use the terminal command below.', 'Ein portables AppImage für die meisten x86_64-Linux-Distributionen. Lade es herunter und starte es direkt oder nutze den Terminal-Befehl.'],
  ['Download for macOS', 'Für macOS herunterladen'],
  ['Download for Windows', 'Für Windows herunterladen'],
  ['Download Linux AppImage', 'Linux-AppImage herunterladen'],
  ['Finding the latest version…', 'Neueste Version wird gesucht …'],
  ['Checking the macOS installer.', 'macOS-Installer wird gesucht.'],
  ['Checking the Windows installer.', 'Windows-Installer wird gesucht.'],
  ['Checking the Linux AppImage.', 'Linux-AppImage wird gesucht.'],
  ['INSTALLER SHA-256', 'INSTALLER-SHA-256'],
  ['Copy', 'Kopieren'],
  ['Loading checksum…', 'Prüfsumme wird geladen …'],
  ['Use this digest to verify the downloaded DMG.', 'Prüfe den heruntergeladenen DMG mit diesem Hash.'],
  ['Use this digest to verify the downloaded installer.', 'Prüfe den heruntergeladenen Installer mit diesem Hash.'],
  ['Use this digest to verify the downloaded AppImage.', 'Prüfe das heruntergeladene AppImage mit diesem Hash.'],
  ['Universal DMG supports Apple silicon and Intel Macs.', 'Das universelle DMG unterstützt Apple Silicon und Intel-Macs.'],
  ['64-bit Windows 10 or Windows 11.', '64-Bit-Windows 10 oder Windows 11.'],
  ['x86_64 Linux · no installer or root access required.', 'x86_64-Linux · keine Installation oder Root-Rechte erforderlich.'],
  ['Open the DMG', 'DMG öffnen'],
  ['The disk image shows ChromaForge beside an Applications folder shortcut.', 'Das Image zeigt ChromaForge neben einer Verknüpfung zum Programme-Ordner.'],
  ['Drag to Applications', 'In „Programme“ ziehen'],
  ['Drag the ChromaForge app icon onto the Applications folder icon.', 'Ziehe das ChromaForge-App-Symbol auf das Symbol des Programme-Ordners.'],
  ['Remove quarantine', 'Quarantäne entfernen'],
  ['Open Terminal and run this command after copying the app:', 'Öffne das Terminal und führe diesen Befehl nach dem Kopieren der App aus:'],
  ['TERMINAL · AFTER COPYING TO APPLICATIONS', 'TERMINAL · NACH DEM KOPIEREN IN „PROGRAMME“'],
  ['Copy command', 'Befehl kopieren'],
  ['Then open ChromaForge from your Applications folder.', 'Öffne ChromaForge anschließend im Programme-Ordner.'],
  ['Security note:', 'Sicherheitshinweis:'],
  [' this removes macOS’s downloaded-app quarantine flag; it does not notarize or independently verify the app. Only run it for an installer you trust.', ' Dadurch wird die Quarantäne-Markierung von macOS entfernt; die App wird dadurch weder notarisiert noch unabhängig geprüft. Führe den Befehl nur für einen vertrauenswürdigen Installer aus.'],
  ['Run the installer', 'Installer ausführen'],
  ['Open the downloaded ChromaForge setup file.', 'Öffne die heruntergeladene ChromaForge-Installationsdatei.'],
  ['Allow installation', 'Installation erlauben'],
  ['Follow the setup prompts to install the app.', 'Folge den Installationsschritten.'],
  ['Launch ChromaForge', 'ChromaForge starten'],
  ['Find it in the Start menu and open it.', 'Öffne die App über das Startmenü.'],
  ['POWERSHELL · OPTIONAL IF WINDOWS BLOCKS THE DOWNLOAD', 'POWERSHELL · FALLS WINDOWS DEN DOWNLOAD BLOCKIERT'],
  ['Replace the example path with the full path to the downloaded ChromaForge installer.', 'Ersetze den Beispielpfad durch den vollständigen Pfad zum heruntergeladenen ChromaForge-Installer.'],
  ['Windows SmartScreen:', 'Windows SmartScreen:'],
  [' this open-source app is not code-signed yet, so Windows may show “Windows protected your PC.” Only unblock the installer if you trust this download. You can also choose ', ' Diese Open-Source-App ist noch nicht signiert; Windows kann daher „Windows hat Ihren PC geschützt“ anzeigen. Hebe die Blockierung nur auf, wenn du dem Download vertraust. Du kannst auch '],
  ['More info → Run anyway', 'Weitere Informationen → Trotzdem ausführen'],
  ['.', '.'],
  ['DOWNLOAD AND RUN IN TERMINAL', 'IM TERMINAL HERUNTERLADEN UND STARTEN'],
  ['The command fetches the latest AppImage, makes it executable, and launches it.', 'Der Befehl lädt das neueste AppImage, macht es ausführbar und startet es.'],
  ['Download', 'Herunterladen'],
  ['Save the AppImage or run the command above.', 'Speichere das AppImage oder führe den Befehl oben aus.'],
  ['Make executable', 'Ausführbar machen'],
  ['The terminal command applies the execute permission.', 'Der Terminal-Befehl setzt das Ausführungsrecht.'],
  ['Launch', 'Starten'],
  ['Run the file. No system install is needed.', 'Starte die Datei. Eine Systeminstallation ist nicht erforderlich.'],
  ['FUSE note:', 'FUSE-Hinweis:'],
  [' AppImages may need FUSE 2 compatibility libraries on some distributions. If the file does not start, install your distribution’s FUSE 2 package, or run the AppImage with ', ' Einige Distributionen benötigen FUSE-2-Kompatibilitätsbibliotheken für AppImages. Falls die Datei nicht startet, installiere das FUSE-2-Paket deiner Distribution oder starte das AppImage mit '],
  ['Free & open source · MIT license', 'Kostenlos und Open Source · MIT-Lizenz'],
  ['Free to download', 'Kostenlos herunterladen'],
  ['Open source forever', 'Für immer Open Source'],
  ['Could not load the latest installer. Please try again in a moment.', 'Der neueste Installer konnte nicht geladen werden. Bitte versuche es gleich erneut.'],
  ['SHA-256 unavailable', 'SHA-256 nicht verfügbar'],
  ['Copied', 'Kopiert'],
  ['Select and copy the command above, then paste it into Terminal.', 'Markiere den Befehl oben, kopiere ihn und füge ihn im Terminal ein.'],
  ['Select and copy the command above, then paste it into PowerShell.', 'Markiere den Befehl oben, kopiere ihn und füge ihn in PowerShell ein.'],
  ['Select and copy the SHA-256 value.', 'Markiere den SHA-256-Wert und kopiere ihn.'],
  ['Thanks for downloading ChromaForge! Your download should begin shortly.', 'Vielen Dank für den Download von ChromaForge! Der Download sollte gleich beginnen.'],
  ['Thank you for downloading ChromaForge!', 'Vielen Dank für deinen ChromaForge-Download!'],
  ['Installer coming soon', 'Installer in Kürze verfügbar'],
  ['Direct installer downloads are temporarily unavailable.', 'Direkte Installer-Downloads sind vorübergehend nicht verfügbar.'],
  ['Direct installer downloads will appear here when published.', 'Direkte Installer-Downloads erscheinen hier, sobald sie veröffentlicht sind.'],
  ['ChromaForge — Color from photo to print', 'ChromaForge — Farbe vom Foto zum Druck'],
  ['ChromaForge for macOS', 'ChromaForge für macOS'],
  ['ChromaForge for Windows', 'ChromaForge für Windows'],
  ['ChromaForge for Linux', 'ChromaForge für Linux'],
  ['Turn a photo into a multicolor 3D print. ChromaForge is a free, open-source desktop colorizer for macOS, Windows, and Linux.', 'Verwandle ein Foto in einen mehrfarbigen 3D-Druck. ChromaForge ist ein kostenloses Open-Source-Desktopprogramm für macOS, Windows und Linux.'],
  ['Download ChromaForge for macOS. Universal installer for Apple silicon and Intel Macs.', 'Lade ChromaForge für macOS herunter. Universeller Installer für Apple Silicon und Intel-Macs.'],
  ['Download ChromaForge for Windows 10 and 11, 64-bit.', 'Lade ChromaForge für Windows 10 und 11 (64 Bit) herunter.'],
  ['Download and run ChromaForge as a portable Linux AppImage.', 'Lade ChromaForge als portables Linux-AppImage herunter und starte es.'],
  ['Copied', 'Kopiert'],
  ['Download for macOS', 'Für macOS herunterladen'],
  ['Download for Windows', 'Für Windows herunterladen'],
  ['Download for Linux', 'Für Linux herunterladen'],
  ['Version ', 'Version '],
  [' · direct download', ' · direkter Download'],
  [' · released ', ' · veröffentlicht am '],
  ['. Downloads start directly from this page.', '. Der Download startet direkt auf dieser Seite.'],
  ['The macOS installer for ', 'Der macOS-Installer für '],
  ['The Windows installer for ', 'Der Windows-Installer für '],
  ['The Linux installer for ', 'Der Linux-Installer für '],
  [' is still being prepared.', ' wird noch vorbereitet.'],
  ['Ready to download ', 'Download von '],
  ['You are viewing the ', 'Du siehst den '],
  [' for macOS. Your detected device is ', ' für macOS. Dein erkanntes Gerät ist '],
  [' for Windows. Your detected device is ', ' für Windows. Dein erkanntes Gerät ist '],
  [' for Linux. Your detected device is ', ' für Linux. Dein erkanntes Gerät ist ']
]).map(([english, german]) => [english.trim(), german.trim()]));

const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
const languageParameter = ['en', 'de'].includes(requestedLanguage) ? requestedLanguage : null;
export const locale = languageParameter || (navigator.language?.toLowerCase().startsWith('de') ? 'de' : 'en');
export const t = (english, german) => locale === 'de' ? german : english;
const reverseTranslations = new Map([...translations].map(([english, german]) => [german, english]));

function localizeValue(value) {
  const trimmed = value.trim();
  const translated = locale === 'de'
    ? translations.get(trimmed)
    : reverseTranslations.get(trimmed);
  return translated ? value.replace(trimmed, translated) : value;
}

function localizeNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const translated = localizeValue(node.nodeValue);
    if (translated !== node.nodeValue) node.nodeValue = translated;
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE || ['SCRIPT', 'STYLE'].includes(node.tagName)) return;
  for (const name of ['aria-label', 'alt', 'title']) {
    const value = node.getAttribute(name);
    if (value) node.setAttribute(name, localizeValue(value));
  }
  for (const child of node.childNodes) localizeNode(child);
}

document.documentElement.lang = locale === 'de' ? 'de' : 'en';
document.title = localizeValue(document.title);
const description = document.querySelector('meta[name="description"]');
if (description) description.content = localizeValue(description.content);
localizeNode(document.body);

for (const link of document.querySelectorAll('[data-language]')) {
  link.setAttribute('aria-current', link.dataset.language === locale ? 'true' : 'false');
  const url = new URL(window.location.href);
  url.searchParams.set('lang', link.dataset.language);
  link.href = `${url.pathname}${url.search}${url.hash}`;
}

if (locale === 'de') {
  for (const link of document.querySelectorAll('a[href$=".html"]')) {
    const url = new URL(link.href, window.location.href);
    if (url.origin === window.location.origin) {
      url.searchParams.set('lang', 'de');
      link.href = `${url.pathname}${url.search}${url.hash}`;
    }
  }
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'characterData') localizeNode(record.target);
      else record.addedNodes.forEach(localizeNode);
    }
  }).observe(document.body, { childList: true, characterData: true, subtree: true });
}
