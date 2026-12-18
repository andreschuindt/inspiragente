import sharp from "sharp";
const artwork = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#382641"/><stop offset=".45" stop-color="#7a4a63"/><stop offset=".75" stop-color="#e8a37c"/><stop offset="1" stop-color="#f6cf9f"/>
</linearGradient>
<linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#f2b98a"/><stop offset="1" stop-color="#493154"/>
</linearGradient>
</defs>
<rect width="1080" height="1080" fill="url(#sky)"/>
<circle cx="540" cy="690" r="150" fill="#ffd9a8" opacity=".95"/>
<circle cx="540" cy="690" r="205" fill="#ffd9a8" opacity=".22"/>
<path d="M0 700 Q 220 620 460 685 T 1080 665 V1080 H0 Z" fill="#55684f"/>
<path d="M0 790 Q 300 720 620 780 T 1080 760 V1080 H0 Z" fill="url(#river)" opacity=".92"/>
<path d="M0 905 Q 360 845 720 895 T 1080 880 V1080 H0 Z" fill="#382641"/>
<g fill="#2c1e33">
<circle cx="400" cy="858" r="17"/><path d="M400 875 q-34 6 -44 44 l88 0 q-10 -38 -44 -44z"/>
<circle cx="540" cy="842" r="19"/><path d="M540 861 q-38 7 -50 50 l100 0 q-12 -43 -50 -50z"/>
<circle cx="680" cy="858" r="17"/><path d="M680 875 q-34 6 -44 44 l88 0 q-10 -38 -44 -44z"/>
</g>
<text x="540" y="128" text-anchor="middle" fill="#ebc5ad" font-size="31" letter-spacing="9" font-family="sans-serif" font-weight="700">MOVIMENTO RESPIRA · PIRACICABA</text>
<text x="540" y="268" text-anchor="middle" fill="#fffdfa" font-size="138" font-family="Georgia,serif" font-weight="700">Pira Offline</text>
<text x="540" y="352" text-anchor="middle" fill="#faf0e8" font-size="47" font-family="Georgia,serif" font-style="italic">E se a cidade voltasse a respirar junto?</text>
<rect x="212" y="972" width="656" height="64" rx="32" fill="#382641"/>
<text x="540" y="1014" text-anchor="middle" fill="#fffdfa" font-size="33" font-family="sans-serif" font-weight="700">inspiragente.vercel.app/piraoffline</text>
</svg>`;
export default async function handler(req, res) {
  try {
    const jpg = await sharp(Buffer.from(artwork)).jpeg({ quality: 88 }).toBuffer();
    res.statusCode = 200;
    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader("Cache-Control", "public,max-age=3600,s-maxage=604800");
    res.setHeader("Content-Length", jpg.length);
    res.end(jpg);
  } catch (e) {
    res.statusCode = 500;
    res.end("Imagem indisponível");
  }
}
