"use client";

import Image from "next/image";
import type { Ref } from "react";
import { certifications } from "@/lib/content";

/** Contents of the desk drawer: scanned certificates first, then the rest. */
export function CertificateDialog({ ref, onClose }: { ref: Ref<HTMLDialogElement>; onClose: () => void }) {
  const scans = certifications.filter((c) => c.image);
  const others = certifications.filter((c) => !c.image);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog element itself.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      aria-labelledby="certificates-title"
      className="cert-dialog"
    >
      <div className="cert-body">
        <div className="flex items-start justify-between gap-6">
          <h2 id="certificates-title" className="font-display text-3xl font-medium text-ink md:text-4xl">
            Certificates and workshops
          </h2>
          <form method="dialog">
            <button className="desk-close">Close</button>
          </form>
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {scans.map((c) => (
            <li key={c.title}>
              <a href={c.image} target="_blank" rel="noreferrer" className="cert-scan">
                <Image src={c.image!} alt={`Certificate: ${c.title}`} width={1521} height={1075} sizes="(max-width: 640px) 90vw, 420px" className="h-auto w-full" />
              </a>
              <p className="mt-3 text-ink">{c.title}</p>
              <p className="text-sm text-taupe">
                {c.organisation}, {c.year}
              </p>
            </li>
          ))}
        </ul>

        <ul className="mt-8 grid gap-x-6 sm:grid-cols-2">
          {others.map((c) => (
            <li key={c.title} className="border-t border-stone py-4">
              <p className="text-ink">{c.title}</p>
              <p className="text-sm text-taupe">
                {c.organisation}, {c.year}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
