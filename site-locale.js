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

const additionalTranslations = new Map([
  ['How it works', ['Comment ça marche', '工作原理', 'Cómo funciona', '使い方', '사용 방법']],
  ['Features', ['Fonctionnalités', '功能', 'Características', '機能', '기능']],
  ['Formats', ['Formats', '格式', 'Formatos', '形式', '형식']],
  ['Additional Releases', ['Autres versions', '更多版本', 'Otras versiones', 'その他のリリース', '추가 릴리스']],
  ['Additional Releases ↗', ['Autres versions ↗', '更多版本 ↗', 'Otras versiones ↗', 'その他のリリース ↗', '추가 릴리스 ↗']],
  ['DOWNLOAD', ['TÉLÉCHARGER', '下载', 'DESCARGAR', 'ダウンロード', '다운로드']],
  ['Download app', ['Télécharger l’application', '下载应用', 'Descargar la aplicación', 'アプリをダウンロード', '앱 다운로드']],
  ['Main navigation', ['Navigation principale', '主导航', 'Navegación principal', 'メインナビゲーション', '기본 탐색']],
  ['Language', ['Langue', '语言', 'Idioma', '言語', '언어']],
  ['YOUR PHOTO. YOUR MODEL. FULL COLOR.', ['VOTRE PHOTO. VOTRE MODÈLE. EN COULEUR.', '你的照片，你的模型，绚丽全彩。', 'TU FOTO. TU MODELO. A TODO COLOR.', '写真を、モデルに、フルカラーで。', '사진을 모델에, 생생한 컬러로.']],
  ['Color from', ['La couleur', '从照片', 'Color de la', '写真の色を', '사진의 색을']],
  ['photo to', ['de la photo à l’', '到', 'foto para', '3Dプリントへ', '3D 프린팅에']],
  ['print.', ['impression.', '打印。', 'imprimir.', '。', '담아.']],
  ['Turn any 3D model into a multicolor print with a photo as your guide. Preview, tune, and export — no manual painting, no cloud uploads.', ['Transformez vos modèles 3D en impressions multicolores à partir d’une photo. Prévisualisez, ajustez et exportez, sans peinture manuelle ni envoi vers le cloud.', '以照片为参考，将 3D 模型变成多彩打印作品。预览、调整并导出，无需手动涂色，也不会上传到云端。', 'Convierte cualquier modelo 3D en una impresión multicolor guiada por una foto. Previsualiza, ajusta y exporta, sin pintar a mano ni subir archivos a la nube.', '写真を参考に、3Dモデルを多色プリントに。手作業での塗装も、クラウドへのアップロードも不要です。プレビュー、調整して書き出せます。', '사진을 기준으로 3D 모델을 다색 출력물로 바꿔 보세요. 직접 칠하거나 클라우드에 업로드할 필요 없이 미리 보고 조정한 뒤 내보낼 수 있습니다.']],
  ['Download for your computer', ['Télécharger pour votre ordinateur', '下载适用于你电脑的版本', 'Descargar para tu ordenador', 'お使いのパソコン用をダウンロード', '내 컴퓨터용 다운로드']],
  ['See how it works', ['Voir le fonctionnement', '了解使用方法', 'Descubre cómo funciona', '使い方を見る', '사용 방법 보기']],
  ['Free & open source', ['Gratuit et open source', '免费开源', 'Gratis y de código abierto', '無料・オープンソース', '무료 오픈 소스']],
  ['Private by design', ['La confidentialité, dès la conception', '以隐私为核心设计', 'Privacidad desde el diseño', 'プライバシーを重視した設計', '개인정보 보호를 고려한 설계']],
  ['Detecting the latest app release…', ['Recherche de la dernière version…', '正在查找最新应用版本…', 'Buscando la última versión…', '最新バージョンを確認中…', '최신 앱 버전 확인 중…']],
  ['ChromaForge app preview showing a colorized 3D model', ['Aperçu de ChromaForge montrant un modèle 3D colorisé', 'ChromaForge 应用预览：已着色的 3D 模型', 'Vista previa de ChromaForge con un modelo 3D coloreado', '色付けした3Dモデルを表示するChromaForgeのプレビュー', '색칠된 3D 모델을 보여 주는 ChromaForge 미리 보기']],
  ['Export ↗', ['Exporter ↗', '导出 ↗', 'Exportar ↗', 'エクスポート ↗', '내보내기 ↗']],
  ['COLORIZE MODEL', ['COLORISER LE MODÈLE', '模型着色', 'COLOREAR MODELO', 'モデルをカラー化', '모델 색칠하기']],
  ['Source files', ['Fichiers source', '源文件', 'Archivos de origen', 'ソースファイル', '원본 파일']],
  ['3D model · 2.4 MB', ['Modèle 3D · 2,4 Mo', '3D 模型 · 2.4 MB', 'Modelo 3D · 2,4 MB', '3Dモデル · 2.4 MB', '3D 모델 · 2.4MB']],
  ['Reference · 2048 px', ['Référence · 2048 px', '参考图 · 2048 像素', 'Referencia · 2048 px', '参照画像 · 2048 px', '참조 이미지 · 2048px']],
  ['Color mapping', ['Mappage des couleurs', '颜色映射', 'Asignación de color', 'カラーマッピング', '색상 매핑']],
  ['Tri-planar projection', ['Projection tri-planaire', '三平面投影', 'Proyección triplanar', 'トライプラナー投影', '삼면 투영']],
  ['Projection plane', ['Plan de projection', '投影平面', 'Plano de proyección', '投影面', '투영 평면']],
  ['Top', ['Dessus', '顶部', 'Superior', '上面', '위']],
  ['Filament colors', ['Couleurs de filament', '耗材颜色', 'Colores de filamento', 'フィラメントの色', '필라멘트 색상']],
  ['6 colors', ['6 couleurs', '6 种颜色', '6 colores', '6色', '6가지 색상']],
  ['Export format', ['Format d’exportation', '导出格式', 'Formato de exportación', '書き出し形式', '내보내기 형식']],
  ['3MF — color + geometry', ['3MF — couleur + géométrie', '3MF — 颜色 + 几何体', '3MF — color + geometría', '3MF — 色 + 形状', '3MF — 색상 + 형상']],
  ['Files stay on your device', ['Vos fichiers restent sur votre appareil', '文件保留在你的设备上', 'Tus archivos permanecen en tu dispositivo', 'ファイルはお使いの端末に保存されます', '파일은 기기에 저장됩니다']],
  ['3D Preview', ['Aperçu 3D', '3D 预览', 'Vista previa 3D', '3Dプレビュー', '3D 미리 보기']],
  ['Reference', ['Référence', '参考图', 'Referencia', '参照画像', '참조 이미지']],
  ['84 × 110 × 84 mm', ['84 × 110 × 84 mm', '84 × 110 × 84 毫米', '84 × 110 × 84 mm', '84 × 110 × 84 mm', '84 × 110 × 84mm']],
  ['Drag to orbit', ['Faites glisser pour faire pivoter', '拖动以旋转视图', 'Arrastra para girar', 'ドラッグして回転', '드래그하여 회전']],
  ['Scroll to zoom', ['Faites défiler pour zoomer', '滚动以缩放', 'Desplaza para acercar o alejar', 'スクロールして拡大・縮小', '스크롤하여 확대/축소']],
  ['Colorization updated', ['Colorisation mise à jour', '着色已更新', 'Colorización actualizada', 'カラー化を更新しました', '색칠 업데이트 완료']],
  ['Reset colorization', ['Réinitialiser la colorisation', '重置着色', 'Restablecer colorización', 'カラー化をリセット', '색칠 초기화']],
  ['IMAGE-DERIVED PALETTE', ['PALETTE EXTRAITE DE L’IMAGE', '从图像提取的调色板', 'PALETA EXTRAÍDA DE LA IMAGEN', '画像から抽出したパレット', '이미지에서 추출한 팔레트']],
  ['Ready to print', ['Prêt à imprimer', '可以打印', 'Listo para imprimir', '印刷の準備完了', '출력 준비 완료']],
  ['6 filament colors', ['6 couleurs de filament', '6 种耗材颜色', '6 colores de filamento', '6色のフィラメント', '필라멘트 색상 6개']],
  ['01 PHOTO-TO-PRINT WORKFLOW', ['01 FLUX PHOTO-IMPRESSION', '01 从照片到打印', '01 FLUJO DE FOTO A IMPRESIÓN', '01 写真からプリントまで', '01 사진에서 출력까지']],
  ['MADE FOR YOUR WORKFLOW', ['CONÇU POUR VOTRE FLUX DE TRAVAIL', '为你的工作流程打造', 'DISEÑADO PARA TU FLUJO DE TRABAJO', '制作ワークフローに合わせて', '작업 흐름에 맞춘 도구']],
  ['3D printing files', ['Fichiers d’impression 3D', '3D 打印文件', 'Archivos de impresión 3D', '3Dプリントファイル', '3D 프린팅 파일']],
  ['Any reference photo', ['Toute photo de référence', '任意参考照片', 'Cualquier foto de referencia', 'あらゆる参照写真', '모든 참조 사진']],
  ['Multi-filament palettes', ['Palettes de filaments multicolores', '多色耗材调色板', 'Paletas multifilamento', 'マルチフィラメントのパレット', '다중 필라멘트 팔레트']],
  ['100% on-device', ['100 % sur votre appareil', '100% 本地处理', '100 % en tu dispositivo', 'すべて端末上で処理', '모든 처리를 기기에서 수행']],
  ['SIMPLE BY DESIGN', ['LA SIMPLICITÉ AU CŒUR DU DESIGN', '简约设计', 'SIMPLE POR DISEÑO', 'シンプルな設計', '단순함을 고려한 설계']],
  ['From inspiration', ['De l’inspiration', '从灵感', 'De la inspiración', 'ひらめきを', '영감을']],
  ['to', ['à', '到', 'al', '形にして', '실제 출력물로']],
  ['filament.', ['au filament.', '成品。', 'filamento.', '。', '만듭니다.']],
  ['Skip the hours of vertex painting. ChromaForge uses your image to map color across your model, then gives you the controls to make it print-ready.', ['Évitez des heures de peinture des sommets. ChromaForge projette les couleurs de votre image sur le modèle et vous donne les commandes pour le préparer à l’impression.', '无需花数小时逐点涂色。ChromaForge 会将图像颜色映射到模型，并提供打印前所需的调整选项。', 'Ahorra horas pintando vértices. ChromaForge asigna los colores de tu imagen al modelo y te ofrece los controles para prepararlo para imprimir.', '頂点を何時間も塗る必要はありません。ChromaForgeが画像の色をモデルに割り当て、印刷向けに調整できます。', '버텍스를 몇 시간씩 칠할 필요가 없습니다. ChromaForge가 이미지 색상을 모델에 매핑하고 출력에 맞게 조정할 수 있도록 도와줍니다.']],
  ['01 / IMPORT', ['01 / IMPORTER', '01 / 导入', '01 / IMPORTAR', '01 / 読み込み', '01 / 가져오기']],
  ['Bring your own', ['Importez vos fichiers', '导入自己的文件', 'Usa tus propios archivos', 'ファイルを読み込む', '파일 가져오기']],
  ['Open a 3D model and any image. Drop them right into the workspace to get started.', ['Ouvrez un modèle 3D et une image. Déposez-les dans l’espace de travail pour commencer.', '打开一个 3D 模型和一张图片，将它们拖入工作区即可开始。', 'Abre un modelo 3D y una imagen. Arrástralos al espacio de trabajo para empezar.', '3Dモデルと画像を開き、ワークスペースにドロップして始めましょう。', '3D 모델과 이미지를 열고 작업 공간에 놓으면 시작할 수 있습니다.']],
  ['02 / COLORIZE', ['02 / COLORISER', '02 / 着色', '02 / COLOREAR', '02 / カラー化', '02 / 색칠하기']],
  ['Make it yours', ['Personnalisez le résultat', '打造专属效果', 'Personalízalo', '自分好みに調整', '원하는 대로 조정']],
  ['Project color from the top, front, or every side. Tune the palette to match your filament count.', ['Projetez les couleurs depuis le dessus, l’avant ou tous les côtés. Ajustez la palette au nombre de filaments.', '从顶部、正面或各个方向投影颜色。调整调色板以匹配耗材数量。', 'Proyecta el color desde arriba, delante o todos los lados. Ajusta la paleta al número de filamentos.', '上面、正面、または全方向から色を投影。フィラメント数に合わせてパレットを調整できます。', '위쪽, 정면 또는 모든 면에서 색상을 투영하고 필라멘트 수에 맞게 팔레트를 조정하세요.']],
  ['+ controls', ['+ réglages', '+ 控件', '+ controles', '+ 調整', '+ 조정']],
  ['03 / PRINT', ['03 / IMPRIMER', '03 / 打印', '03 / IMPRIMIR', '03 / プリント', '03 / 출력']],
  ['Ready for your slicer', ['Prêt pour votre trancheur', '可用于切片软件', 'Listo para tu laminador', 'スライサーで使える状態に', '슬라이서에서 바로 사용']],
  ['Export color data with your model and continue in the slicer you already love.', ['Exportez les couleurs avec le modèle, puis poursuivez dans votre trancheur préféré.', '将颜色数据与模型一起导出，然后在常用的切片软件中继续。', 'Exporta los datos de color con el modelo y continúa en tu laminador favorito.', '色データをモデルと一緒に書き出して、いつものスライサーで作業を続けましょう。', '색상 데이터를 모델과 함께 내보낸 뒤 익숙한 슬라이서에서 작업을 이어가세요.']],
  ['geometry only', ['géométrie uniquement', '仅几何体', 'solo geometría', '形状のみ', '형상만']],
  ['BUILT FOR MAKERS', ['PENSÉ POUR LES CRÉATEURS', '为创客打造', 'HECHO PARA CREADORES', 'ものづくりを楽しむ人へ', '메이커를 위한 도구']],
  ['Your colors.', ['Vos couleurs.', '你的色彩。', 'Tus colores.', 'あなたの色。', '나만의 색상.']],
  ['Your control.', ['Votre maîtrise.', '由你掌控。', 'Tú decides.', '自由に調整。', '직접 조정하세요.']],
  ['A focused desktop tool that keeps the creative part simple — and the files right where they belong.', ['Un outil de bureau dédié qui simplifie la création et conserve vos fichiers là où ils doivent être.', '这款专注的桌面工具让创作更简单，文件始终留在本地。', 'Una herramienta de escritorio sencilla para crear, con tus archivos siempre en su sitio.', '創作はシンプルに、ファイルはお使いの端末に。そのためのデスクトップツールです。', '창작은 간편하게, 파일은 기기에 안전하게 보관하는 데스크톱 도구입니다.']],
  ['See every adjustment live', ['Visualisez chaque réglage en direct', '实时查看每项调整', 'Ve cada ajuste en directo', '調整結果をリアルタイムで確認', '모든 조정을 실시간으로 확인']],
  ['Orbit, zoom, and inspect your model as color changes.', ['Faites pivoter, zoomez et examinez le modèle pendant que les couleurs changent.', '在颜色变化时旋转、缩放并检查模型。', 'Gira, acerca y examina el modelo mientras cambian los colores.', '色を変更しながらモデルを回転・拡大して確認できます。', '색상이 바뀌는 동안 모델을 회전하고 확대해 살펴보세요.']],
  ['Fit the palette to your printer', ['Adaptez la palette à votre imprimante', '让调色板适配你的打印机', 'Adapta la paleta a tu impresora', 'プリンターに合わせてパレットを調整', '프린터에 맞게 팔레트 조정']],
  ['Choose from 2–16 colors, extracted from your reference.', ['Choisissez de 2 à 16 couleurs extraites de votre référence.', '从参考图中提取并选择 2–16 种颜色。', 'Elige entre 2 y 16 colores extraídos de la referencia.', '参照画像から抽出した2～16色を選べます。', '참조 이미지에서 추출한 2~16가지 색상 중 선택하세요.']],
  ['Keep your files private', ['Gardez vos fichiers privés', '保护文件隐私', 'Mantén tus archivos privados', 'ファイルのプライバシーを保護', '파일을 안전하게 보호']],
  ['Colorization runs on your computer. No uploads, no account.', ['La colorisation s’effectue sur votre ordinateur. Aucun envoi, aucun compte requis.', '着色在你的电脑上完成，无需上传文件或注册账户。', 'La colorización se ejecuta en tu ordenador. Sin cargas ni cuenta.', 'カラー化はお使いのパソコン上で行われます。アップロードもアカウントも不要です。', '색칠 작업은 컴퓨터에서 실행됩니다. 업로드나 계정이 필요 없습니다.']],
  ['LIVE PREVIEW', ['APERÇU EN DIRECT', '实时预览', 'VISTA PREVIA EN DIRECTO', 'ライブプレビュー', '실시간 미리 보기']],
  ['REFERENCE', ['RÉFÉRENCE', '参考图', 'REFERENCIA', '参照画像', '참조 이미지']],
  ['COLORIZED MODEL', ['MODÈLE COLORISÉ', '已着色模型', 'MODELO COLOREADO', 'カラー化モデル', '색칠된 모델']],
  ['Projection', ['Projection', '投影', 'Proyección', '投影', '투영']],
  ['PALETTE', ['PALETTE', '调色板', 'PALETA', 'パレット', '팔레트']],
  ['PIXEL TO POLYGON', ['DU PIXEL AU POLYGONE', '从像素到多边形', 'DEL PÍXEL AL POLÍGONO', 'ピクセルからポリゴンへ', '픽셀에서 폴리곤으로']],
  ['ALL ON YOUR DEVICE', ['TOUT SUR VOTRE APPAREIL', '全部在本地完成', 'TODO EN TU DISPOSITIVO', 'すべて端末上で処理', '모든 작업을 기기에서']],
  ['PLAYS WELL WITH YOUR TOOLS', ['COMPATIBLE AVEC VOS OUTILS', '兼容常用工具', 'COMPATIBLE CON TUS HERRAMIENTAS', '使い慣れたツールと連携', '기존 도구와 호환']],
  ['Bring a file.', ['Importez un fichier.', '导入文件。', 'Trae un archivo.', 'ファイルを読み込む。', '파일을 가져오세요.']],
  ['Leave with color.', ['Repartez avec de la couleur.', '导出彩色模型。', 'Llévate el color.', '色を付けて書き出す。', '색상을 입혀 내보내세요.']],
  ['Common formats in, slicer-friendly formats out. Your original design stays yours.', ['Importez des formats courants et exportez des fichiers compatibles avec votre trancheur. Votre création reste la vôtre.', '支持常见输入格式，导出适用于切片软件的文件。原始设计始终属于你。', 'Importa formatos habituales y exporta archivos compatibles con tu laminador. El diseño original sigue siendo tuyo.', '一般的な形式を読み込み、スライサーに適した形式で書き出せます。元のデザインはそのままです。', '일반 형식을 불러와 슬라이서 친화적인 형식으로 내보내세요. 원본 디자인은 그대로 유지됩니다.']],
  ['IMPORT MODEL', ['IMPORTER UN MODÈLE', '导入模型', 'IMPORTAR MODELO', 'モデルを読み込む', '모델 가져오기']],
  ['REFERENCE IMAGE', ['IMAGE DE RÉFÉRENCE', '参考图像', 'IMAGEN DE REFERENCIA', '参照画像', '참조 이미지']],
  ['EXPORT MODEL', ['EXPORTER LE MODÈLE', '导出模型', 'EXPORTAR MODELO', 'モデルを書き出す', '모델 내보내기']],
  ['STL doesn’t store standard color data. Choose 3MF, OBJ, or AMF to preserve your colorization.', ['Le format STL ne stocke pas les couleurs de façon standard. Choisissez 3MF, OBJ ou AMF pour conserver la colorisation.', 'STL 不支持标准颜色数据。请选择 3MF、OBJ 或 AMF 以保留着色。', 'STL no almacena colores de forma estándar. Elige 3MF, OBJ o AMF para conservarlos.', 'STLは標準の色データを保存できません。色を保持するには3MF、OBJ、AMFを選択してください。', 'STL은 표준 색상 데이터를 저장하지 않습니다. 색상을 유지하려면 3MF, OBJ 또는 AMF를 선택하세요.']],
  ['READY WHEN YOU ARE', ['PRÊT QUAND VOUS LE SEREZ', '随时开始', 'LISTO CUANDO TÚ LO ESTÉS', '準備ができたら始めましょう', '준비되면 시작하세요']],
  ['Your next print', ['Votre prochaine impression', '你的下一个打印作品', 'Tu próxima impresión', '次のプリントを', '다음 출력물을']],
  ['has more', ['a plus de', '拥有更多', 'tiene más', 'もっとカラフルに', '더욱 다채롭게']],
  ['color.', ['couleurs.', '色彩。', 'color.', '。', '만들어 보세요.']],
  ['Free to download. Open source forever. Start with the photo you love.', ['Téléchargement gratuit. Toujours open source. Commencez avec la photo que vous aimez.', '免费下载，永久开源。从你喜欢的照片开始。', 'Descarga gratuita y código abierto para siempre. Empieza con la foto que más te guste.', '無料でダウンロード。ずっとオープンソース。お気に入りの写真から始めましょう。', '무료 다운로드, 영구 오픈 소스. 좋아하는 사진으로 시작하세요.']],
  ['Installer downloads appear here with each app release.', ['Les installateurs seront disponibles ici à chaque version.', '每次发布应用新版本时，安装包都会显示在这里。', 'Los instaladores aparecerán aquí con cada versión de la aplicación.', 'アプリのリリースごとに、ここからインストーラーをダウンロードできます。', '앱이 출시될 때마다 이곳에서 설치 파일을 받을 수 있습니다.']],
  ['Made for the joy of making.', ['Conçu pour le plaisir de créer.', '为创造的乐趣而打造。', 'Hecho para disfrutar creando.', 'ものづくりの楽しさのために。', '만드는 즐거움을 위해.']],
  ['MIT licensed · Free forever', ['Licence MIT · Gratuit pour toujours', 'MIT 许可证 · 永久免费', 'Licencia MIT · Gratis para siempre', 'MITライセンス · ずっと無料', 'MIT 라이선스 · 영원히 무료']],
  ['Source code ↗', ['Code source ↗', '源代码 ↗', 'Código fuente ↗', 'ソースコード ↗', '소스 코드 ↗']],
  ['Build from source ↗', ['Compiler depuis les sources ↗', '从源代码构建 ↗', 'Compilar desde el código fuente ↗', 'ソースからビルド ↗', '소스에서 빌드 ↗']],
  ['Platform pages', ['Pages des plateformes', '平台页面', 'Páginas de plataformas', 'プラットフォーム別ページ', '플랫폼 페이지']],
  ['Choose another platform', ['Choisir une autre plateforme', '选择其他平台', 'Elige otra plataforma', '別のプラットフォームを選択', '다른 플랫폼 선택']],
  ['← ChromaForge home', ['← Accueil ChromaForge', '← ChromaForge 首页', '← Inicio de ChromaForge', '← ChromaForge ホーム', '← ChromaForge 홈']],
  ['macOS download', ['Téléchargement macOS', 'macOS 下载', 'Descarga para macOS', 'macOS版をダウンロード', 'macOS 다운로드']],
  ['Windows download', ['Téléchargement Windows', 'Windows 下载', 'Descarga para Windows', 'Windows版をダウンロード', 'Windows 다운로드']],
  ['Linux download', ['Téléchargement Linux', 'Linux 下载', 'Descarga para Linux', 'Linux版をダウンロード', 'Linux 다운로드']],
  ['DOWNLOAD FOR MACOS', ['TÉLÉCHARGER POUR MACOS', '下载 macOS 版', 'DESCARGAR PARA MACOS', 'MACOS版をダウンロード', 'MACOS용 다운로드']],
  ['DOWNLOAD FOR WINDOWS', ['TÉLÉCHARGER POUR WINDOWS', '下载 Windows 版', 'DESCARGAR PARA WINDOWS', 'WINDOWS版をダウンロード', 'WINDOWS용 다운로드']],
  ['PORTABLE LINUX APPIMAGE', ['APPIMAGE PORTABLE POUR LINUX', '便携式 Linux AppImage', 'APPIMAGE PORTABLE PARA LINUX', 'ポータブルLinux AppImage', '휴대용 Linux AppImage']],
  ['Colorful prints.', ['Des impressions colorées.', '让打印作品色彩缤纷。', 'Impresiones llenas de color.', 'カラフルなプリントを。', '다채로운 출력물을.']],
  ['Made on Mac.', ['Créé sur Mac.', '在 Mac 上创作。', 'Hecho en Mac.', 'Macで作成。', 'Mac에서 만들기.']],
  ['Made on Windows.', ['Créé sur Windows.', '在 Windows 上创作。', 'Hecho en Windows.', 'Windowsで作成。', 'Windows에서 만들기.']],
  ['Made on Linux.', ['Créé sur Linux.', '在 Linux 上创作。', 'Hecho en Linux.', 'Linuxで作成。', 'Linux에서 만들기.']],
  ['Get the universal ChromaForge app for Apple silicon and Intel Macs. Your models and reference images stay on your computer.', ['Téléchargez ChromaForge, compatible avec les Mac Apple silicon et Intel. Vos modèles et images restent sur votre ordinateur.', '下载适用于 Apple 芯片和 Intel Mac 的通用版 ChromaForge。模型和参考图片都会保留在你的电脑上。', 'Descarga ChromaForge para Mac con Apple silicon e Intel. Tus modelos e imágenes permanecen en tu ordenador.', 'AppleシリコンとIntel Macに対応したChromaForgeをダウンロード。モデルや参照画像はパソコン内に保存されます。', 'Apple Silicon 및 Intel Mac용 ChromaForge를 다운로드하세요. 모델과 참조 이미지는 컴퓨터에 보관됩니다.']],
  ['Download the 64-bit ChromaForge installer for Windows 10 and 11. Colorize models locally and export files for your slicer.', ['Téléchargez l’installateur 64 bits pour Windows 10 et 11. Colorisez vos modèles localement et exportez-les vers votre trancheur.', '下载适用于 Windows 10 和 11 的 64 位安装程序。在本地为模型着色，并导出到切片软件。', 'Descarga el instalador de 64 bits para Windows 10 y 11. Colorea modelos localmente y expórtalos a tu laminador.', 'Windows 10/11用の64ビットインストーラーをダウンロード。モデルをローカルでカラー化してスライサー用に書き出せます。', 'Windows 10 및 11용 64비트 설치 프로그램을 다운로드하세요. 모델을 로컬에서 색칠하고 슬라이서용 파일로 내보낼 수 있습니다.']],
  ['One portable AppImage for most x86_64 Linux distributions. Download it and run it directly, or use the terminal command below.', ['Un AppImage portable pour la plupart des distributions Linux x86_64. Téléchargez-le et lancez-le, ou utilisez la commande ci-dessous.', '一个适用于大多数 x86_64 Linux 发行版的便携式 AppImage。下载后直接运行，或使用下方终端命令。', 'Un AppImage portátil para la mayoría de distribuciones Linux x86_64. Descárgalo y ejecútalo o usa el comando de terminal.', '多くのx86_64 Linuxディストリビューションで使えるAppImageです。ダウンロードして実行するか、下のコマンドを使ってください。', '대부분의 x86_64 Linux 배포판에서 사용할 수 있는 AppImage입니다. 다운로드해 실행하거나 아래 터미널 명령을 사용하세요.']],
  ['Download for macOS', ['Télécharger pour macOS', '下载 macOS 版', 'Descargar para macOS', 'macOS版をダウンロード', 'macOS용 다운로드']],
  ['Download for Windows', ['Télécharger pour Windows', '下载 Windows 版', 'Descargar para Windows', 'Windows版をダウンロード', 'Windows용 다운로드']],
  ['Download Linux AppImage', ['Télécharger l’AppImage Linux', '下载 Linux AppImage', 'Descargar AppImage para Linux', 'Linux AppImageをダウンロード', 'Linux AppImage 다운로드']],
  ['Finding the latest version…', ['Recherche de la dernière version…', '正在查找最新版本…', 'Buscando la última versión…', '最新バージョンを確認中…', '최신 버전 확인 중…']],
  ['Checking the macOS installer.', ['Vérification de l’installateur macOS.', '正在检查 macOS 安装包。', 'Comprobando el instalador de macOS.', 'macOSインストーラーを確認中です。', 'macOS 설치 프로그램 확인 중입니다.']],
  ['Checking the Windows installer.', ['Vérification de l’installateur Windows.', '正在检查 Windows 安装包。', 'Comprobando el instalador de Windows.', 'Windowsインストーラーを確認中です。', 'Windows 설치 프로그램 확인 중입니다.']],
  ['Checking the Linux AppImage.', ['Vérification de l’AppImage Linux.', '正在检查 Linux AppImage。', 'Comprobando AppImage para Linux.', 'Linux AppImageを確認中です。', 'Linux AppImage 확인 중입니다.']],
  ['INSTALLER SHA-256', ['SHA-256 DE L’INSTALLATEUR', '安装包 SHA-256', 'SHA-256 DEL INSTALADOR', 'インストーラーのSHA-256', '설치 파일 SHA-256']],
  ['Copy', ['Copier', '复制', 'Copiar', 'コピー', '복사']],
  ['Loading checksum…', ['Chargement de la somme de contrôle…', '正在加载校验和…', 'Cargando suma de comprobación…', 'チェックサムを読み込み中…', '체크섬 불러오는 중…']],
  ['Use this digest to verify the downloaded DMG.', ['Utilisez cette empreinte pour vérifier le DMG téléchargé.', '使用此摘要校验下载的 DMG。', 'Usa este resumen para verificar el DMG descargado.', 'このハッシュでダウンロードしたDMGを検証できます。', '이 해시로 다운로드한 DMG를 확인하세요.']],
  ['Use this digest to verify the downloaded installer.', ['Utilisez cette empreinte pour vérifier l’installateur téléchargé.', '使用此摘要校验下载的安装程序。', 'Usa este resumen para verificar el instalador descargado.', 'このハッシュでダウンロードしたインストーラーを検証できます。', '이 해시로 다운로드한 설치 파일을 확인하세요.']],
  ['Use this digest to verify the downloaded AppImage.', ['Utilisez cette empreinte pour vérifier l’AppImage téléchargée.', '使用此摘要校验下载的 AppImage。', 'Usa este resumen para verificar el AppImage descargado.', 'このハッシュでダウンロードしたAppImageを検証できます。', '이 해시로 다운로드한 AppImage를 확인하세요.']],
  ['Universal DMG supports Apple silicon and Intel Macs.', ['Le DMG universel prend en charge les Mac Apple silicon et Intel.', '通用 DMG 支持 Apple 芯片和 Intel Mac。', 'El DMG universal es compatible con Mac Apple silicon e Intel.', 'ユニバーサルDMGはAppleシリコンとIntel Macに対応しています。', '유니버설 DMG는 Apple Silicon 및 Intel Mac을 지원합니다.']],
  ['64-bit Windows 10 or Windows 11.', ['Windows 10 ou 11 64 bits.', '64 位 Windows 10 或 Windows 11。', 'Windows 10 u 11 de 64 bits.', '64ビット版Windows 10またはWindows 11。', '64비트 Windows 10 또는 Windows 11.']],
  ['x86_64 Linux · no installer or root access required.', ['Linux x86_64 · aucun installateur ni accès root requis.', 'x86_64 Linux · 无需安装程序或 root 权限。', 'Linux x86_64 · no requiere instalador ni acceso root.', 'x86_64 Linux · インストーラーやroot権限は不要です。', 'x86_64 Linux · 설치 프로그램이나 root 권한이 필요 없습니다.']],
  ['Open the DMG', ['Ouvrir le DMG', '打开 DMG', 'Abre el DMG', 'DMGを開く', 'DMG 열기']],
  ['The disk image shows ChromaForge beside an Applications folder shortcut.', ['L’image disque affiche ChromaForge à côté d’un raccourci vers le dossier Applications.', '磁盘映像中会显示 ChromaForge 和“应用程序”文件夹快捷方式。', 'La imagen de disco muestra ChromaForge junto a un acceso a Aplicaciones.', 'ディスクイメージ内のChromaForgeアイコンを「アプリケーション」フォルダにドラッグします。', '디스크 이미지에 ChromaForge와 응용 프로그램 폴더 바로 가기가 표시됩니다.']],
  ['Drag to Applications', ['Faire glisser vers Applications', '拖到“应用程序”文件夹', 'Arrastra a Aplicaciones', 'アプリケーションにドラッグ', '응용 프로그램으로 드래그']],
  ['Drag the ChromaForge app icon onto the Applications folder icon.', ['Faites glisser ChromaForge sur l’icône du dossier Applications.', '将 ChromaForge 图标拖到“应用程序”文件夹图标上。', 'Arrastra ChromaForge al icono de la carpeta Aplicaciones.', 'ChromaForgeのアイコンを「アプリケーション」フォルダにドラッグします。', 'ChromaForge 아이콘을 응용 프로그램 폴더 아이콘으로 드래그하세요.']],
  ['Remove quarantine', ['Supprimer la quarantaine', '移除隔离属性', 'Quitar la cuarentena', '隔離属性を解除', '격리 속성 제거']],
  ['Open Terminal and run this command after copying the app:', ['Après avoir copié l’application, ouvrez Terminal et exécutez cette commande :', '复制应用后，打开终端并运行以下命令：', 'Después de copiar la aplicación, abre Terminal y ejecuta este comando:', 'アプリをコピーした後、ターミナルを開いて次のコマンドを実行します。', '앱을 복사한 후 터미널을 열고 다음 명령을 실행하세요.']],
  ['TERMINAL · AFTER COPYING TO APPLICATIONS', ['TERMINAL · APRÈS LA COPIE DANS APPLICATIONS', '终端 · 复制到“应用程序”后', 'TERMINAL · DESPUÉS DE COPIAR A APLICACIONES', 'ターミナル · アプリケーションにコピーした後', '터미널 · 응용 프로그램으로 복사한 후']],
  ['Copy command', ['Copier la commande', '复制命令', 'Copiar comando', 'コマンドをコピー', '명령 복사']],
  ['Then open ChromaForge from your Applications folder.', ['Ouvrez ensuite ChromaForge depuis le dossier Applications.', '然后从“应用程序”文件夹打开 ChromaForge。', 'Después, abre ChromaForge desde Aplicaciones.', 'その後、「アプリケーション」フォルダからChromaForgeを開きます。', '그런 다음 응용 프로그램 폴더에서 ChromaForge를 여세요.']],
  ['Security note:', ['Note de sécurité :', '安全提示：', 'Nota de seguridad:', 'セキュリティに関する注意：', '보안 안내:']],
  [' this removes macOS’s downloaded-app quarantine flag; it does not notarize or independently verify the app. Only run it for an installer you trust.', [' cette commande retire le marqueur de quarantaine macOS ; elle ne notarise pas l’application et ne la vérifie pas indépendamment. N’exécutez-la que si vous faites confiance à l’installateur.', ' 此命令会移除 macOS 下载应用的隔离标记，但不会对应用进行公证或独立验证。仅在信任安装包时运行。', ' este comando quita la marca de cuarentena de macOS, pero no notariza ni verifica la aplicación de forma independiente. Ejecútalo solo si confías en el instalador.', ' この操作はmacOSの隔離属性を削除しますが、アプリの公証や独立した検証は行いません。信頼できるインストーラーに対してのみ実行してください。', ' 이 명령은 macOS 다운로드 앱의 격리 표시를 제거하지만 앱을 공증하거나 독립적으로 확인하지는 않습니다. 신뢰하는 설치 파일에만 실행하세요.']],
  ['Run the installer', ['Lancer l’installateur', '运行安装程序', 'Ejecutar el instalador', 'インストーラーを実行', '설치 프로그램 실행']],
  ['Open the downloaded ChromaForge setup file.', ['Ouvrez le fichier d’installation ChromaForge téléchargé.', '打开下载的 ChromaForge 安装文件。', 'Abre el archivo de instalación descargado de ChromaForge.', 'ダウンロードしたChromaForgeのセットアップファイルを開きます。', '다운로드한 ChromaForge 설치 파일을 여세요.']],
  ['Allow installation', ['Autoriser l’installation', '允许安装', 'Permitir la instalación', 'インストールを許可', '설치 허용']],
  ['Follow the setup prompts to install the app.', ['Suivez les étapes du programme d’installation.', '按照安装程序提示完成安装。', 'Sigue las instrucciones para instalar la aplicación.', '画面の指示に従ってアプリをインストールします。', '설치 안내에 따라 앱을 설치하세요.']],
  ['Launch ChromaForge', ['Lancer ChromaForge', '启动 ChromaForge', 'Iniciar ChromaForge', 'ChromaForgeを起動', 'ChromaForge 실행']],
  ['Find it in the Start menu and open it.', ['Recherchez l’application dans le menu Démarrer et ouvrez-la.', '在“开始”菜单中找到并打开应用。', 'Búscala en el menú Inicio y ábrela.', 'スタートメニューからアプリを開きます。', '시작 메뉴에서 앱을 찾아 여세요.']],
  ['POWERSHELL · OPTIONAL IF WINDOWS BLOCKS THE DOWNLOAD', ['POWERSHELL · SI WINDOWS BLOQUE LE TÉLÉCHARGEMENT', 'POWERSHELL · Windows 阻止下载时可选', 'POWERSHELL · OPCIONAL SI WINDOWS BLOQUEA LA DESCARGA', 'POWERSHELL · Windowsがダウンロードをブロックした場合', 'POWERSHELL · Windows가 다운로드를 차단한 경우']],
  ['Replace the example path with the full path to the downloaded ChromaForge installer.', ['Remplacez le chemin d’exemple par le chemin complet de l’installateur téléchargé.', '将示例路径替换为下载的 ChromaForge 安装程序的完整路径。', 'Sustituye la ruta de ejemplo por la ruta completa del instalador descargado.', '例のパスを、ダウンロードしたChromaForgeインストーラーの完全なパスに置き換えます。', '예시 경로를 다운로드한 ChromaForge 설치 파일의 전체 경로로 바꾸세요.']],
  ['Windows SmartScreen:', ['Windows SmartScreen :', 'Windows SmartScreen：', 'Windows SmartScreen:', 'Windows SmartScreen：', 'Windows SmartScreen:']],
  [' this open-source app is not code-signed yet, so Windows may show “Windows protected your PC.” Only unblock the installer if you trust this download. You can also choose ', [' cette application open source n’est pas encore signée ; Windows peut afficher « Windows a protégé votre ordinateur ». Ne débloquez l’installateur que si vous faites confiance au téléchargement. Vous pouvez aussi choisir ', ' 此开源应用尚未进行代码签名，因此 Windows 可能显示“Windows 已保护你的电脑”。仅在信任此下载时解除安装程序阻止。你也可以选择 ', ' esta aplicación de código abierto aún no está firmada, por lo que Windows puede mostrar «Windows protegió tu PC». Desbloquea el instalador solo si confías en esta descarga. También puedes elegir ', ' このオープンソースアプリはまだコード署名されていないため、Windowsに「PCが保護されました」と表示される場合があります。信頼できるダウンロードの場合のみブロックを解除してください。次の方法も選べます：', ' 이 오픈 소스 앱은 아직 코드 서명되지 않아 Windows에서 “PC 보호” 경고가 표시될 수 있습니다. 이 다운로드를 신뢰하는 경우에만 설치 파일 차단을 해제하세요. 다음 방법도 선택할 수 있습니다:']],
  ['More info → Run anyway', ['Plus d’informations → Exécuter quand même', '更多信息 → 仍要运行', 'Más información → Ejecutar de todas formas', '詳細情報 → 実行', '자세한 정보 → 실행']],
  ['DOWNLOAD AND RUN IN TERMINAL', ['TÉLÉCHARGER ET LANCER DANS LE TERMINAL', '在终端中下载并运行', 'DESCARGAR Y EJECUTAR EN LA TERMINAL', 'ターミナルでダウンロードして実行', '터미널에서 다운로드 및 실행']],
  ['The command fetches the latest AppImage, makes it executable, and launches it.', ['La commande télécharge le dernier AppImage, le rend exécutable et le lance.', '该命令会下载最新 AppImage、赋予执行权限并启动它。', 'El comando descarga el AppImage más reciente, le da permiso de ejecución y lo inicia.', 'このコマンドは最新のAppImageを取得し、実行可能にして起動します。', '명령이 최신 AppImage를 내려받아 실행 권한을 설정하고 실행합니다.']],
  ['Download', ['Télécharger', '下载', 'Descargar', 'ダウンロード', '다운로드']],
  ['Save the AppImage or run the command above.', ['Enregistrez l’AppImage ou exécutez la commande ci-dessus.', '保存 AppImage，或运行上方命令。', 'Guarda el AppImage o ejecuta el comando anterior.', 'AppImageを保存するか、上のコマンドを実行してください。', 'AppImage를 저장하거나 위 명령을 실행하세요.']],
  ['Make executable', ['Rendre exécutable', '赋予执行权限', 'Dar permiso de ejecución', '実行権限を付与', '실행 권한 부여']],
  ['The terminal command applies the execute permission.', ['La commande du terminal ajoute le droit d’exécution.', '终端命令会添加执行权限。', 'El comando de terminal añade el permiso de ejecución.', 'ターミナルコマンドで実行権限を付与します。', '터미널 명령으로 실행 권한을 설정합니다.']],
  ['Launch', ['Lancer', '启动', 'Iniciar', '起動', '실행']],
  ['Run the file. No system install is needed.', ['Lancez le fichier. Aucune installation système n’est nécessaire.', '运行该文件即可，无需安装到系统。', 'Ejecuta el archivo. No hace falta instalarlo en el sistema.', 'ファイルを実行します。システムへのインストールは不要です。', '파일을 실행하세요. 시스템에 설치할 필요가 없습니다.']],
  ['FUSE note:', ['À propos de FUSE :', 'FUSE 提示：', 'Nota sobre FUSE:', 'FUSEに関する注意：', 'FUSE 안내:']],
  [' AppImages may need FUSE 2 compatibility libraries on some distributions. If the file does not start, install your distribution’s FUSE 2 package, or run the AppImage with ', [' Certaines distributions nécessitent les bibliothèques de compatibilité FUSE 2. Si le fichier ne démarre pas, installez le paquet FUSE 2 de votre distribution ou lancez l’AppImage avec ', ' 某些发行版可能需要 FUSE 2 兼容库。如果文件无法启动，请安装发行版提供的 FUSE 2 软件包，或使用以下方式运行 AppImage：', ' Algunas distribuciones necesitan bibliotecas de compatibilidad FUSE 2. Si el archivo no se inicia, instala el paquete FUSE 2 de tu distribución o ejecuta AppImage con ', ' ディストリビューションによってはFUSE 2互換ライブラリが必要です。起動しない場合はFUSE 2パッケージをインストールするか、次の方法でAppImageを実行してください：', ' 일부 배포판에서는 FUSE 2 호환 라이브러리가 필요할 수 있습니다. 실행되지 않으면 배포판의 FUSE 2 패키지를 설치하거나 다음 방식으로 AppImage를 실행하세요:']],
  ['Free & open source · MIT license', ['Gratuit et open source · Licence MIT', '免费开源 · MIT 许可证', 'Gratis y de código abierto · Licencia MIT', '無料・オープンソース · MITライセンス', '무료 오픈 소스 · MIT 라이선스']],
  ['Free to download', ['Téléchargement gratuit', '免费下载', 'Descarga gratuita', '無料ダウンロード', '무료 다운로드']],
  ['Open source forever', ['Toujours open source', '永久开源', 'Código abierto para siempre', 'ずっとオープンソース', '영구 오픈 소스']],
  ['Could not load the latest installer. Please try again in a moment.', ['Impossible de charger le dernier installateur. Réessayez dans un instant.', '无法加载最新安装包，请稍后重试。', 'No se pudo cargar el instalador más reciente. Inténtalo de nuevo en un momento.', '最新のインストーラーを読み込めませんでした。しばらくしてから再試行してください。', '최신 설치 파일을 불러오지 못했습니다. 잠시 후 다시 시도하세요.']],
  ['SHA-256 unavailable', ['SHA-256 indisponible', 'SHA-256 不可用', 'SHA-256 no disponible', 'SHA-256を利用できません', 'SHA-256을 사용할 수 없습니다']],
  ['Copied', ['Copié', '已复制', 'Copiado', 'コピーしました', '복사됨']],
  ['Select and copy the command above, then paste it into Terminal.', ['Sélectionnez et copiez la commande ci-dessus, puis collez-la dans Terminal.', '选择并复制上方命令，然后粘贴到终端中。', 'Selecciona y copia el comando anterior y pégalo en Terminal.', '上のコマンドを選択してコピーし、ターミナルに貼り付けます。', '위 명령을 선택해 복사한 다음 터미널에 붙여 넣으세요.']],
  ['Select and copy the command above, then paste it into PowerShell.', ['Sélectionnez et copiez la commande ci-dessus, puis collez-la dans PowerShell.', '选择并复制上方命令，然后粘贴到 PowerShell 中。', 'Selecciona y copia el comando anterior y pégalo en PowerShell.', '上のコマンドを選択してコピーし、PowerShellに貼り付けます。', '위 명령을 선택해 복사한 다음 PowerShell에 붙여 넣으세요.']],
  ['Select and copy the SHA-256 value.', ['Sélectionnez et copiez la valeur SHA-256.', '选择并复制 SHA-256 值。', 'Selecciona y copia el valor SHA-256.', 'SHA-256値を選択してコピーします。', 'SHA-256 값을 선택해 복사하세요.']],
  ['Thanks for downloading ChromaForge! Your download should begin shortly.', ['Merci d’avoir téléchargé ChromaForge ! Le téléchargement va commencer.', '感谢下载 ChromaForge！下载即将开始。', '¡Gracias por descargar ChromaForge! La descarga comenzará en breve.', 'ChromaForgeをダウンロードいただきありがとうございます。まもなくダウンロードが始まります。', 'ChromaForge를 다운로드해 주셔서 감사합니다! 곧 다운로드가 시작됩니다.']],
  ['Thank you for downloading ChromaForge!', ['Merci d’avoir téléchargé ChromaForge !', '感谢下载 ChromaForge！', '¡Gracias por descargar ChromaForge!', 'ChromaForgeをダウンロードいただきありがとうございます！', 'ChromaForge를 다운로드해 주셔서 감사합니다!']],
  ['Installer coming soon', ['Installateur bientôt disponible', '安装包即将推出', 'Instalador próximamente', 'インストーラーは近日公開', '설치 파일 준비 중']],
  ['Direct installer downloads are temporarily unavailable.', ['Le téléchargement direct est temporairement indisponible.', '直接下载安装包暂时不可用。', 'Las descargas directas no están disponibles temporalmente.', 'インストーラーの直接ダウンロードは一時的に利用できません。', '설치 파일 직접 다운로드를 일시적으로 사용할 수 없습니다.']],
  ['Direct installer downloads will appear here when published.', ['Les téléchargements directs apparaîtront ici dès leur publication.', '发布后可在此直接下载安装包。', 'Las descargas directas aparecerán aquí cuando se publiquen.', '公開後、ここからインストーラーを直接ダウンロードできます。', '공개되면 여기에서 설치 파일을 직접 받을 수 있습니다.']],
  ['ChromaForge — Color from photo to print', ['ChromaForge — De la photo à l’impression couleur', 'ChromaForge — 从照片到彩色打印', 'ChromaForge — Del color de la foto a la impresión', 'ChromaForge — 写真の色をプリントへ', 'ChromaForge — 사진의 색을 출력으로']],
  ['ChromaForge for macOS', ['ChromaForge pour macOS', '适用于 macOS 的 ChromaForge', 'ChromaForge para macOS', 'macOS版ChromaForge', 'macOS용 ChromaForge']],
  ['ChromaForge for Windows', ['ChromaForge pour Windows', '适用于 Windows 的 ChromaForge', 'ChromaForge para Windows', 'Windows版ChromaForge', 'Windows용 ChromaForge']],
  ['ChromaForge for Linux', ['ChromaForge pour Linux', '适用于 Linux 的 ChromaForge', 'ChromaForge para Linux', 'Linux版ChromaForge', 'Linux용 ChromaForge']],
  ['Turn a photo into a multicolor 3D print. ChromaForge is a free, open-source desktop colorizer for macOS, Windows, and Linux.', ['Transformez une photo en impression 3D multicolore. ChromaForge est un outil de colorisation gratuit et open source pour macOS, Windows et Linux.', '将照片变成多色 3D 打印作品。ChromaForge 是适用于 macOS、Windows 和 Linux 的免费开源桌面着色工具。', 'Convierte una foto en una impresión 3D multicolor. ChromaForge es una herramienta gratuita y de código abierto para macOS, Windows y Linux.', '写真を多色3Dプリントに。ChromaForgeはmacOS、Windows、Linux向けの無料オープンソースデスクトップカラー化ツールです。', '사진을 다색 3D 출력물로 바꿔 보세요. ChromaForge는 macOS, Windows, Linux용 무료 오픈 소스 데스크톱 색칠 도구입니다.']],
  ['Download ChromaForge for macOS. Universal installer for Apple silicon and Intel Macs.', ['Téléchargez ChromaForge pour macOS. Installateur universel pour Mac Apple silicon et Intel.', '下载适用于 macOS 的 ChromaForge。通用安装包支持 Apple 芯片和 Intel Mac。', 'Descarga ChromaForge para macOS. Instalador universal para Mac con Apple silicon e Intel.', 'macOS版ChromaForgeをダウンロード。AppleシリコンとIntel Macに対応したインストーラーです。', 'macOS용 ChromaForge를 다운로드하세요. Apple Silicon 및 Intel Mac을 위한 통합 설치 프로그램입니다.']],
  ['Download ChromaForge for Windows 10 and 11, 64-bit.', ['Téléchargez ChromaForge pour Windows 10 et 11 64 bits.', '下载适用于 64 位 Windows 10 和 11 的 ChromaForge。', 'Descarga ChromaForge para Windows 10 y 11 de 64 bits.', '64ビット版Windows 10/11用ChromaForgeをダウンロード。', '64비트 Windows 10 및 11용 ChromaForge를 다운로드하세요.']],
  ['Download and run ChromaForge as a portable Linux AppImage.', ['Téléchargez et lancez ChromaForge sous forme d’AppImage portable pour Linux.', '以便携式 Linux AppImage 的形式下载并运行 ChromaForge。', 'Descarga y ejecuta ChromaForge como AppImage portátil para Linux.', 'ポータブルLinux AppImageとしてChromaForgeをダウンロードして実行します。', '휴대용 Linux AppImage로 ChromaForge를 내려받아 실행하세요.']],
  ['macOS universal DMG', ['DMG universel macOS', 'macOS 通用 DMG', 'DMG universal de macOS', 'macOSユニバーサルDMG', 'macOS 유니버설 DMG']],
  ['Windows 64-bit installer', ['Installateur Windows 64 bits', 'Windows 64 位安装程序', 'Instalador de Windows de 64 bits', 'Windows 64ビットインストーラー', 'Windows 64비트 설치 프로그램']],
  ['Linux AppImage', ['AppImage Linux', 'Linux AppImage', 'AppImage para Linux', 'Linux AppImage', 'Linux AppImage']],
  ['Version ', ['Version ', '版本 ', 'Versión ', 'バージョン', '버전 ']],
  [' · direct download', [' · téléchargement direct', ' · 直接下载', ' · descarga directa', ' · 直接ダウンロード', ' · 직접 다운로드']],
  [' · released ', [' · publiée le ', ' · 发布于 ', ' · publicada el ', ' · 公開日 ', ' · 출시일 ']],
  ['. Downloads start directly from this page.', ['. Le téléchargement démarre directement depuis cette page.', '。可直接从此页面开始下载。', '. La descarga comienza directamente desde esta página.', '。このページから直接ダウンロードできます。', '. 이 페이지에서 바로 다운로드가 시작됩니다.']],
  ['The macOS installer for ', ['L’installateur macOS pour ', 'macOS 安装包 ', 'El instalador de macOS para ', 'macOSインストーラー（', 'macOS 설치 프로그램 ']],
  ['The Windows installer for ', ['L’installateur Windows pour ', 'Windows 安装包 ', 'El instalador de Windows para ', 'Windowsインストーラー（', 'Windows 설치 프로그램 ']],
  ['The Linux installer for ', ['L’installateur Linux pour ', 'Linux 安装包 ', 'El instalador de Linux para ', 'Linuxインストーラー（', 'Linux 설치 프로그램 ']],
  [' is still being prepared.', [' est en cours de préparation.', '仍在准备中。', ' aún se está preparando.', '）は準備中です。', '이(가) 준비 중입니다.']],
  ['Ready to download ', ['Prêt à télécharger : ', '可下载：', 'Listo para descargar: ', 'ダウンロードできます：', '다운로드 준비 완료: ']],
  ['You are viewing the ', ['Vous consultez ', '当前查看的是', 'Estás viendo ', '表示中：', '현재 보고 있는 항목: ']],
  [' for macOS. Your detected device is ', [' pour macOS. Votre appareil détecté est ', '（macOS 版）。检测到的设备是', ' para macOS. El dispositivo detectado es ', '（macOS版）。検出された端末：', ' (macOS용). 감지된 기기: ']],
  [' for Windows. Your detected device is ', [' pour Windows. Votre appareil détecté est ', '（Windows 版）。检测到的设备是', ' para Windows. El dispositivo detectado es ', '（Windows版）。検出された端末：', ' (Windows용). 감지된 기기: ']],
  [' for Linux. Your detected device is ', [' pour Linux. Votre appareil détecté est ', '（Linux 版）。检测到的设备是', ' para Linux. El dispositivo detectado es ', '（Linux版）。検出された端末：', ' (Linux용). 감지된 기기: ']]
].map(([english, [french, chinese, spanish, japanese, korean]]) => [
  english.trim(),
  { fr: french.trim(), zh: chinese.trim(), es: spanish.trim(), ja: japanese.trim(), ko: korean.trim() }
]));

