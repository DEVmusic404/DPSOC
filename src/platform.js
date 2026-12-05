export function classifyPlatform({ userAgent = '', platform = '', maxTouchPoints = 0, mobile = false } = {}) {
  const tablet = /iPad/i.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1);
  if (/Android/i.test(userAgent) && !/Windows Phone/i.test(userAgent)) return 'android';
  if (mobile || tablet || /Android|iPhone|iPod|Mobile|Windows Phone/i.test(userAgent)) return 'mobile';
  if (/Windows NT|Win32|Win64/i.test(userAgent + ' ' + platform)) return 'windows';
  return 'other';
}
export function downloadState(platform, available) {
  if (platform === 'android') return { enabled: true, label: 'Download Android demo APK', detail: 'Android Controller 19 · 889 MB · Performance preset · Phone compatibility is being tested.' };
  if (!platform) return { enabled: false, label: 'Checking your device…', detail: 'Windows PC demo · 64-bit' };
  if (platform === 'mobile') return { enabled: false, label: 'Windows or Android required', detail: 'No iPhone or iPad version is available. Watch every preview here, or visit on Windows or Android to download.' };
  if (platform !== 'windows') return { enabled: false, label: 'Windows PC required', detail: 'This demo is for 64-bit Windows. macOS and Linux versions are not available.' };
  if (!available) return { enabled: false, label: 'Demo download coming soon', detail: 'The Windows download link will appear here when it is available.' };
  return { enabled: true, label: 'Get it on Microsoft Store', detail: 'Windows PC demo · Install through Microsoft Store' };
}
