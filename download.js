import { latestReleaseApiUrl } from './platform-routing.js';
import { locale, t } from './site-locale.js';

(() => {
  const repository = 'Ramacsv/3D-Printing-Automatic-Colorizer';
  const platform = (() => {
    const value = `${navigator.userAgentData?.platform || navigator.platform || navigator.userAgent}`.toLowerCase();
    if (/mac|iphone|ipad/.test(value)) return 'mac';
    if (/win/.test(value)) return 'windows';
    return 'linux';
  })();
  const patterns = {
    mac: /\.dmg$/i,
    windows: /\.(exe|msi)$/i,
    linux: /\.(appimage|deb|rpm)$/i
  };
  const names = {
    mac: t('macOS', 'macOS'),
    windows: t('Windows', 'Windows'),
    linux: t('Linux', 'Linux')
  };

  function setDownloadLink(element, asset) {
    if (!element) return;
    element.href = asset?.browser_download_url || '#download';
    if (asset) {
      element.setAttribute('download', asset.name);
      element.removeAttribute('target');
      element.removeAttribute('aria-disabled');
      element.classList.remove('download-unavailable');
    } else {
      element.removeAttribute('download');
      element.removeAttribute('target');
      element.setAttribute('aria-disabled', 'true');
      element.classList.add('download-unavailable');
    }
    element.classList.toggle('download-ready', Boolean(asset));
  }

  function showRelease(release) {
    const assets = release.assets || [];
    const findAsset = (os) => assets
      .filter(({ name }) => patterns[os].test(name))
      .sort((a, b) => {
        const rank = (name) => {
          const lower = name.toLowerCase();
          if (os === 'mac') return lower.includes('universal') ? 0 : lower.includes('arm64') ? 1 : 2;
          if (os === 'linux') return lower.endsWith('.appimage') ? 0 : lower.endsWith('.deb') ? 1 : 2;
          return lower.endsWith('.exe') ? 0 : 1;
        };
        return rank(a.name) - rank(b.name);
      })[0];
    const selected = findAsset(platform);

    ['download-nav', 'download-primary', 'download-bottom'].forEach((id) => {
      const element = document.getElementById(id);
      setDownloadLink(element, selected);
      if (element) {
        const label = element.querySelector('.download-label');
        if (label) {
          label.textContent = selected
            ? t(`Download for ${names[platform]}`, `Für ${names[platform]} herunterladen`)
            : t('Installer coming soon', 'Installer in Kürze verfügbar');
        }
      }
    });

    document.querySelectorAll('[data-platform]').forEach((element) => {
      const os = element.dataset.platform;
      const asset = findAsset(os);
      setDownloadLink(element, asset);
      const detail = element.querySelector('.platform-detail');
      if (detail && asset) detail.textContent = t('DOWNLOAD', 'HERUNTERLADEN');
    });

    const status = document.getElementById('download-status');
    const note = document.getElementById('release-note');
    const date = release.published_at
      ? new Date(release.published_at).toLocaleDateString(locale === 'de' ? 'de-DE' : undefined, { year: 'numeric', month: 'long', day: 'numeric' })
      : '';
    if (status) status.textContent = selected
      ? t(`Version ${release.tag_name}${date ? ` · ${date}` : ''} · direct download`, `Version ${release.tag_name}${date ? ` · ${date}` : ''} · direkter Download`)
      : t(`The ${names[platform]} installer for ${release.tag_name} is still being prepared.`, `Der ${names[platform]}-Installer für ${release.tag_name} wird noch vorbereitet.`);
    if (note) note.textContent = t(
      `Version ${release.tag_name}${date ? ` · released ${date}` : ''}. Downloads start directly from this page.`,
      `Version ${release.tag_name}${date ? ` · veröffentlicht am ${date}` : ''}. Der Download startet direkt auf dieser Seite.`
    );
  }

  fetch(latestReleaseApiUrl(repository), {
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then((response) => {
      if (!response.ok) throw new Error(`GitHub release lookup returned ${response.status}`);
      return response.json();
    })
    .then((release) => {
      showRelease(release);
    })
    .catch(() => {
      document.querySelectorAll('#download-nav, #download-primary, #download-bottom, [data-platform]').forEach((element) => {
        setDownloadLink(element, null);
      });
      const status = document.getElementById('download-status');
      const note = document.getElementById('release-note');
      if (status) status.textContent = t('Direct installer downloads are temporarily unavailable.', 'Direkte Installer-Downloads sind vorübergehend nicht verfügbar.');
      if (note) note.textContent = t('Direct installer downloads will appear here when published.', 'Direkte Installer-Downloads erscheinen hier, sobald sie veröffentlicht sind.');
    });

  document.addEventListener('click', (event) => {
    const download = event.target.closest('a.download-ready');
    if (download) {
      const thanks = document.getElementById('download-thanks');
      if (thanks) {
        thanks.hidden = false;
        thanks.textContent = t('Thank you for downloading ChromaForge!', 'Vielen Dank für deinen ChromaForge-Download!');
      }
      const status = document.getElementById('download-status');
      if (status) status.textContent = t(
        'Thank you for downloading ChromaForge! Your download should begin shortly.',
        'Vielen Dank für den Download von ChromaForge! Der Download sollte gleich beginnen.'
      );
    }
    const unavailable = event.target.closest('a[aria-disabled="true"]');
    if (unavailable) event.preventDefault();
  });
})();
