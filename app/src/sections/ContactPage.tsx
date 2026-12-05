import { SiteMenu } from '@/components/SiteMenu';
import { useState } from 'react';
import { useLang, LanguageToggle } from '@/context/LanguageContext';
import { BackButton } from '@/components/BackButton';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

/*
 * Página de contacto. El formulario se envía con FormSubmit
 * (formsubmit.co), que reenvía el mensaje a support@lionnnlabs.com.
 * La primera vez FormSubmit manda un correo de activación a esa
 * dirección: hay que abrirlo y confirmar una sola vez.
 */
const TO = 'support@lionnnlabs.com';
const ENDPOINT = `https://formsubmit.co/ajax/${TO}`;

const INK = '#14182B';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactPage({ onNavigate }: ContactPageProps) {
  const { tr } = useLang();
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '', _honey: '' });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form._honey) return; // bots
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _replyto: form.email,
          _subject: `LionnnLabs · ${tr('New message from', 'Nuevo mensaje de')} ${form.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error();
      setStatus('sent');
      setForm({ name: '', email: '', message: '', _honey: '' });
    } catch {
      setStatus('error');
    }
  };

  const field =
    'w-full bg-white/55 backdrop-blur-sm border border-[#14182B]/15 rounded-xl px-4 py-3.5 text-[15px] placeholder:text-[#14182B]/40 outline-none focus:border-[#14182B]/60 focus:bg-white/75 transition';

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#ECE8DF] font-raleway" style={{ color: INK }}>
      {/* Mismo fondo que la home */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="home-aura absolute -inset-[10%]" />
        <div className="home-grain absolute -inset-[50%]" />
      </div>

      <header className="relative z-10 flex items-center justify-between gap-4 py-5 px-5 md:px-8">
        <button onClick={() => onNavigate('home')} className="min-w-0 min-h-0" aria-label="LionnnLabs home">
          <img src="/logo.png" alt="LIONNN LABS" className="h-5 md:h-7 w-auto object-contain brightness-0 opacity-90" />
        </button>
        <div className="flex items-center gap-5 text-[11px] font-medium tracking-[0.2em] uppercase">
          <LanguageToggle dark />
          <BackButton onClick={() => onNavigate('home')} />
        </div>
              <SiteMenu current="contact" onNavigate={onNavigate} dark className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      </header>
      <SiteMenu current="contact" onNavigate={onNavigate} dark className="lg:hidden relative z-10 px-5 pb-2" />

      <main className="relative z-10 px-5 md:px-8 pt-8 md:pt-16 pb-20 grid md:grid-cols-[1fr_1.1fr] gap-12 md:gap-16 max-w-[72rem] mx-auto items-start">
        <div className="min-w-0">
          <h1 className="font-wheel font-bold tracking-[-0.02em] leading-[0.95] text-[clamp(3rem,8vw,6.5rem)]">
            {tr('Contact', 'Contacto')}
          </h1>
          <p className="mt-6 text-base md:text-lg leading-relaxed max-w-[28rem]">
            {tr(
              'Questions about a product, a download, or a project? Write to us and we’ll get back to you.',
              '¿Dudas sobre un producto, una descarga o un proyecto? Escríbenos y te responderemos.'
            )}
          </p>
          <p className="mt-8 text-[11px] tracking-[0.25em] uppercase opacity-60">{tr('Or email us at', 'O escríbenos a')}</p>
          <a href={`mailto:${TO}`} className="mt-2 inline-block text-lg underline underline-offset-4 decoration-[#14182B]/30 hover:decoration-[#14182B]">
            {TO}
          </a>
        </div>

        <div className="min-w-0">
          {status === 'sent' ? (
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-[#14182B]/10">
              <p className="font-wheel font-bold text-3xl">{tr('Message sent', 'Mensaje enviado')}</p>
              <p className="mt-3 leading-relaxed">
                {tr('Thanks for writing. We’ll reply to your email soon.', 'Gracias por escribir. Te responderemos a tu correo pronto.')}
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-6 min-w-0 min-h-0 text-sm underline underline-offset-4"
              >
                {tr('Send another message', 'Enviar otro mensaje')}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4">
              <label className="grid gap-2">
                <span className="text-[11px] tracking-[0.22em] uppercase opacity-70">{tr('Name', 'Nombre')}</span>
                <input id="contact-name" required value={form.name} onChange={set('name')} autoComplete="name" className={field} />
              </label>
              <label className="grid gap-2">
                <span className="text-[11px] tracking-[0.22em] uppercase opacity-70">Email</span>
                <input id="contact-email" required type="email" value={form.email} onChange={set('email')} autoComplete="email" className={field} />
              </label>
              <label className="grid gap-2">
                <span className="text-[11px] tracking-[0.22em] uppercase opacity-70">{tr('Message', 'Mensaje')}</span>
                <textarea id="contact-message" required rows={6} value={form.message} onChange={set('message')} className={`${field} resize-y min-h-[9rem]`} />
              </label>
              {/* Trampa para bots, invisible para personas */}
              <input type="text" name="_honey" value={form._honey} onChange={set('_honey')} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              {status === 'error' && (
                <p className="text-sm text-[#B3261E]">
                  {tr(
                    `The message couldn’t be sent. Please try again or email ${TO}.`,
                    `No se pudo enviar el mensaje. Inténtalo de nuevo o escribe a ${TO}.`
                  )}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-2 justify-self-start bg-[#14182B] text-[#F2EEE6] rounded-full px-8 py-3.5 text-sm font-semibold tracking-[0.12em] uppercase hover:bg-[#2A3160] disabled:opacity-60 transition-colors"
              >
                {status === 'sending' ? tr('Sending…', 'Enviando…') : tr('Send message', 'Enviar mensaje')}
              </button>
            </form>
          )}
        </div>
      </main>
    </section>
  );
}
