import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const listeners = {};
const storedValues = new Map();
const headingElement = { dataset: { i18n: 'Colorize model' }, textContent: '' };
const languageSelect = {
  value: 'en',
  addEventListener(eventName, callback) {
    listeners[eventName] = callback;
  }
};

globalThis.localStorage = {
  getItem: (key) => storedValues.get(key) ?? null,
  setItem: (key, value) => storedValues.set(key, value)
};
Object.defineProperty(globalThis, 'navigator', {
  configurable: true,
  value: { language: 'en-US' }
});
globalThis.document = {
  documentElement: { lang: '' },
  querySelector: (selector) => selector === '#language-select' ? languageSelect : null,
  querySelectorAll: (selector) => selector === '[data-i18n]' ? [headingElement] : []
};
globalThis.window = { dispatchEvent() {} };
globalThis.CustomEvent = class CustomEvent {
  constructor(type, options) {
    this.type = type;
    this.detail = options.detail;
  }
};

const { t } = await import('../src/i18n.js');
const html = readFileSync(new URL('../src/index.html', import.meta.url), 'utf8');
const staticMessages = [...html.matchAll(/data-i18n(?:-[\w-]+)?="([^"]+)"/g)]
  .map((match) => match[1]);

test('supports the seven app languages and interpolates translated messages', () => {
  const expected = {
    de: ['de', 'Modell kolorieren', '12 Farben'],
    fr: ['fr', 'Coloriser le modèle', '12 couleurs'],
    zh: ['zh-Hans', '模型着色', '12 种颜色'],
    es: ['es', 'Colorear modelo', '12 colores'],
    ja: ['ja', 'モデルをカラー化', '12色'],
    ko: ['ko', '모델 색칠하기', '12가지 색상']
  };

  for (const [language, [htmlLanguage, expectedHeading, count]] of Object.entries(expected)) {
    languageSelect.value = language;
    listeners.change();
    assert.equal(document.documentElement.lang, htmlLanguage);
    assert.equal(storedValues.get('chromaforge-language'), language);
    assert.equal(t('Colorize model'), expectedHeading);
    assert.equal(t('{count} colors', { count: 12 }), count);
    assert.equal(headingElement.textContent, expectedHeading);
  }
});

test('keeps English as the fallback for unknown messages', () => {
  languageSelect.value = 'en';
  listeners.change();
  assert.equal(t('Unknown message'), 'Unknown message');
  assert.equal(t('Unsupported model format: .{extension}', { extension: 'xyz' }), 'Unsupported model format: .xyz');
});

test('translates every marked static interface string in all supported languages', () => {
  const sharedTerms = { fr: new Set(['Rotation']) };
  for (const language of ['de', 'fr', 'zh', 'es', 'ja', 'ko']) {
    languageSelect.value = language;
    listeners.change();
    for (const message of staticMessages) {
      if (sharedTerms[language]?.has(message)) continue;
      assert.notEqual(t(message), message, `${language} translation missing: ${message}`);
    }
  }
});
