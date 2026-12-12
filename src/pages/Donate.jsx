import React, { useCallback, useMemo, useState } from 'react';
import { FiCopy } from 'react-icons/fi';
import PayPalDonate from '../components/PayPalDonate.jsx';

const Donate = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] py-8 px-4 text-white sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="space-y-2 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">Support the work</p>
          <h1 className="text-3xl font-semibold text-white sm:text-4xl">Donate</h1>
          <p className="max-w-2xl text-sm text-white/75 sm:text-base">
            Give through M-Pesa / Paybill, bank transfer, or PayPal. Every gift restores hope.
          </p>
        </header>

        <DonationChannels />

        <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-600">How to give</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">3 easy steps to support</h3>
          <ol className="mt-4 space-y-4 text-sm text-slate-600">
            <li className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                1
              </span>
              <div>
                <p className="font-semibold text-slate-900">Choose your channel</p>
                <p>Start with M-Pesa / Paybill, or use bank details or PayPal.</p>
              </div>
            </li>
            <li className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                2
              </span>
              <div>
                <p className="font-semibold text-slate-900">Send your contribution</p>
                <p>Complete the transfer or PayPal checkout using the verified details above.</p>
              </div>
            </li>
            <li className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                3
              </span>
              <div>
                <p className="font-semibold text-slate-900">Share your receipt</p>
                <p>
                  Email proof of payment to{' '}
                  <span className="font-semibold text-emerald-700">reubenwairicufoundation@gmail.com</span> so we
                  can thank you promptly.
                </p>
              </div>
            </li>
          </ol>
        </div>

        <footer className="text-center text-xs text-white/70">
          Thank you for partnering with the Reuben Wairicu Foundation. Together we restore dignity,
          unlock opportunity, and ensure no neighbour is left behind.
        </footer>
      </div>
    </div>
  );
};

export default Donate;

const CopyRow = ({ label, value, fieldKey, copiedKey, onCopy }) => (
  <div className="flex w-full flex-col gap-2 border-b border-slate-200 py-3 last:border-b-0 last:pb-0 first:pt-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
    <div className="min-w-0 flex-1">
      <dt className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-500">{label}</dt>
      <dd className="mt-1 text-base font-semibold text-slate-900 break-words">{value}</dd>
    </div>
    <button
      type="button"
      onClick={() => onCopy(value, fieldKey)}
      className="inline-flex shrink-0 items-center gap-2 self-end rounded-lg border border-slate-200 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 sm:self-auto"
    >
      <FiCopy className="text-sm" />
      {copiedKey === fieldKey ? 'Copied!' : 'Copy'}
    </button>
  </div>
);

const DonationChannels = () => {
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = useCallback((text, key) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(''), 2000);
      })
      .catch(() => {
        setCopiedKey('');
      });
  }, []);

  const sections = useMemo(
    () => [
      {
        id: 'mpesa-paybill',
        step: '1 · M-Pesa & Paybill',
        title: 'M-Pesa & Paybill',
        description: 'Lipa na M-Pesa using Paybill, then confirm with Milly.',
        fields: [
          { key: 'paybillNumber', label: 'Paybill number', value: '247247' },
          { key: 'paybillAccount', label: 'Account number', value: '842169' },
          { key: 'mpesaPhone', label: 'M-Pesa / notifications', value: '0723 237 149 (Milly)' },
          { key: 'mpesaName', label: 'Account name', value: 'Reuben Wairicu Foundation' },
        ],
      },
      {
        id: 'bank',
        step: '2 · Bank details',
        title: 'Bank details',
        description: 'Direct deposit to Equity Bank.',
        fields: [
          { key: 'bankName', label: 'Bank', value: 'Equity Bank' },
          { key: 'accountName', label: 'Account name', value: 'Reuben Wairicu Foundation' },
          { key: 'accountNumber', label: 'Account number', value: '842169' },
        ],
      },
    ],
    []
  );

  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
      {sections.map((section) => (
        <section
          key={section.id}
          className="flex h-full flex-col rounded-[24px] border border-slate-200 bg-white p-5 sm:p-6"
        >
          <div className="space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-emerald-600">
              {section.step}
            </p>
            <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">{section.title}</h2>
            <p className="text-sm text-slate-600">{section.description}</p>
          </div>
          <dl className="mt-4 w-full flex-1 text-sm text-slate-600">
            {section.fields.map((field) => (
              <CopyRow
                key={field.key}
                label={field.label}
                value={field.value}
                fieldKey={`${section.id}-${field.key}`}
                copiedKey={copiedKey}
                onCopy={handleCopy}
              />
            ))}
          </dl>
          <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
            After sending, email confirmation to{' '}
            <a
              href="mailto:reubenwairicufoundation@gmail.com"
              className="font-semibold text-emerald-700 underline decoration-dotted underline-offset-4"
            >
              reubenwairicufoundation@gmail.com
            </a>
            .
          </p>
        </section>
      ))}

      <section className="flex h-full flex-col rounded-[24px] border border-slate-200 bg-white p-5 sm:p-6">
        <div className="space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-emerald-600">
            3 · PayPal
          </p>
          <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">PayPal</h2>
          <p className="text-sm text-slate-600">
            Prefer card or international giving? Donate securely with PayPal.
          </p>
        </div>
        <div className="mt-4 flex-1">
          <PayPalDonate embedded />
        </div>
      </section>
    </div>
  );
};
