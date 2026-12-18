import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import IconChevronLeft from '@tabler/icons-react/icons/IconChevronLeft';
import IconChevronRight from '@tabler/icons-react/icons/IconChevronRight';
import IconX from '@tabler/icons-react/icons/IconX';

interface Photo {
  src: string;
  alt: string;
  title: string;
  trigger: HTMLButtonElement;
}

export default function PhysicalGallery({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [gallery, setGallery] = useState<{ photos: Photo[]; index: number } | null>(null);
  const photo = gallery?.photos[gallery.index];

  function openPhoto(event: MouseEvent<HTMLDivElement>) {
    const trigger = event.target instanceof Element ? event.target.closest('.preview-trigger') : null;
    const modal = dialog.current;
    if (!trigger || !modal || modal.open) return;

    const photos = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('.preview-trigger')
    ).flatMap((button) => {
      const image = button.closest('article')?.querySelector('img');
      if (!image) return [];
      return [{ src: image.dataset.previewSrc || image.src, alt: image.alt, title: button.textContent.trim(), trigger: button }];
    });

    const index = photos.findIndex((item) => item.trigger === trigger);
    if (index < 0) return;

    opener.current = photos[index].trigger;
    setGallery({ photos, index });
    modal.showModal();
  }

  function movePhoto(direction: number) {
    setGallery((current) => {
      if (!current) return current;
      const count = current.photos.length;
      return { ...current, index: (current.index + direction + count) % count };
    });
  }

  return (
    <div onClick={openPhoto}>
      {children}
      <dialog
        ref={dialog}
        id="physical-preview"
        className="t-dialog physical-preview"
        aria-labelledby="physical-preview-title"
        onClose={() => {
          if (dialog.current?.open) return;
          setGallery(null);
          opener.current?.focus({ preventScroll: true });
          opener.current = null;
        }}
        onCancel={(event) => {
          event.preventDefault();
          event.currentTarget.close();
        }}
        onClick={(event) => {
          event.stopPropagation();
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
        }}
      >
        <div className="physical-preview-panel">
          <div className="flex items-center justify-between gap-3">
            <h2 id="physical-preview-title" className="!m-0 text-base" aria-live="polite">
              {photo?.title ?? 'Vista ampliada'}
            </h2>
            <button
              type="button"
              className="t-btn ghost preview-close"
              aria-label="Cerrar vista ampliada"
              onClick={() => dialog.current?.close()}
            >
              <IconX size={21} stroke={1.75} aria-hidden="true" />
            </button>
          </div>
          <div className="physical-preview-frame">
            {photo && <img src={photo.src} alt={photo.alt} />}
          </div>
          <div className="flex items-center justify-between gap-2">
            <button type="button" className="t-btn ghost" onClick={() => movePhoto(-1)}>
              <IconChevronLeft size={17} stroke={1.75} aria-hidden="true" /> Anterior
            </button>
            <span className="font-mono text-xs text-muted">
              {gallery && `${gallery.index + 1} / ${gallery.photos.length}`}
            </span>
            <button type="button" className="t-btn ghost" onClick={() => movePhoto(1)}>
              Siguiente <IconChevronRight size={17} stroke={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
