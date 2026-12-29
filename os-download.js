import { appImageCommand, checksumFromManifest, detectPlatform, latestReleaseApiUrl, sha256Hex } from './platform-routing.js';
import { t } from './site-locale.js';

const repository = 'Ramacsv/3D-Printing-Automatic-Colorizer';
const currentPlatform = detectPlatform(
  navigator.userAgentData?.platform || navigator.platform || '',
  navigator.userAgent || ''
);
const expectedPlatform = document.body.dataset.platform;
const patterns = {
  mac: /-mac-universal\.dmg$/i,
  windows: /-win-x64\.exe$/i,
  linux: /\.AppImage$/i
};
const labels = {
  mac: t('macOS universal DMG', 'universeller macOS-DMG'),
  windows: t('Windows 64-bit installer', 'Windows-64-Bit-Installer'),
  linux: t('Linux AppImage', 'Linux-AppImage')
};

function setUnavailable() {
  const button = document.querySelector('#download-installer');
  if (button) {
    button.setAttribute('aria-disabled', 'true');
    button.removeAttribute('href');
  }
  const status = document.querySelector('#release-status');
  if (status) status.textContent = t('Could not load the latest installer. Please try again in a moment.', 'Der neueste Installer konnte nicht geladen werden. Bitte versuche es gleich erneut.');
  const checksum = document.querySelector('#installer-sha256');
  if (checksum) checksum.textContent = t('SHA-256 unavailable', 'SHA-256 nicht verfügbar');
}

async function loadInstaller() {
  const response = await fetch(latestReleaseApiUrl(repository), {
    headers: { Accept: 'application/vnd.github+json' }
  });
  if (!response.ok) throw new Error(`Release lookup failed: ${response.status}`);
  const release = await response.json();
  const asset = release.assets.find(({ name }) => patterns[expectedPlatform].test(name));
  if (!asset) throw new Error(`No ${labels[expectedPlatform]} is attached to the latest release.`);

  const button = document.querySelector('#download-installer');
  button.href = asset.browser_download_url;
  button.setAttribute('download', asset.name);
  button.removeAttribute('aria-disabled');

  const version = document.querySelector('#release-version');
  if (version) version.textContent = `${release.tag_name} · ${labels[expectedPlatform]}`;
  const status = document.querySelector('#release-status');
  if (status) status.textContent = t(
    `Ready to download ${asset.name} (${(asset.size / 1048576).toFixed(0)} MB).`,
    `Download von ${asset.name} bereit (${(asset.size / 1048576).toFixed(0)} MB).`
  );

  const checksum = document.querySelector('#installer-sha256');
  let checksumValue = sha256Hex(asset.digest);
  if (!checksumValue) {
    const manifestAsset = release.assets.find(({ name }) => name === 'SHA256SUMS.txt');
    if (manifestAsset) {
      try {
        const manifestResponse = await fetch(manifestAsset.browser_download_url);
        if (manifestResponse.ok) {
          checksumValue = checksumFromManifest(await manifestResponse.text(), asset.name);
        }
      } catch {
        // The installer remains available if checksum metadata cannot be fetched.
      }
    }
  }
  if (checksum) checksum.textContent = checksumValue || t('SHA-256 unavailable', 'SHA-256 nicht verfügbar');

  const command = document.querySelector('#linux-command');
  if (command && expectedPlatform === 'linux') {
    command.textContent = appImageCommand(asset.browser_download_url);
  }

  if (currentPlatform !== expectedPlatform) {
    const note = document.querySelector('#platform-note');
    if (note) note.textContent = t(
      `You are viewing the ${labels[expectedPlatform]} for ${expectedPlatform === 'mac' ? 'macOS' : expectedPlatform === 'windows' ? 'Windows' : 'Linux'}. Your detected device is ${currentPlatform}.`,
      `Du siehst den ${labels[expectedPlatform]} für ${expectedPlatform === 'mac' ? 'macOS' : expectedPlatform === 'windows' ? 'Windows' : 'Linux'}. Dein erkanntes Gerät ist ${currentPlatform}.`
    );
  }
}

document.querySelector('#copy-command')?.addEventListener('click', async () => {
  const command = document.querySelector('#linux-command')?.textContent;
  if (!command) return;
  try {
    await navigator.clipboard.writeText(command);
    const button = document.querySelector('#copy-command');
    button.textContent = 'Copied';
    setTimeout(() => { button.textContent = 'Copy command'; }, 1400);
  } catch {
    document.querySelector('#copy-status').textContent = 'Select and copy the command above.';
  }
});

document.querySelector('#copy-sha256')?.addEventListener('click', async () => {
  const checksum = document.querySelector('#installer-sha256')?.textContent;
  if (!checksum || !/^[a-f0-9]{64}$/.test(checksum)) return;
  try {
    await navigator.clipboard.writeText(checksum);
    const button = document.querySelector('#copy-sha256');
    button.textContent = 'Copied';
    setTimeout(() => { button.textContent = 'Copy'; }, 1400);
  } catch {
    document.querySelector('#checksum-copy-status').textContent = 'Select and copy the SHA-256 value.';
  }
});

document.querySelector('#download-installer')?.addEventListener('click', (event) => {
  if (event.currentTarget.getAttribute('aria-disabled') === 'true') event.preventDefault();
  else {
    const thanks = document.querySelector('#download-thanks');
    if (thanks) {
      thanks.hidden = false;
      thanks.textContent = t('Thank you for downloading ChromaForge!', 'Vielen Dank für deinen ChromaForge-Download!');
    }
    const status = document.querySelector('#release-status');
    if (status) status.textContent = t(
      'Thank you for downloading ChromaForge! Your download should begin shortly.',
      'Vielen Dank für den Download von ChromaForge! Der Download sollte gleich beginnen.'
    );
  }
});

loadInstaller().catch((error) => {
  setUnavailable();
  const status = document.querySelector('#release-status');
  if (status) status.textContent = error.message;
});
