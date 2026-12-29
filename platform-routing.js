export function detectPlatform(platform = '', userAgent = '') {
  const value = `${platform} ${userAgent}`.toLowerCase();
  if (/mac|iphone|ipad/.test(value)) return 'mac';
  if (/win/.test(value)) return 'windows';
  return 'linux';
}

export function platformPage(platform) {
  const supported = ['mac', 'windows', 'linux'];
  return `${supported.includes(platform) ? platform : 'linux'}.html`;
}

export function latestReleaseApiUrl(repository) {
  return `https://api.github.com/repos/${repository}/releases/latest`;
}

export function appImageCommand(downloadUrl) {
  return `curl -L ${downloadUrl} -o ChromaForge.AppImage && chmod +x ChromaForge.AppImage && ./ChromaForge.AppImage`;
}

export function sha256Hex(digest) {
  const match = /^sha256:([a-f0-9]{64})$/i.exec(digest || '');
  return match ? match[1].toLowerCase() : null;
}

export function checksumFromManifest(manifest, assetName) {
  for (const line of manifest.split(/\r?\n/)) {
    const match = /^([a-f0-9]{64})\s+(.+)$/.exec(line);
    if (match && match[2].replace(/^\*/, '') === assetName) return match[1].toLowerCase();
  }
  return null;
}
