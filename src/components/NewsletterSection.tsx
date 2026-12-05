import React, { useState } from 'react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!validEmail) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <div className="border-b border-[#F0EDE7]/12 pb-12 mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-6 space-y-2.5">
          <p className="text-xs tracking-[0.22em] uppercase text-[#D9CCB8]">
            Private Correspondence
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#F0EDE7]">
            Receive seasonal notes from the House.
          </h2>
          <p className="text-sm text-[#AAAEB2] max-w-md leading-relaxed">
            Occasional letters on new editions and olfactory studies. No noise, no
            automated promotions.
          </p>
        </div>

        <div className="lg:col-span-6">
          {submittedEmail ? (
            <div
              role="status"
              className="p-4 border border-[#D9CCB8]/40 bg-[#27374D]/35 text-sm text-[#F0EDE7]"
            >
              <p className="font-medium text-[#D9CCB8]">
                Recorded for this preview session ({submittedEmail}).
              </p>
              <p className="text-xs text-[#AAAEB2] mt-1">
                Frontend demonstration mode: no live email dispatch or mailing list server
                is connected.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
              <label
                htmlFor="royalash-newsletter-email"
                className="block text-[11px] tracking-[0.16em] uppercase text-[#AAAEB2]"
              >
                Email Address
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="royalash-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="name@domain.com"
                  aria-invalid={Boolean(error)}
                  className="flex-1 px-4 py-3 bg-[#1D2024] border border-[#F0EDE7]/20 text-sm text-[#F0EDE7] placeholder:text-[#6E747B] focus:outline-none focus:border-[#D9CCB8]"
                />
                <button
                  type="submit"
                  className="px-7 py-3 bg-[#D9CCB8] text-[#252525] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#F0EDE7] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9CCB8]"
                >
                  Join List
                </button>
              </div>
              {error && (
                <p role="alert" className="text-xs text-[#D9CCB8]">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
