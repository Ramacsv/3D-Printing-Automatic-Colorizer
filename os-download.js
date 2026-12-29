import { appImageCommand, detectPlatform } from './platform-routing.js';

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
  mac: 'macOS universal DMG',
  windows: 'Windows 64-bit installer',
  linux: 'Linux AppImage'
};

function setUnavailable() {
  const button = document.querySelector('#download-installer');
  if (button) {
    button.setAttribute('aria-disabled', 'true');
    button.removeAttribute('href');
  }
  const status = document.querySelector('#release-status');
  if (status) status.textContent = 'Could not load the latest installer. Please try again in a moment.';
}

async function loadInstaller() {
  const response = await fetch(`https://api.github.com/repos/${repository}/releases/latest`, {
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
  if (status) status.textContent = `Ready to download ${asset.name} (${(asset.size / 1048576).toFixed(0)} MB).`;

  const command = document.querySelector('#linux-command');
  if (command && expectedPlatform === 'linux') {
    command.textContent = appImageCommand(asset.browser_download_url);
  }

  if (currentPlatform !== expectedPlatform) {
    const note = document.querySelector('#platform-note');
    if (note) note.textContent = `You are viewing the ${labels[expectedPlatform]} for ${expectedPlatform === 'mac' ? 'macOS' : expectedPlatform === 'windows' ? 'Windows' : 'Linux'}. Your detected device is ${currentPlatform}.`;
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

document.querySelector('#download-installer')?.addEventListener('click', (event) => {
  if (event.currentTarget.getAttribute('aria-disabled') === 'true') event.preventDefault();
});

loadInstaller().catch((error) => {
  setUnavailable();
  const status = document.querySelector('#release-status');
  if (status) status.textContent = error.message;
});
