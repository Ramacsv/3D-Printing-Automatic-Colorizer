const languageCodes = ['en', 'de', 'fr', 'zh', 'es', 'ja', 'ko'];
const messages = new Map(([
  ['ChromaForge home', ['ChromaForge-Startseite', 'Accueil ChromaForge', 'ChromaForge 首页', 'Inicio de ChromaForge', 'ChromaForge ホーム', 'ChromaForge 홈']],
  ['Toggle light/dark theme', ['Hell-/Dunkelmodus umschalten', 'Basculer le thème clair/sombre', '切换浅色/深色主题', 'Alternar tema claro/oscuro', 'ライト/ダークテーマを切り替え', '라이트/다크 테마 전환']],
  ['Toggle theme', ['Design umschalten', 'Changer de thème', '切换主题', 'Cambiar tema', 'テーマを切り替え', '테마 전환']],
  ['Language', ['Sprache', 'Langue', '语言', 'Idioma', '言語', '언어']],
  ['New colorization', ['Neue Kolorierung', 'Nouvelle colorisation', '新建着色项目', 'Nueva colorización', '新しいカラー化', '새 색상 작업']],
  ['Export model', ['Modell exportieren', 'Exporter le modèle', '导出模型', 'Exportar modelo', 'モデルを書き出す', '모델 내보내기']],
  ['WORKSPACE', ['ARBEITSBEREICH', 'ESPACE DE TRAVAIL', '工作区', 'ESPACIO DE TRABAJO', 'ワークスペース', '작업 공간']],
  ['Colorize model', ['Modell kolorieren', 'Coloriser le modèle', '模型着色', 'Colorear modelo', 'モデルをカラー化', '모델 색칠하기']],
  ['Source files', ['Quelldateien', 'Fichiers source', '源文件', 'Archivos de origen', 'ソースファイル', '원본 파일']],
  ['Add 3D model', ['3D-Modell hinzufügen', 'Ajouter un modèle 3D', '添加 3D 模型', 'Añadir modelo 3D', '3Dモデルを追加', '3D 모델 추가']],
  ['Add reference image', ['Referenzbild hinzufügen', 'Ajouter une image de référence', '添加参考图像', 'Añadir imagen de referencia', '参照画像を追加', '참조 이미지 추가']],
  ['Color mapping', ['Farbzuordnung', 'Mappage des couleurs', '颜色映射', 'Asignación de color', 'カラーマッピング', '색상 매핑']],
  ['Mapping mode', ['Zuordnungsmodus', 'Mode de mappage', '映射模式', 'Modo de asignación', 'マッピングモード', '매핑 모드']],
  ['Planar projection', ['Planare Projektion', 'Projection planaire', '平面投影', 'Proyección plana', '平面投影', '평면 투영']],
  ['Tri-planar projection', ['Tri-planare Projektion', 'Projection tri-planaire', '三平面投影', 'Proyección triplanar', 'トライプラナー投影', '삼면 투영']],
  ['Palette quantization', ['Palettenquantisierung', 'Quantification de la palette', '调色板量化', 'Cuantización de paleta', 'パレット量子化', '팔레트 양자화']],
  ['Projection plane', ['Projektionsebene', 'Plan de projection', '投影平面', 'Plano de proyección', '投影面', '투영 평면']],
  ['Top', ['Oben', 'Dessus', '顶部', 'Superior', '上面', '위']],
  ['Front', ['Vorne', 'Avant', '正面', 'Frontal', '正面', '정면']],
  ['Side', ['Seite', 'Côté', '侧面', 'Lateral', '側面', '측면']],
  ['Rotation', ['Drehung', 'Rotation', '旋转', 'Rotación', '回転', '회전']],
  ['Image scale', ['Bildskalierung', 'Échelle de l’image', '图像缩放', 'Escala de imagen', '画像の拡大率', '이미지 크기']],
  ['Horizontal offset', ['Horizontaler Versatz', 'Décalage horizontal', '水平偏移', 'Desplazamiento horizontal', '水平オフセット', '가로 오프셋']],
  ['Vertical offset', ['Vertikaler Versatz', 'Décalage vertical', '垂直偏移', 'Desplazamiento vertical', '垂直オフセット', '세로 오프셋']],
  ['Filament colors', ['Filamentfarben', 'Couleurs de filament', '耗材颜色', 'Colores de filamento', 'フィラメントの色', '필라멘트 색상']],
  ['{count} colors', ['{count} Farben', '{count} couleurs', '{count} 种颜色', '{count} colores', '{count}色', '{count}가지 색상']],
  ['Generated color palette', ['Erzeugte Farbpalette', 'Palette de couleurs générée', '生成的调色板', 'Paleta de colores generada', '生成されたカラーパレット', '생성된 색상 팔레트']],
  ['Export format', ['Exportformat', 'Format d’exportation', '导出格式', 'Formato de exportación', '書き出し形式', '내보내기 형식']],
  ['3MF — color + geometry', ['3MF — Farbe + Geometrie', '3MF — couleur + géométrie', '3MF — 颜色 + 几何体', '3MF — color + geometría', '3MF — 色 + 形状', '3MF — 색상 + 형상']],
  ['OBJ — color + geometry', ['OBJ — Farbe + Geometrie', 'OBJ — couleur + géométrie', 'OBJ — 颜色 + 几何体', 'OBJ — color + geometría', 'OBJ — 色 + 形状', 'OBJ — 색상 + 형상']],
  ['AMF — color + geometry', ['AMF — Farbe + Geometrie', 'AMF — couleur + géométrie', 'AMF — 颜色 + 几何体', 'AMF — color + geometría', 'AMF — 色 + 形状', 'AMF — 색상 + 형상']],
  ['STL — geometry only', ['STL — nur Geometrie', 'STL — géométrie uniquement', 'STL — 仅几何体', 'STL — solo geometría', 'STL — 形状のみ', 'STL — 형상만']],
  ['STL does not store color. Choose 3MF, OBJ, or AMF to preserve your palette.', ['STL speichert keine Farben. Wähle 3MF, OBJ oder AMF, um deine Palette beizubehalten.', 'Le format STL ne stocke pas les couleurs. Choisissez 3MF, OBJ ou AMF pour conserver votre palette.', 'STL 不存储颜色。请选择 3MF、OBJ 或 AMF 以保留调色板。', 'STL no almacena colores. Elige 3MF, OBJ o AMF para conservar la paleta.', 'STLは色を保存できません。色を保持するには3MF、OBJ、AMFを選択してください。', 'STL은 색상을 저장하지 않습니다. 팔레트를 유지하려면 3MF, OBJ 또는 AMF를 선택하세요.']],
  ['Files stay on your device', ['Dateien bleiben auf deinem Gerät', 'Vos fichiers restent sur votre appareil', '文件保留在你的设备上', 'Tus archivos permanecen en tu dispositivo', 'ファイルはお使いの端末に保存されます', '파일은 기기에 저장됩니다']],
  ['3D Preview', ['3D-Vorschau', 'Aperçu 3D', '3D 预览', 'Vista previa 3D', '3Dプレビュー', '3D 미리 보기']],
  ['Reference', ['Referenz', 'Référence', '参考图', 'Referencia', '参照画像', '참조 이미지']],
  ['No model loaded', ['Kein Modell geladen', 'Aucun modèle chargé', '尚未加载模型', 'No hay ningún modelo cargado', 'モデルが読み込まれていません', '모델이 로드되지 않았습니다']],
  ['Fit model to view', ['Modell in Ansicht einpassen', 'Ajuster le modèle à la vue', '模型适应视图', 'Ajustar modelo a la vista', 'モデルをビューに合わせる', '모델을 화면에 맞추기']],
  ['Bring your model to life', ['Erwecke dein Modell zum Leben', 'Donnez vie à votre modèle', '让模型焕发生机', 'Dale vida a tu modelo', 'モデルに色を付けましょう', '모델에 생기를 불어넣으세요']],
  ['Drop a 3D model here, then add a reference image', ['Ziehe ein 3D-Modell hierher und füge dann ein Referenzbild hinzu', 'Déposez un modèle 3D ici, puis ajoutez une image de référence', '将 3D 模型拖到此处，然后添加参考图像', 'Suelta aquí un modelo 3D y añade una imagen de referencia', 'ここに3Dモデルをドロップし、参照画像を追加してください', '여기에 3D 모델을 놓고 참조 이미지를 추가하세요']],
  ['to start your colorization.', ['um mit der Kolorierung zu beginnen.', 'pour commencer la colorisation.', '以开始着色。', 'para empezar a colorearlo.', 'カラー化を始めましょう。', '색칠을 시작하세요.']],
  ['Browse 3D model', ['3D-Modell auswählen', 'Parcourir les modèles 3D', '浏览 3D 模型', 'Buscar modelo 3D', '3Dモデルを参照', '3D 모델 찾아보기']],
  ['Reference image preview', ['Referenzbild-Vorschau', 'Aperçu de l’image de référence', '参考图像预览', 'Vista previa de imagen de referencia', '参照画像のプレビュー', '참조 이미지 미리 보기']],
  ['Reference image', ['Referenzbild', 'Image de référence', '参考图像', 'Imagen de referencia', '参照画像', '참조 이미지']],
  ['Drag to orbit', ['Ziehen zum Drehen', 'Faites glisser pour faire pivoter', '拖动以旋转视图', 'Arrastra para girar', 'ドラッグして回転', '드래그하여 회전']],
  ['Scroll to zoom', ['Scrollen zum Zoomen', 'Faites défiler pour zoomer', '滚动以缩放', 'Desplaza para acercar o alejar', 'スクロールして拡大・縮小', '스크롤하여 확대/축소']],
  ['Preparing your model…', ['Modell wird vorbereitet…', 'Préparation de votre modèle…', '正在准备模型…', 'Preparando el modelo…', 'モデルを準備中…', '모델 준비 중…']],
  ['Ready when you are', ['Bereit, wenn du es bist', 'Prêt quand vous le serez', '准备就绪', 'Listo cuando tú lo estés', '準備ができました', '준비되었습니다']],
  ['Reset colorization', ['Kolorierung zurücksetzen', 'Réinitialiser la colorisation', '重置着色', 'Restablecer colorización', 'カラー化をリセット', '색칠 초기화']],
  ['Keyboard shortcuts', ['Tastenkürzel', 'Raccourcis clavier', '键盘快捷键', 'Atajos de teclado', 'キーボードショートカット', '키보드 단축키']],
  ['Export without color?', ['Ohne Farbe exportieren?', 'Exporter sans couleur ?', '不含颜色导出？', '¿Exportar sin color?', '色なしで書き出しますか？', '색상 없이 내보낼까요?']],
  ['STL files cannot store color data. Your geometry will be exported, but the colorization will not appear in the file.', ['STL-Dateien können keine Farbdaten speichern. Die Geometrie wird exportiert, die Kolorierung ist in der Datei jedoch nicht enthalten.', 'Les fichiers STL ne peuvent pas stocker les couleurs. La géométrie sera exportée, mais pas la colorisation.', 'STL 文件无法存储颜色数据。几何体会被导出，但文件中不会包含着色效果。', 'Los archivos STL no almacenan colores. Se exportará la geometría, pero no la colorización.', 'STLファイルには色データを保存できません。形状は書き出されますが、カラー化は含まれません。', 'STL 파일은 색상 데이터를 저장할 수 없습니다. 형상은 내보내지만 색칠 정보는 포함되지 않습니다.']],
  ['Choose another format', ['Anderes Format wählen', 'Choisir un autre format', '选择其他格式', 'Elegir otro formato', '別の形式を選択', '다른 형식 선택']],
  ['Export STL anyway', ['Trotzdem STL exportieren', 'Exporter quand même en STL', '仍要导出 STL', 'Exportar STL de todos modos', 'それでもSTLを書き出す', '그래도 STL로 내보내기']],
  ['Loading {filename}…', ['{filename} wird geladen…', 'Chargement de {filename}…', '正在加载 {filename}…', 'Cargando {filename}…', '{filename}を読み込み中…', '{filename} 불러오는 중…']],
  ['Analyzing {filename}…', ['{filename} wird analysiert…', 'Analyse de {filename}…', '正在分析 {filename}…', 'Analizando {filename}…', '{filename}を解析中…', '{filename} 분석 중…']],
  ['Model loaded — add a reference image', ['Modell geladen — füge ein Referenzbild hinzu', 'Modèle chargé — ajoutez une image de référence', '模型已加载 — 请添加参考图像', 'Modelo cargado — añade una imagen de referencia', 'モデルを読み込みました — 参照画像を追加してください', '모델을 불러왔습니다 — 참조 이미지를 추가하세요']],
  ['Could not load this model.', ['Dieses Modell konnte nicht geladen werden.', 'Impossible de charger ce modèle.', '无法加载此模型。', 'No se pudo cargar este modelo.', 'このモデルを読み込めませんでした。', '이 모델을 불러올 수 없습니다.']],
  ['Model could not be loaded', ['Modell konnte nicht geladen werden', 'Le modèle n’a pas pu être chargé', '模型无法加载', 'No se pudo cargar el modelo', 'モデルを読み込めませんでした', '모델을 불러올 수 없습니다']],
  ['Could not read this TIFF image.', ['Dieses TIFF-Bild konnte nicht gelesen werden.', 'Impossible de lire cette image TIFF.', '无法读取此 TIFF 图像。', 'No se pudo leer esta imagen TIFF.', 'このTIFF画像を読み込めませんでした。', '이 TIFF 이미지를 읽을 수 없습니다.']],
  ['Could not read this image.', ['Dieses Bild konnte nicht gelesen werden.', 'Impossible de lire cette image.', '无法读取此图像。', 'No se pudo leer esta imagen.', 'この画像を読み込めませんでした。', '이 이미지를 읽을 수 없습니다.']],
  ['Reference image could not be loaded', ['Referenzbild konnte nicht geladen werden', 'L’image de référence n’a pas pu être chargée', '参考图像无法加载', 'No se pudo cargar la imagen de referencia', '参照画像を読み込めませんでした', '참조 이미지를 불러올 수 없습니다']],
  ['Reference ready — colorization updated', ['Referenz bereit — Kolorierung aktualisiert', 'Référence prête — colorisation mise à jour', '参考图已就绪 — 着色已更新', 'Referencia lista — colorización actualizada', '参照画像の準備完了 — カラー化を更新しました', '참조 이미지 준비 완료 — 색칠 업데이트됨']],
  ['Reference loaded — add a 3D model', ['Referenz geladen — füge ein 3D-Modell hinzu', 'Référence chargée — ajoutez un modèle 3D', '参考图已加载 — 请添加 3D 模型', 'Referencia cargada — añade un modelo 3D', '参照画像を読み込みました — 3Dモデルを追加してください', '참조 이미지를 불러왔습니다 — 3D 모델을 추가하세요']],
  ['Colorization updated', ['Kolorierung aktualisiert', 'Colorisation mise à jour', '着色已更新', 'Colorización actualizada', 'カラー化を更新しました', '색칠 업데이트 완료']],
  ['Colorization failed.', ['Kolorierung fehlgeschlagen.', 'Échec de la colorisation.', '着色失败。', 'Error al colorear.', 'カラー化に失敗しました。', '색칠에 실패했습니다.']],
  ['Colorization failed', ['Kolorierung fehlgeschlagen', 'La colorisation a échoué', '着色失败', 'Falló la colorización', 'カラー化に失敗しました', '색칠 실패']],
  ['Preparing export…', ['Export wird vorbereitet…', 'Préparation de l’exportation…', '正在准备导出…', 'Preparando la exportación…', '書き出しを準備中…', '내보내기 준비 중…']],
  ['Export canceled', ['Export abgebrochen', 'Exportation annulée', '导出已取消', 'Exportación cancelada', '書き出しをキャンセルしました', '내보내기 취소됨']],
  ['Exported {filename}', ['{filename} exportiert', '{filename} exporté', '已导出 {filename}', 'Exportado: {filename}', '{filename}を書き出しました', '{filename} 내보냄']],
  ['Model exported successfully.', ['Modell erfolgreich exportiert.', 'Modèle exporté avec succès.', '模型已成功导出。', 'Modelo exportado correctamente.', 'モデルをエクスポートしました。', '모델을 성공적으로 내보냈습니다.']],
  ['Export failed.', ['Export fehlgeschlagen.', 'Échec de l’exportation.', '导出失败。', 'Error al exportar.', '書き出しに失敗しました。', '내보내기에 실패했습니다.']],
  ['Export failed', ['Export fehlgeschlagen', 'L’exportation a échoué', '导出失败', 'Falló la exportación', '書き出しに失敗しました', '내보내기 실패']],
  ['Colorization reset', ['Kolorierung zurückgesetzt', 'Colorisation réinitialisée', '着色已重置', 'Colorización restablecida', 'カラー化をリセットしました', '색칠 초기화됨']],
  ['Tip: use the mouse to orbit and zoom. Drag model and image files into the viewport.', ['Tipp: Drehe und zoome mit der Maus. Ziehe Modell- und Bilddateien in den Ansichtsbereich.', 'Astuce : utilisez la souris pour faire pivoter et zoomer. Déposez les fichiers du modèle et de l’image dans la vue.', '提示：使用鼠标旋转和缩放。将模型和图像文件拖入视图区域。', 'Consejo: usa el ratón para girar y acercar. Arrastra los archivos del modelo y la imagen a la vista.', 'ヒント：マウスで回転・拡大できます。モデルと画像ファイルをビューにドラッグしてください。', '팁: 마우스로 회전하고 확대할 수 있습니다. 모델과 이미지 파일을 뷰포트로 드래그하세요.']],
  ['Drag to orbit · Scroll to zoom · Use the sidebar to adjust projection and filament colors.', ['Ziehen zum Drehen · Scrollen zum Zoomen · Passe Projektion und Filamentfarben in der Seitenleiste an.', 'Faites glisser pour pivoter · Faites défiler pour zoomer · Réglez la projection et les couleurs de filament dans le panneau latéral.', '拖动以旋转 · 滚动以缩放 · 在侧边栏调整投影和耗材颜色。', 'Arrastra para girar · Desplaza para acercar · Ajusta la proyección y los filamentos en la barra lateral.', 'ドラッグして回転 · スクロールして拡大 · サイドバーで投影とフィラメントの色を調整できます。', '드래그하여 회전 · 스크롤하여 확대 · 사이드바에서 투영과 필라멘트 색상을 조정하세요.']],
  ['The STEP importer could not be loaded.', ['Der STEP-Importer konnte nicht geladen werden.', 'Impossible de charger l’importateur STEP.', '无法加载 STEP 导入器。', 'No se pudo cargar el importador STEP.', 'STEPインポーターを読み込めませんでした。', 'STEP 가져오기를 불러올 수 없습니다.']],
  ['STEP import failed. Check that the file contains a valid solid.', ['STEP-Import fehlgeschlagen. Prüfe, ob die Datei einen gültigen Volumenkörper enthält.', 'Échec de l’importation STEP. Vérifiez que le fichier contient un solide valide.', 'STEP 导入失败。请确认文件包含有效的实体。', 'Error al importar STEP. Comprueba que el archivo contiene un sólido válido.', 'STEPの読み込みに失敗しました。有効なソリッドが含まれているか確認してください。', 'STEP 가져오기 실패. 파일에 유효한 솔리드가 있는지 확인하세요.']],
  ['Unsupported model format: .{extension}', ['Nicht unterstütztes Modellformat: .{extension}', 'Format de modèle non pris en charge : .{extension}', '不支持的模型格式：.{extension}', 'Formato de modelo no compatible: .{extension}', 'サポートされていないモデル形式：.{extension}', '지원되지 않는 모델 형식: .{extension}']]
]).map(([english, translations]) => [
  english,
  Object.fromEntries(languageCodes.slice(1).map((language, index) => [
    language,
    translations[index]
  ]))
]));

