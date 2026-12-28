(() => {
  const repository = 'Ramacsv/3D-Printing-Automatic-Colorizer';
  const releasesUrl = `https://github.com/${repository}/releases/latest`;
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
  const names = { mac: 'macOS', windows: 'Windows', linux: 'Linux' };

  function setDownloadLink(element, asset) {
    if (!element) return;
    element.href = asset?.browser_download_url || releasesUrl;
    if (asset) {
      element.setAttribute('download', asset.name);
      element.removeAttribute('target');
    } else {
      element.removeAttribute('download');
      element.target = '_blank';
      element.rel = 'noreferrer';
    }
    element.classList.toggle('download-ready', Boolean(asset));
  }

  function showRelease(release) {
    const assets = release.assets || [];
    const findAsset = (os) => assets.find(({ name }) => patterns[os].test(name));
    const selected = findAsset(platform);

    ['download-nav', 'download-primary', 'download-bottom'].forEach((id) => {
      const element = document.getElementById(id);
      setDownloadLink(element, selected);
      if (element) {
        const label = element.querySelector('.download-label');
        if (label) label.textContent = selected ? `Download for ${names[platform]}` : 'View app downloads';
      }
    });

    document.querySelectorAll('[data-platform]').forEach((element) => {
      const os = element.dataset.platform;
      const asset = findAsset(os);
      setDownloadLink(element, asset);
      const detail = element.querySelector('.platform-detail');
      if (detail && asset) detail.textContent = 'DOWNLOAD';
    });

    const status = document.getElementById('download-status');
    const note = document.getElementById('release-note');
    const date = release.published_at ? new Date(release.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '';
    if (status) status.textContent = selected
      ? `Latest release ${release.tag_name}${date ? ` · ${date}` : ''}`
      : `Latest release ${release.tag_name} has no ${names[platform]} installer yet.`;
    if (note) note.textContent = `Latest version ${release.tag_name}${date ? ` · released ${date}` : ''}. Source and checksums are on GitHub.`;
  }

  fetch(`https://api.github.com/repos/${repository}/releases?per_page=1`, {
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then((response) => {
      if (!response.ok) throw new Error(`GitHub release lookup returned ${response.status}`);
      return response.json();
    })
    .then((releases) => {
      if (!releases.length) {
        document.querySelectorAll('#download-nav, #download-primary, #download-bottom, [data-platform]').forEach((element) => {
          setDownloadLink(element, null);
        });
        const status = document.getElementById('download-status');
        const note = document.getElementById('release-note');
        if (status) status.textContent = 'The first installer release is being prepared.';
        if (note) note.textContent = 'Check back soon, or build the free open-source app from source.';
        return;
      }
      showRelease(releases[0]);
    })
    .catch(() => {
      document.querySelectorAll('#download-nav, #download-primary, #download-bottom, [data-platform]').forEach((element) => {
        setDownloadLink(element, null);
      });
      const status = document.getElementById('download-status');
      if (status) status.textContent = 'Browse the release page for available app downloads.';
    });
})();
