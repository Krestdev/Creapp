import { TriangleAlert } from "lucide-react";
import React from "react";

const MESSAGE =
  "Le 28 novembre à 12h00, le système sera suspendu en vue de la migration vers la nouvelle application.";

/** Répétitions par moitié : assez pour couvrir un grand écran sans trou. */
const COPIES = 5;

/**
 * Annonce urgente et permanente (non refermable) de la suspension du système.
 * Hauteur fixe de 40px : les mises en page qui l'affichent la déduisent de la
 * leur. À retirer une fois la migration faite.
 */
export default function MaintenanceBanner() {
  return (
    <div className="flex h-10 w-full shrink-0 items-center overflow-hidden bg-red-600 text-white">
      <p role="alert" className="sr-only">
        {`Annonce urgente : ${MESSAGE}`}
      </p>
      <div
        aria-hidden
        className="flex h-full shrink-0 items-center gap-2 bg-red-800 px-3 text-sm font-bold uppercase tracking-wide"
      >
        <TriangleAlert className="size-4 animate-pulse" />
        {"Urgent"}
      </div>
      <div aria-hidden className="min-w-0 flex-1 overflow-hidden">
        {/* Deux moitiés identiques : le décalage de -50% boucle sans saut. */}
        <div className="maintenance-marquee flex w-max">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0">
              {Array.from({ length: COPIES }, (_, i) => (
                <span
                  key={i}
                  className="shrink-0 whitespace-nowrap px-8 text-sm font-semibold"
                >
                  {MESSAGE}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
