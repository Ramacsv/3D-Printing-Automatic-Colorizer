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

export function appImageCommand(downloadUrl) {
  return `curl -L ${downloadUrl} -o ChromaForge.AppImage && chmod +x ChromaForge.AppImage && ./ChromaForge.AppImage`;
}
