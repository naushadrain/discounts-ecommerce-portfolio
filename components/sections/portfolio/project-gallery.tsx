"use client";
import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { useState } from "react";
import type { Preview } from "@/types/project";

export function DevicePreview({ image }: { image: Preview }) {
  return <span className={"device-preview device-" + image.device.toLowerCase()}>
    <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 768px) 48vw, 94vw"/>
  </span>;
}

export function ProjectGallery({ images, concept }: { images: readonly Preview[]; concept: boolean }) {
  const [index, setIndex] = useState(0);
  const current = images[index];
  if (!current) return null;
  function move(delta: number) { setIndex(i => (i + delta + images.length) % images.length); }
  return <Dialog.Root>
    <div className="preview-grid">{images.map((img,i) => <figure key={img.src}>
      <Dialog.Trigger onClick={() => setIndex(i)} aria-label={"Enlarge " + img.caption}><DevicePreview image={img}/></Dialog.Trigger>
      <figcaption>{img.caption} · {concept ? "Illustrative Software Concept" : img.device}</figcaption>
    </figure>)}</div>
    <Dialog.Portal><Dialog.Backdrop className="work-overlay"/>
      <Dialog.Popup className="work-lightbox" onKeyDown={e => {
        if(e.key === "ArrowLeft" || e.key === "ArrowRight") {e.preventDefault(); move(e.key === "ArrowLeft" ? -1 : 1);}
      }}>
        <div className="work-count"><Dialog.Title>{current.caption}</Dialog.Title><Dialog.Close>Close</Dialog.Close></div>
        <DevicePreview image={current}/>
        <Dialog.Description aria-live="polite">{index + 1} of {images.length} · {current.caption}{concept && " · Illustrative Software Concept"}</Dialog.Description>
        {images.length > 1 && <div className="work-count"><button onClick={() => move(-1)}>Previous image</button><button onClick={() => move(1)}>Next image</button></div>}
      </Dialog.Popup></Dialog.Portal>
  </Dialog.Root>;
}