const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
const supportedLanguages = ['en', 'de', 'fr', 'zh', 'es', 'ja', 'ko'];
const languageParameter = supportedLanguages.includes(requestedLanguage) ? requestedLanguage : null;
const browserLanguage = (navigator.language || 'en').toLowerCase().split('-')[0];
export const locale = languageParameter || (supportedLanguages.includes(browserLanguage) ? browserLanguage : 'en');

function translateDynamic(english) {
  const text = english.trim();
  let match = /^Ready to download (.+) \((\d+) MB\)\.$/.exec(text);
  if (match) {
    const templates = {
      fr: `Téléchargement prêt : ${match[1]} (${match[2]} Mo).`,
      zh: `已准备好下载 ${match[1]}（${match[2]} MB）。`,
      es: `Descarga lista: ${match[1]} (${match[2]} MB).`,
      ja: `ダウンロードの準備ができました：${match[1]}（${match[2]} MB）。`,
      ko: `다운로드 준비 완료: ${match[1]} (${match[2]}MB).`
    };
    return templates[locale];
  }
  match = /^Thank you for downloading ChromaForge! Your download should begin shortly\.$/.exec(text);
  if (match) {
    return {
      fr: 'Merci d’avoir téléchargé ChromaForge ! Le téléchargement va commencer.',
      zh: '感谢下载 ChromaForge！下载即将开始。',
      es: '¡Gracias por descargar ChromaForge! La descarga comenzará en breve.',
      ja: 'ChromaForgeをダウンロードいただきありがとうございます。まもなくダウンロードが始まります。',
      ko: 'ChromaForge를 다운로드해 주셔서 감사합니다! 곧 다운로드가 시작됩니다.'
    }[locale];
  }
  match = /^Version (.+?)(?: · (.+?))? · direct download$/.exec(text);
  if (match) {
    const templates = {
      fr: `Version ${match[1]}${match[2] ? ` · ${match[2]}` : ''} · téléchargement direct`,
      zh: `版本 ${match[1]}${match[2] ? ` · ${match[2]}` : ''} · 直接下载`,
      es: `Versión ${match[1]}${match[2] ? ` · ${match[2]}` : ''} · descarga directa`,
      ja: `バージョン${match[1]}${match[2] ? ` · ${match[2]}` : ''} · 直接ダウンロード`,
      ko: `버전 ${match[1]}${match[2] ? ` · ${match[2]}` : ''} · 직접 다운로드`
    };
    return templates[locale];
  }
  match = /^Version (.+?)(?: · released (.+?))?\. Downloads start directly from this page\.$/.exec(text);
  if (match) {
    const templates = {
      fr: `Version ${match[1]}${match[2] ? ` · publiée le ${match[2]}` : ''}. Le téléchargement démarre directement depuis cette page.`,
      zh: `版本 ${match[1]}${match[2] ? ` · 发布于 ${match[2]}` : ''}。可直接从此页面下载。`,
      es: `Versión ${match[1]}${match[2] ? ` · publicada el ${match[2]}` : ''}. La descarga comienza directamente desde esta página.`,
      ja: `バージョン${match[1]}${match[2] ? ` · 公開日 ${match[2]}` : ''}。このページから直接ダウンロードできます。`,
      ko: `버전 ${match[1]}${match[2] ? ` · 출시일 ${match[2]}` : ''}. 이 페이지에서 바로 다운로드할 수 있습니다.`
    };
    return templates[locale];
  }
  match = /^You are viewing the (.+?) for (macOS|Windows|Linux)\. Your detected device is (macOS|Windows|Linux|mac|windows|linux)\.$/i.exec(text);
  if (match) {
    const devices = { macos: 'macOS', mac: 'macOS', windows: 'Windows', linux: 'Linux' };
    const templates = {
      fr: `Vous consultez l’édition ${match[1]} pour ${match[2]}. Votre appareil détecté est ${devices[match[3].toLowerCase()]}.`,
      zh: `当前查看的是适用于 ${match[2]} 的${match[1]}。检测到的设备是 ${devices[match[3].toLowerCase()]}。`,
      es: `Estás viendo ${match[1]} para ${match[2]}. Tu dispositivo detectado es ${devices[match[3].toLowerCase()]}.`,
      ja: `${match[2]}用の${match[1]}を表示中です。検出された端末は${devices[match[3].toLowerCase()]}です。`,
      ko: `${match[2]}용 ${match[1]}을(를) 보고 있습니다. 감지된 기기는 ${devices[match[3].toLowerCase()]}입니다.`
    };
    return templates[locale];
  }
  match = /^The (macOS|Windows|Linux) installer for (.+) is still being prepared\.$/.exec(text);
  if (match) {
    const platformNames = {
      fr: { macOS: 'installateur macOS', Windows: 'installateur Windows', Linux: 'installateur Linux' },
      zh: { macOS: 'macOS 安装包', Windows: 'Windows 安装包', Linux: 'Linux 安装包' },
      es: { macOS: 'instalador de macOS', Windows: 'instalador de Windows', Linux: 'instalador de Linux' },
      ja: { macOS: 'macOSインストーラー', Windows: 'Windowsインストーラー', Linux: 'Linuxインストーラー' },
      ko: { macOS: 'macOS 설치 프로그램', Windows: 'Windows 설치 프로그램', Linux: 'Linux 설치 프로그램' }
    };
    const tails = {
      fr: ' en cours de préparation.',
      zh: '仍在准备中。',
      es: ' aún se está preparando.',
      ja: 'は準備中です。',
      ko: '이(가) 준비 중입니다.'
    };
    return `${platformNames[locale][match[1]]} ${match[2]}${tails[locale]}`;
  }
  return null;
}

export const t = (english, german) => {
  if (locale === 'de') return german;
  if (locale === 'en') return english;
  return translateDynamic(english)
    || additionalTranslations.get(english.trim())?.[locale]
    || english;
};
const reverseTranslations = new Map([...translations].map(([english, german]) => [german, english]));

function localizeValue(value) {
  const trimmed = value.trim();
  const translated = locale === 'de'
    ? translations.get(trimmed)
    : locale === 'en'
      ? reverseTranslations.get(trimmed)
      : additionalTranslations.get(trimmed)?.[locale];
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

document.documentElement.lang = locale === 'zh' ? 'zh-Hans' : locale;
document.title = localizeValue(document.title);
const description = document.querySelector('meta[name="description"]');
if (description) description.content = localizeValue(description.content);
localizeNode(document.body);

const languageSelect = document.querySelector('#language-select');
if (languageSelect) {
  languageSelect.value = locale;
  languageSelect.addEventListener('change', () => {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', languageSelect.value);
    window.location.assign(url);
  });
}

if (locale !== 'en') {
  for (const link of document.querySelectorAll('a[href$=".html"]')) {
    const url = new URL(link.href, window.location.href);
    if (url.origin === window.location.origin) {
      url.searchParams.set('lang', locale);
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
