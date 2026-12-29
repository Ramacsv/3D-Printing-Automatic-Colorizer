import { detectPlatform, platformPage } from './platform-routing.js';

const platform = detectPlatform(
  navigator.userAgentData?.platform || navigator.platform || '',
  navigator.userAgent || ''
);
window.location.replace(new URL(platformPage(platform), window.location.href));
