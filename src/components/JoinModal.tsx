import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { AnimatePresence, m } from 'motion/react';
import { CircleCheck, GraduationCap, Hash, LoaderCircle, Send, User, X } from 'lucide-react';
import { brand, preRegistration as copy } from '../data/content';
import { submitPreRegistration, validatePreRegistration, type PreRegistration } from '../lib/registration';
import { InstagramIcon } from './icons/InstagramIcon';

interface JoinModalProps {
  open: boolean;
  onClose: () => void;
}

type Status = 'idle' | 'sending' | 'done' | 'error';

const EMPTY: PreRegistration = { nombre: '', carrera: '', contacto: '' };
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Bottom sheet de pre-registro (Nombre, Carrera, Número de cuenta/Teléfono). */
export function JoinModal({ open, onClose }: JoinModalProps) {
  const titleId = useId();
  const sheetRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<PreRegistration>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof PreRegistration, string>>>({});
  const [status, setStatus] = useState<Status>('idle');

  // Bloquea el scroll del fondo, mueve el foco al diálogo y lo devuelve al cerrar.
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => sheetRef.current?.focus());
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open]);

  // Escape cierra el diálogo aunque el foco haya quedado fuera (p. ej. tras desmontar el formulario).
  useEffect(() => {
    if (!open) return;
    const onDocKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onDocKeyDown);
    return () => document.removeEventListener('keydown', onDocKeyDown);
  }, [open, onClose]);

  // Tras un envío exitoso el formulario se desmonta: devolvemos el foco al diálogo.
  useEffect(() => {
    if (status === 'done') sheetRef.current?.focus();
  }, [status]);

  // Al cerrar después de un envío exitoso, deja el formulario limpio para la siguiente persona del stand.
  useEffect(() => {
    if (open || status !== 'done') return;
    const t = setTimeout(() => {
      setValues(EMPTY);
      setStatus('idle');
    }, 300);
    return () => clearTimeout(t);
  }, [open, status]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !sheetRef.current) return;
    const items = Array.from(sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === sheetRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const update = (field: keyof PreRegistration) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validatePreRegistration(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstInvalid = Object.keys(found)[0];
      sheetRef.current?.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      await submitPreRegistration({
        nombre: values.nombre.trim(),
        carrera: values.carrera.trim(),
        contacto: values.contacto.trim(),
      });
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <m.div
            key="backdrop"
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ieee-navy/60 backdrop-blur-sm"
          />
          <m.div
            key="sheet"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            onKeyDown={onKeyDown}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[92dvh] max-w-xl overflow-y-auto overscroll-contain rounded-t-3xl bg-white px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl outline-none"
          >
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200" aria-hidden="true" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-card text-slate-600 ring-1 ring-slate-200 active:scale-95"
            >
              <X className="size-5" />
            </button>

            {status === 'done' ? (
              <m.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-6 text-center"
              >
                <CircleCheck className="mx-auto size-14 text-ieee-blue" aria-hidden="true" />
                <h2 id={titleId} className="mt-3 text-2xl font-extrabold text-ieee-navy">
                  {copy.successTitle}
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-base leading-relaxed text-slate-600" role="status">
                  {copy.successText}
                </p>
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex h-12 items-center justify-center gap-2 rounded-xl bg-ieee-blue text-base font-bold text-white active:scale-[0.98]"
                >
                  <InstagramIcon className="size-5" />@{brand.instagramHandle}
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-3 h-12 w-full rounded-xl text-base font-bold text-ieee-blue ring-1 ring-slate-200"
                >
                  Cerrar
                </button>
              </m.div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="pr-1">
                <h2 id={titleId} className="pr-10 text-2xl font-extrabold text-ieee-navy">
                  {copy.title}
                </h2>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-slate-600">{copy.description}</p>

                <div className="mt-5 space-y-4">
                  <Field
                    name="nombre"
                    label={copy.fields.nombre.label}
                    placeholder={copy.fields.nombre.placeholder}
                    icon={<User className="size-5" />}
                    value={values.nombre}
                    onChange={update('nombre')}
                    error={errors.nombre}
                    autoComplete="name"
                    enterKeyHint="next"
                  />
                  <Field
                    name="carrera"
                    label={copy.fields.carrera.label}
                    placeholder={copy.fields.carrera.placeholder}
                    icon={<GraduationCap className="size-5" />}
                    value={values.carrera}
                    onChange={update('carrera')}
                    error={errors.carrera}
                    list="carreras-sugeridas"
                    autoComplete="off"
                    enterKeyHint="next"
                  />
                  <datalist id="carreras-sugeridas">
                    {copy.careerSuggestions.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                  <Field
                    name="contacto"
                    label={copy.fields.contacto.label}
                    placeholder={copy.fields.contacto.placeholder}
                    hint={copy.fields.contacto.hint}
                    icon={<Hash className="size-5" />}
                    value={values.contacto}
                    onChange={update('contacto')}
                    error={errors.contacto}
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="send"
                  />
                </div>

                {status === 'error' && (
                  <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
                    {copy.errorText}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-6 flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-accent text-base font-extrabold text-ieee-navy shadow-md shadow-accent/40 transition active:scale-[0.98] disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <>
                      <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
                      {copy.sending}
                    </>
                  ) : (
                    <>
                      <Send className="size-5" aria-hidden="true" />
                      {copy.submit}
                    </>
                  )}
                </button>
              </form>
            )}
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface FieldProps {
  name: keyof PreRegistration;
  label: string;
  placeholder: string;
  hint?: string;
  icon: ReactNode;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>['inputMode'];
  autoComplete?: string;
  enterKeyHint?: InputHTMLAttributes<HTMLInputElement>['enterKeyHint'];
  list?: string;
}

function Field({ name, label, placeholder, hint, icon, value, onChange, error, ...rest }: FieldProps) {
  const id = `campo-${name}`;
  const describedBy = [hint && !error ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ');

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-ieee-navy">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" aria-hidden="true">
          {icon}
        </span>
        {/* text-base (16px) evita el zoom automático de iOS al enfocar */}
        <input
          id={id}
          name={name}
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          required
          className={`h-12 w-full rounded-xl bg-card pr-3 pl-11 text-base text-slate-900 ring-1 transition outline-none placeholder:text-slate-400 focus:bg-white focus:ring-2 ${
            error ? 'ring-red-400 focus:ring-red-500' : 'ring-slate-200 focus:ring-ieee-electric'
          }`}
          {...rest}
        />
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
