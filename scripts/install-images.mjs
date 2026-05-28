// Copy uploaded Gemini images from Downloads/tengosueno to DGD asset locations.
import { copyFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const SRC = 'C:/Users/user/Downloads/tengosueno';
const PICS = 'C:/dgd-v2/public/sandia/pictures';
const PROJ = 'C:/dgd-v2/public/sandia/pictures/projects';
const ICONS = 'C:/dgd-v2/public/imagenes/iconos';

if (!existsSync(ICONS)) mkdirSync(ICONS, { recursive: true });

// Map source filename → destination path
const MAP = {
  // Tiles (project showcase on home)
  'Gemini_Generated_Image_ub2w6bub2w6bub2w.png': `${PROJ}/dgd-tile-contaplex.png`,
  'Gemini_Generated_Image_k1eyqpk1eyqpk1ey.png': `${PROJ}/dgd-tile-gestionplex.png`,
  'Gemini_Generated_Image_vr827nvr827nvr82.png': `${PROJ}/dgd-tile-facturacion.png`,
  'Gemini_Generated_Image_w3f7enw3f7enw3f7.png': `${PROJ}/dgd-tile-restaurantes.png`,
  'Gemini_Generated_Image_89y2mb89y2mb89y2.png': `${PROJ}/dgd-tile-grifos.png`,
  'Gemini_Generated_Image_lfhfqtlfhfqtlfhf.png': `${PROJ}/dgd-tile-comercio.png`,
  // Section gallery backgrounds
  'Gemini_Generated_Image_ferp6pferp6pferp.png': `${PICS}/dgd-gallery-1.png`,
  'Gemini_Generated_Image_1oy6621oy6621oy6.png': `${PICS}/dgd-gallery-2.png`,
  'Gemini_Generated_Image_az9djgaz9djgaz9d.png': `${PICS}/dgd-gallery-3.png`,
  'Gemini_Generated_Image_dj5m8mdj5m8mdj5m.png': `${PICS}/dgd-gallery-4.png`,
  'Gemini_Generated_Image_o98b9ho98b9ho98b.png': `${PICS}/dgd-gallery-5.png`,
  // Hero decorative props
  'Gemini_Generated_Image_v4gl0nv4gl0nv4gl.png': `${PICS}/cambiaesteicono-libro.png`,
  'Gemini_Generated_Image_trh2vrtrh2vrtrh2.png': `${PICS}/cambiaesteicono-calculadora.png`,
  'Gemini_Generated_Image_s4uuu0s4uuu0s4uu.png': `${PICS}/cambiaesteicono-infinity.png`,
  'Gemini_Generated_Image_ver1h8ver1h8ver1.png': `${PICS}/cambiaesteicono-cubo-server.png`,
  'Gemini_Generated_Image_pxf9npxf9npxf9np.png': `${PICS}/cambiaesteicono-cumbre.png`,
  // UI icons
  'Gemini_Generated_Image_news9vnews9vnews.png': `${ICONS}/dgd-icon-calc.png`,
  'Gemini_Generated_Image_sjb809sjb809sjb8.png': `${ICONS}/dgd-icon-shop.png`,
  'Gemini_Generated_Image_3yjmor3yjmor3yjm.png': `${ICONS}/dgd-icon-zap.png`,
  'Gemini_Generated_Image_pkf9uqpkf9uqpkf9.png': `${ICONS}/dgd-icon-utensils.png`,
  'Gemini_Generated_Image_4r0d2z4r0d2z4r0d.png': `${ICONS}/dgd-icon-send.png`,
  'Gemini_Generated_Image_oa4lr4oa4lr4oa4l.png': `${ICONS}/dgd-icon-receipt.png`,
  'Gemini_Generated_Image_5netpr5netpr5net.png': `${ICONS}/dgd-icon-check.png`,
  'Gemini_Generated_Image_fzddr7fzddr7fzdd.png': `${ICONS}/dgd-icon-x.png`,
  'Gemini_Generated_Image_6fynhw6fynhw6fyn.png': `${ICONS}/dgd-icon-box.png`,
};

// list source
const available = readdirSync(SRC);
let ok = 0, miss = 0;
for (const [src, dst] of Object.entries(MAP)) {
  const full = join(SRC, src);
  if (!existsSync(full)) {
    console.warn(`MISSING: ${src}`);
    miss++;
    continue;
  }
  copyFileSync(full, dst);
  console.log(`OK ${src} → ${dst.split('/').pop()}`);
  ok++;
}
console.log(`\nCopied ${ok}, missing ${miss}`);
console.log(`\nSource dir contains: ${available.length} files`);
