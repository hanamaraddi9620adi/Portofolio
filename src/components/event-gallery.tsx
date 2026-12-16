"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import type { EventMedia } from "@/content/hackathons";
import styles from "./event-gallery.module.css";

export function EventGallery({
  name,
  media,
}: {
  name: string;
  media: EventMedia[];
}) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = media[index];
  const step = (offset: number) =>
    setIndex((value) => (value + offset + media.length) % media.length);

  const controls = media.length > 1 && (
    <div className={styles.controls}>
      <button
        type="button"
        onClick={() => step(-1)}
        aria-label={`Previous ${name} image`}
      >
        <ChevronLeft size={18} />
      </button>
      <span aria-live="polite" aria-atomic="true">
        {index + 1} / {media.length}
      </span>
      <button
        type="button"
        onClick={() => step(1)}
        aria-label={`Next ${name} image`}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
  return (
    <div className={styles.gallery} role="group" aria-label={`${name} gallery`}>
      <button
        className={styles.frame}
        type="button"
        aria-label={`Enlarge image · ${current.caption}`}
        onClick={() => dialog.current?.showModal()}
      >
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="(max-width: 700px) 92vw, (max-width: 1100px) 50vw, 860px"
          style={{
            objectFit: index === 0 && !current.screen ? "cover" : "contain",
            objectPosition: current.position ?? "center",
          }}
        />
        <span className={styles.expand}>
          <Expand size={16} />
        </span>
      </button>
      {controls}
      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-label={`${name} enlarged image`}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <div className={styles.viewer}>
          <button
            type="button"
            className={styles.close}
            onClick={() => dialog.current?.close()}
            aria-label="Close gallery"
          >
            <X size={20} />
          </button>
          <div className={styles.full}>
            <Image
              src={current.src}
              alt={current.alt}
              fill
              unoptimized
              style={{ objectFit: "contain" }}
            />
          </div>
          <div className={styles.caption}>
            <span aria-live="polite">{current.caption}</span>
            {controls}
          </div>
        </div>
      </dialog>
    </div>
  );
}