const supportedLanguage = (language) => languageCodes.includes(language);
const savedLanguage = localStorage.getItem('chromaforge-language');
const detectedLanguage = (navigator.language || 'en').toLowerCase().split('-')[0];
export let locale = supportedLanguage(savedLanguage)
  ? savedLanguage
  : supportedLanguage(detectedLanguage) ? detectedLanguage : 'en';

export function t(message, values = {}) {
  const template = messages.get(message)?.[locale] || message;
  return template.replace(/\{(\w+)\}/g, (_match, name) => String(values[name] ?? `{${name}}`));
}

function localizeStaticText() {
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = t(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll('[data-i18n-title]')) {
    element.title = t(element.dataset.i18nTitle);
  }
  for (const element of document.querySelectorAll('[data-i18n-aria-label]')) {
    element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
  }
  for (const element of document.querySelectorAll('[data-i18n-alt]')) {
    element.alt = t(element.dataset.i18nAlt);
  }
}

const languageSelect = document.querySelector('#language-select');
if (languageSelect) {
  languageSelect.value = locale;
  languageSelect.addEventListener('change', () => {
    const selected = languageSelect.value;
    if (!supportedLanguage(selected)) return;
    locale = selected;
    localStorage.setItem('chromaforge-language', locale);
    document.documentElement.lang = locale === 'zh' ? 'zh-Hans' : locale;
    localizeStaticText();
    window.dispatchEvent(new CustomEvent('localechange', { detail: { locale } }));
  });
}

document.documentElement.lang = locale === 'zh' ? 'zh-Hans' : locale;
localizeStaticText();
