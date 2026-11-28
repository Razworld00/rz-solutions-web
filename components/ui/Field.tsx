import type { InputHTMLAttributes, TextareaHTMLAttributes, ReactNode } from 'react';
type Props = { label: string; hint?: string; error?: string; id: string; children?: ReactNode };
export function Field({ label, hint, error, id, children }: Props) {
  return <div className="space-y-2"><label htmlFor={id} className="block text-xs font-semibold text-fg">{label}</label>{children}{error ? <p role="alert" className="text-xs text-amber-400">{error}</p> : hint ? <p className="text-xs text-muted">{hint}</p> : null}</div>;
}
export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`w-full min-h-11 px-3.5 py-2.5 text-sm transition-colors ${props.className ?? ''}`} />;
}
export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`w-full min-h-28 px-3.5 py-3 text-sm transition-colors ${props.className ?? ''}`} />;
}
