 'use client';
import { useEffect, useRef, type ReactNode } from 'react';
export default function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return <dialog ref={ref} aria-labelledby="modal-title" onClose={onClose} onCancel={onClose} className="m-auto w-[min(92vw,560px)] rounded-2xl border border-line bg-bg p-0 text-fg shadow-2xl backdrop:bg-black/65">
    <div className="p-6 sm:p-8"><div className="flex items-start justify-between gap-5"><h2 id="modal-title" className="text-xl font-semibold tracking-tight">{title}</h2><button type="button" onClick={onClose} aria-label="Close dialog" className="text-muted hover:text-fg text-xl">×</button></div><div className="mt-5">{children}</div></div>
  </dialog>;
}
