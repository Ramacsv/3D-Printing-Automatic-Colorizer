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
  const names = { mac: 'macOS', windows: 'Windows', linux: 'Linux' };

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
        if (label) label.textContent = selected ? `Download for ${names[platform]}` : 'Installer coming soon';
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
      ? `Version ${release.tag_name}${date ? ` · ${date}` : ''} · direct download`
      : `The ${names[platform]} installer for ${release.tag_name} is still being prepared.`;
    if (note) note.textContent = `Version ${release.tag_name}${date ? ` · released ${date}` : ''}. Downloads start directly from this page.`;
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
        if (note) note.textContent = 'Platform installers will download directly from this page once available.';
        return;
      }
      showRelease(releases[0]);
    })
    .catch(() => {
      document.querySelectorAll('#download-nav, #download-primary, #download-bottom, [data-platform]').forEach((element) => {
        setDownloadLink(element, null);
      });
      const status = document.getElementById('download-status');
      const note = document.getElementById('release-note');
      if (status) status.textContent = 'Direct installer downloads are temporarily unavailable.';
      if (note) note.textContent = 'Direct installer downloads will appear here when published.';
    });

  document.addEventListener('click', (event) => {
    const unavailable = event.target.closest('a[aria-disabled="true"]');
    if (unavailable) event.preventDefault();
  });
})();
