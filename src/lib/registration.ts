/**
 * Envío del pre-registro.
 *
 * - Si existe `VITE_REGISTRATION_ENDPOINT` (ver .env.example) se hace POST JSON a ese URL
 *   (Google Apps Script, Formspree, una API propia, etc.).
 * - Si no, se guarda en localStorage del dispositivo (modo demo / stand sin backend).
 */
export interface PreRegistration {
  nombre: string;
  carrera: string;
  contacto: string;
}

const ENDPOINT = (import.meta.env.VITE_REGISTRATION_ENDPOINT as string | undefined)?.trim();
const STORAGE_KEY = 'ieee-unitec:preregistros';

export type SubmitMode = 'remote' | 'local';

export async function submitPreRegistration(data: PreRegistration): Promise<SubmitMode> {
  const payload = { ...data, enviadoEn: new Date().toISOString() };

  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Error ${res.status} al enviar el pre-registro`);
    return 'remote';
  }

  const prev = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as unknown[];
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...prev, payload]));
  return 'local';
}

/** Validación simple compartida por el formulario. Devuelve mensajes por campo. */
export function validatePreRegistration(data: PreRegistration): Partial<Record<keyof PreRegistration, string>> {
  const errors: Partial<Record<keyof PreRegistration, string>> = {};
  if (data.nombre.trim().length < 3) errors.nombre = 'Escribe tu nombre completo.';
  if (data.carrera.trim().length < 3) errors.carrera = 'Indica tu carrera.';
  const digits = data.contacto.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 12) errors.contacto = 'Ingresa un número de 8 a 12 dígitos.';
  return errors;
}
