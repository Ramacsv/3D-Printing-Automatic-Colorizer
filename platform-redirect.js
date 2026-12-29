import { detectPlatform, platformPage } from './platform-routing.js';

const platform = detectPlatform(
  navigator.userAgentData?.platform || navigator.platform || '',
  navigator.userAgent || ''
);
const destination = new URL(platformPage(platform), window.location.href);
destination.search = window.location.search;
if (!destination.searchParams.has('lang') && navigator.language?.toLowerCase().startsWith('de')) {
  destination.searchParams.set('lang', 'de');
}
window.location.replace(destination);
