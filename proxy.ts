import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/lib/services";

/**
 * Com Cache Components a resposta de uma página começa com status 200 antes
 * de o notFound() rodar. Aqui o slug é verificado antes do streaming: um
 * serviço inexistente é reescrito para uma rota sem correspondência, e o
 * Next responde com a página 404 e o status HTTP 404 corretos.
 */
const slugs = new Set(services.map((s) => s.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !slugs.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/__pagina-nao-encontrada", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/servicos/:slug",
};
