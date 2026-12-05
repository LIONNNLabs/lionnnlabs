import { useState } from 'react';
import { useLang } from '@/context/LanguageContext';

/**
 * Formulario para que la gente califique Chromatic (1 a 5 estrellas + comentario).
 * Se envía por FormSubmit al correo de soporte. Las reseñas NO se publican solas:
 * Luis las revisa y las agrega a `chromaticReviews` en src/data/products.ts.
 */
const ENDPOINT = 'https://formsubmit.co/ajax/support@lionnnlabs.com';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ReviewForm({ hasReviews }: { hasReviews: boolean }) {
  const { tr } = useLang();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', comment: '', _honey: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [needStars, setNeedStars] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form._honey) return;
    if (!rating) { setNeedStars(true); return; }
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          producto: 'Chromatic Powergrade',
          estrellas: `${rating} / 5`,
          name: form.name,
          email: form.email || '-',
          comentario: form.comment,
          _replyto: form.email || undefined,
          _subject: `LionnnLabs · Nueva reseña de Chromatic (${rating}★) · ${form.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error();
      setStatus('sent');
      setForm({ name: '', email: '', comment: '', _honey: '' });
      setRating(0);
    } catch {
      setStatus('error');
    }
  };

  const shown = hover || rating;
  const labels = [
    tr('Poor', 'Malo'), tr('Fair', 'Regular'), tr('Good', 'Bueno'), tr('Very good', 'Muy bueno'), tr('Excellent', 'Excelente'),
  ];
  const field =
    'w-full bg-white/55 border border-[#111111]/15 rounded-xl px-4 py-3.5 text-[15px] placeholder:text-[#111111]/40 outline-none focus:border-[#111111]/60 focus:bg-white/75 transition';

  return (
    <section className="bg-[#D2D2D2] bg-grain text-black px-5 md:px-10 pt-16 md:pt-20 pb-16 md:pb-24">
      <div className="max-w-[36rem] mx-auto text-center font-raleway">
        <h2 className="font-semibold text-3xl md:text-[2.4rem] leading-tight tracking-[-0.01em]">
          {tr('Rate Chromatic', 'Califica Chromatic')}
        </h2>
        <p className="font-light text-sm md:text-[15px] mt-3 text-black/70">
          {hasReviews
            ? tr('Used it on your footage? Tell us how it went.', '¿Ya lo usaste en tu material? Cuéntanos qué tal te fue.')
            : tr('Be the first to review it. Tell us how it worked on your footage.', 'Sé el primero en dejar tu reseña. Cuéntanos cómo funcionó en tu material.')}
        </p>

        {status === 'sent' ? (
          <div className="mt-10 rounded-2xl bg-white/55 border border-black/10 px-6 py-8">
            <p className="text-2xl tracking-[0.12em]" aria-hidden="true">★★★★★</p>
            <p className="font-semibold mt-3">{tr('Thank you for your review!', '¡Gracias por tu reseña!')}</p>
            <p className="font-light text-sm mt-2 text-black/70">
              {tr('It will appear on this page after we check it.', 'Aparecerá en esta página después de revisarla.')}
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="min-w-0 min-h-0 mt-5 text-xs uppercase tracking-[0.12em] underline underline-offset-4"
            >
              {tr('Write another review', 'Escribir otra reseña')}
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 text-left">
            {/* Estrellas */}
            <div className="flex flex-col items-center">
              <div className="flex gap-1.5" role="radiogroup" aria-label={tr('Rating', 'Calificación')} onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={`${n} ${n === 1 ? tr('star', 'estrella') : tr('stars', 'estrellas')}`}
                    onMouseEnter={() => setHover(n)}
                    onFocus={() => setHover(n)}
                    onBlur={() => setHover(0)}
                    onClick={() => { setRating(n); setNeedStars(false); }}
                    className="min-w-0 min-h-0 p-1 transition-transform hover:scale-110"
                  >
                    <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"
                        fill={n <= shown ? '#111111' : 'transparent'}
                        stroke="#111111"
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                ))}
              </div>
              <p className={`text-xs uppercase tracking-[0.12em] mt-2 h-4 ${needStars ? 'text-[#C73E25]' : 'text-black/60'}`}>
                {needStars ? tr('Choose your stars', 'Elige tus estrellas') : shown ? labels[shown - 1] : ''}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              <input required value={form.name} onChange={set('name')} placeholder={tr('Your name', 'Tu nombre')} className={field} maxLength={60} />
              <input type="email" value={form.email} onChange={set('email')} placeholder={tr('Email (optional, not shown)', 'Correo (opcional, no se publica)')} className={field} />
            </div>
            <textarea
              required
              value={form.comment}
              onChange={set('comment')}
              placeholder={tr('Your comment', 'Tu comentario')}
              rows={4}
              maxLength={600}
              className={`${field} mt-3 resize-none`}
            />
            <input type="text" tabIndex={-1} autoComplete="off" value={form._honey} onChange={set('_honey')} className="hidden" aria-hidden="true" />

            <div className="flex flex-col items-center mt-6">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="min-w-0 min-h-0 bg-black text-white rounded-2xl px-10 py-3.5 font-bold uppercase tracking-[0.06em] text-sm hover:bg-black/85 disabled:opacity-60 transition"
              >
                {status === 'sending' ? tr('Sending…', 'Enviando…') : tr('Send review', 'Enviar reseña')}
              </button>
              {status === 'error' && (
                <p className="text-sm text-[#C73E25] mt-3">
                  {tr('Something went wrong. Please try again.', 'Algo salió mal. Inténtalo de nuevo.')}
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
