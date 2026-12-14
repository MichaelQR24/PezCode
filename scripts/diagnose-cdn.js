// Read-only diagnostic, not a substitute for the real browser image assertions.
const catalog = require('./fish-data-backup.json');
const ids = ['betta', 'barbo-tigre', 'ancistrus', 'neon-tetra'];
async function main() {
  for (const id of ids) {
    const fish = catalog.find((item) => item.id === id);
    if (!fish || typeof fish.image !== 'string') {
      console.log(id + ': no catalog image');
      continue;
    }
    const source = new URL(fish.image);
    if (source.protocol !== 'https:' || source.hostname !== 'res.cloudinary.com' ||
        source.username || source.password || source.port || !source.pathname.includes('/image/upload/')) {
      console.log(id + ': source outside expected CDN');
      continue;
    }
    const optimized = new URL(source);
    optimized.pathname = optimized.pathname.replace('/image/upload/', '/image/upload/f_auto,q_auto,w_800,c_limit/');
    for (const [kind, url] of [['original', source], ['hero', optimized]]) {
      try {
        const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(12000), headers: { Accept: 'image/avif,image/webp,image/png,image/*' } });
        const media = response.headers.get('content-type') || 'unknown';
        console.log(id + ' ' + kind + ': HTTP ' + response.status + ', ' + media);
        if (response.body) await response.body.cancel();
      } catch (error) {
        console.log(id + ' ' + kind + ': request failed (' + (error instanceof Error ? error.name : 'unknown') + ')');
      }
    }
  }
}
main().catch(() => { console.log('CDN diagnostic could not finish'); });
