// public/images/ altındaki fotoğraflardan farklı genişliklerde WebP kopyaları üretir.
// `npm run dev` ve `npm run build` öncesinde kendiliğinden çalışır; değişmeyen dosyaları atlar.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const kok = fileURLToPath(new URL('..', import.meta.url));
const kaynak = path.join(kok, 'public/images');
const hedef = path.join(kaynak, '_opt');
const GENISLIKLER = [480, 800, 1200, 1800, 2400];

const dosyalar = (await fs.readdir(kaynak, { recursive: true }))
  .filter((d) => !d.startsWith('_opt') && /\.(jpe?g|png|webp)$/i.test(d))
  .sort();

const zaman = async (d) => (await fs.stat(d).catch(() => null))?.mtimeMs ?? 0;
const olculer = {};
let uretilen = 0;

for (const dosya of dosyalar) {
  const girdi = path.join(kaynak, dosya);
  // .rotate(): telefon fotoğraflarındaki EXIF yönünü uygular
  const m = await sharp(girdi).metadata();
  const yan = (m.orientation ?? 1) >= 5;
  const [width, height] = yan ? [m.height, m.width] : [m.width, m.height];
  const widths = GENISLIKLER.filter((g) => g <= width);
  if (!widths.length) widths.push(width);
  const url = '/' + path.posix.join('images', dosya.split(path.sep).join('/'));
  olculer[url] = { width, height, widths };

  const girdiZamani = await zaman(girdi);
  await Promise.all(widths.map(async (g) => {
    const cikti = path.join(hedef, `${dosya}-${g}.webp`);
    if ((await zaman(cikti)) >= girdiZamani) return;
    await fs.mkdir(path.dirname(cikti), { recursive: true });
    await sharp(girdi).rotate().resize(g).webp({ quality: 78 }).toFile(cikti);
    uretilen++;
  }));
}

await fs.writeFile(path.join(kok, 'src/data/gorsel-olculeri.json'), JSON.stringify(olculer, null, 2) + '\n');
console.log(`Görseller hazır: ${dosyalar.length} fotoğraf, ${uretilen} yeni boyut.`);
