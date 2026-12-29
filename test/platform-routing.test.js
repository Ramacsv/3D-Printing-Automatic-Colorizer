import test from 'node:test';
import assert from 'node:assert/strict';
import { appImageCommand, detectPlatform, platformPage } from '../platform-routing.js';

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

test('Linux AppImage command downloads, marks executable, and launches the app', () => {
  assert.equal(
    appImageCommand('https://example.test/ChromaForge.AppImage'),
    'curl -L https://example.test/ChromaForge.AppImage -o ChromaForge.AppImage && chmod +x ChromaForge.AppImage && ./ChromaForge.AppImage'
  );
});
