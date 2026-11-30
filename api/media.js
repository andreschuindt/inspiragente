// Compatibilidade com URLs /api/media já utilizadas em divulgações antigas.
// Os arquivos de imagem agora são servidos pelo próprio Programa Inspira Gente.
const media = Object.freeze({
  hero: "/assets/inspiragente-hero-leitura.avif",
  comunidade: "/assets/inspiragente-comunidade.avif",
  andre: "/assets/inspiragente-andre.jpg",
});

export default function handler(req, res) {
  const name = String(req.query?.name ?? "");
  const path = Object.hasOwn(media, name) ? media[name] : null;
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (!path) {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.end("Imagem não encontrada");
  }
  res.statusCode = 307;
  res.setHeader("Location", path);
  res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400");
  return res.end();
}
