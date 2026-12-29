import test from 'node:test';
import assert from 'node:assert/strict';
import { appImageCommand, checksumFromManifest, detectPlatform, latestReleaseApiUrl, platformPage, sha256Hex } from '../platform-routing.js';

test('detects Mac, Windows, and Linux browser platforms', () => {
  assert.equal(detectPlatform('macOS', 'Mozilla/5.0'), 'mac');
  assert.equal(detectPlatform('Win32', 'Windows NT 10.0'), 'windows');
  assert.equal(detectPlatform('Linux x86_64', 'X11; Linux x86_64'), 'linux');
});

test('routes iPad desktop user agents to macOS platform page', () => {
  assert.equal(detectPlatform('MacIntel', 'iPad'), 'mac');
});

test('platform routing chooses the matching page and safe fallback', () => {
  assert.equal(platformPage('mac'), 'mac.html');
  assert.equal(platformPage('windows'), 'windows.html');
  assert.equal(platformPage('linux'), 'linux.html');
  assert.equal(platformPage('unknown'), 'linux.html');
});

test('automatic app downloads resolve only the latest published release', () => {
  assert.equal(
    latestReleaseApiUrl('Ramacsv/3D-Printing-Automatic-Colorizer'),
    'https://api.github.com/repos/Ramacsv/3D-Printing-Automatic-Colorizer/releases/latest'
  );
});

test('Linux AppImage command downloads, marks executable, and launches the app', () => {
  assert.equal(
    appImageCommand('https://example.test/ChromaForge.AppImage'),
    'curl -L https://example.test/ChromaForge.AppImage -o ChromaForge.AppImage && chmod +x ChromaForge.AppImage && ./ChromaForge.AppImage'
  );
});

test('reads valid GitHub SHA-256 digests and rejects missing or malformed digests', () => {
  const digest = `sha256:${'A'.repeat(64)}`;
  assert.equal(sha256Hex(digest), 'a'.repeat(64));
  assert.equal(sha256Hex('sha1:abc'), null);
  assert.equal(sha256Hex(undefined), null);
});

test('reads an installer SHA-256 from the release checksum manifest', () => {
  const hash = 'a'.repeat(64);
  assert.equal(checksumFromManifest(`${hash}  ChromaForge-2.0.0-win-x64.exe\n`, 'ChromaForge-2.0.0-win-x64.exe'), hash);
  assert.equal(checksumFromManifest(`${hash}  another-installer.exe\n`, 'ChromaForge-2.0.0-win-x64.exe'), null);
});
