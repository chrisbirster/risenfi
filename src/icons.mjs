const marks = {
  search: '<circle cx="10" cy="10" r="7.4"/><path d="m16 16 5 5"/>',
  bookmark: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.8L5 21V4a1 1 0 0 1 1-1Z"/>',
  rss: '<circle cx="5" cy="19" r="1.25" fill="currentColor"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="m7 4 12.5 8L7 20Z" fill="currentColor"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  article: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
  podcast: '<rect x="8.3" y="2" width="7.4" height="13" rx="3.7"/><path d="M5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-3 0h6"/>',
  video: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/>',
  headphones: '<path d="M3 15v-3a9 9 0 1 1 18 0v3"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',
  check: '<path d="m4 12 5 5 11-11"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m17 7-3.1 6.9L7 17l3.1-6.9Z"/>',
  shuffle: '<path d="M3 6h2c6 0 7 12 13 12h3M3 18h2c2 0 3-1 4-2.5M15 7c1-1 2-1 3-1h3m-3-3 3 3-3 3m0 6 3 3-3 3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
}
export function icon(name, size=20) {
  return `<svg class="icon i-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${marks[name]}</svg>`
}
export const star = `<svg class="star" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><path d="M18 1v34M1 18h34M6 6l24 24M6 30 30 6" stroke="currentColor" stroke-width="5"/></svg>`
export const logo = '<a class="logo" aria-label="Rise N FI home" href="/"><img src="/sun.svg" width="48" height="40" alt="">Rise N FI</a>'
