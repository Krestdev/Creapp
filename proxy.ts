import { NextResponse, type NextRequest } from "next/server";

/** Page statique : sans l'application, donc sans appel à l'API. */
const SUSPENDED_PAGE = "/suspendu.html";

/**
 * `SITE_SUSPENDED=true` redirige tout le monde vers la page de suspension.
 * Toute autre valeur, ou l'absence de la variable, laisse le site actif. La
 * variable est lue par le serveur en cours d'exécution : un redémarrage suffit.
 */
export function proxy(request: NextRequest) {
  const suspended = process.env.SITE_SUSPENDED?.trim().toLowerCase() === "true";
  const onSuspendedPage = request.nextUrl.pathname === SUSPENDED_PAGE;

  if (suspended && !onSuspendedPage) {
    return NextResponse.redirect(new URL(SUSPENDED_PAGE, request.url));
  }
  // Site réactivé : on ne reste pas coincé sur la page de suspension.
  if (!suspended && onSuspendedPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Tout, sauf les fichiers de build et les visuels de la page de suspension.
  matcher: ["/((?!_next/static|_next/image|logo-icon.svg|suspendu/).*)"],
};
