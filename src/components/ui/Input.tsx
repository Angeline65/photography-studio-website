'use client';

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, className = '', id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold uppercase tracking-wider text-charcoal-300 dark:text-charcoal-300">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full bg-charcoal-800 dark:bg-charcoal-800 border ${
          error ? 'border-red-500' : 'border-charcoal-500 dark:border-charcoal-500'
        } rounded-xl px-4 py-3 text-sm text-white placeholder-charcoal-400 focus:outline-none focus:border-gold-500 transition-colors ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className = '', id, ...props }: TextareaProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold uppercase tracking-wider text-charcoal-300">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        className={`w-full bg-charcoal-800 border ${
          error ? 'border-red-500' : 'border-charcoal-500'
        } rounded-xl px-4 py-3 text-sm text-white placeholder-charcoal-400 focus:outline-none focus:border-gold-500 transition-colors resize-y min-h-[100px] ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, options, className = '', id, ...props }: SelectProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold uppercase tracking-wider text-charcoal-300">
          {label}
        </label>
      )}
      <select
        id={inputId}
        className={`w-full bg-charcoal-800 border ${
          error ? 'border-red-500' : 'border-charcoal-500'
        } rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition-colors cursor-pointer ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}
