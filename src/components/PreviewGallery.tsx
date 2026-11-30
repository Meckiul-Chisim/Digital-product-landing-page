import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import type { ImageAsset } from '../data/types'

/** Thumbnails that open a larger view in a native <dialog> (Esc closes, focus is handled by the browser). */
export default function PreviewGallery({ images }: { images: ImageAsset[] }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<ImageAsset | null>(null)
  const open = (im: ImageAsset) => { setActive(im); ref.current?.showModal() }
  return (
    <>
      <ul className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {images.map((im) => (
          <li key={im.src}>
            <figure>
              <button type="button" onClick={() => open(im)} aria-label={`Enlarge: ${im.caption ?? im.alt}`}
                className="block w-full overflow-hidden rounded-md border border-line bg-surface shadow-[var(--shadow)] transition duration-300 hover:-translate-y-0.5">
                <img src={im.src} alt={im.alt} width={im.width} height={im.height} loading="lazy" decoding="async" className="h-auto w-full" />
              </button>
              {im.caption && <figcaption className="mt-2 text-sm text-muted">{im.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      <dialog ref={ref} onClick={(e) => { if (e.target === ref.current) ref.current?.close() }} onClose={() => setActive(null)}
        className="m-auto max-h-[92vh] max-w-[92vw] rounded-lg border border-line bg-paper p-3 text-ink backdrop:bg-black/70">
        {active && (
          <div className="relative">
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="absolute right-1 top-1 grid size-10 place-items-center rounded-md bg-paper/90 text-ink"><X className="size-5" aria-hidden /></button>
            <img src={active.src} alt={active.alt} className="max-h-[80vh] w-auto max-w-full rounded" />
            {active.caption && <p className="mt-2 text-center text-sm text-muted">{active.caption}</p>}
          </div>
        )}
      </dialog>
    </>
  )
}
