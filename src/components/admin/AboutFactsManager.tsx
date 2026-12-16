import {
  Code2,
  GraduationCap,
  Lightbulb,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
  type LucideIcon,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { createAboutFact, deleteAboutFact, updateAboutFact } from '../../lib/api';
import type { AboutFact, PortfolioContent } from '../../types/portfolio';

interface AboutFactsManagerProps {
  aboutFacts: AboutFact[];
  onUpdated: (content: PortfolioContent) => void;
}

const ICON_OPTIONS: Array<{ value: AboutFact['icon']; label: string }> = [
  { value: 'education', label: 'Education cap' },
  { value: 'code', label: 'Code brackets' },
  { value: 'lightbulb', label: 'Lightbulb' },
  { value: 'sparkles', label: 'Sparkles' },
];

const ACCENT_OPTIONS: Array<{ value: AboutFact['accent']; label: string }> = [
  { value: 'sage', label: 'Sage' },
  { value: 'blush', label: 'Blush' },
  { value: 'butter', label: 'Butter' },
  { value: 'light', label: 'Light' },
];

const FACT_ICONS: Record<AboutFact['icon'], LucideIcon> = {
  education: GraduationCap,
  code: Code2,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
};

const ICON_PREVIEW_STYLES: Record<AboutFact['accent'], string> = {
  sage: 'bg-sage-500 text-white',
  blush: 'bg-blush-300 text-sage-900',
  butter: 'bg-butter text-sage-800',
  light: 'bg-sage-100 text-sage-600',
};

export function AboutFactsManager({ aboutFacts, onUpdated }: AboutFactsManagerProps) {
  const [label, setLabel] = useState('');
  const [headline, setHeadline] = useState('');
  const [detail, setDetail] = useState('');
  const [tags, setTags] = useState('');
  const [icon, setIcon] = useState<AboutFact['icon']>('sparkles');
  const [accent, setAccent] = useState<AboutFact['accent']>('light');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  function resetForm() {
    setEditingId(null);
    setLabel('');
    setHeadline('');
    setDetail('');
    setTags('');
    setIcon('sparkles');
    setAccent('light');
  }

  function startEdit(fact: AboutFact) {
    setEditingId(fact.id);
    setLabel(fact.label);
    setHeadline(fact.headline);
    setDetail(fact.detail);
    setTags(fact.tags.join(', '));
    setIcon(fact.icon);
    setAccent(fact.accent);
    setStatus(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);
    if (!label.trim() || !headline.trim()) {
      setStatus({ type: 'error', text: 'Card label and headline are required.' });
      return;
    }

    const payload = {
      label: label.trim(),
      headline: headline.trim(),
      detail: detail.trim(),
      tags: tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
      icon,
      accent,
    };

    setSaving(true);
    try {
      if (editingId) {
        const updated = await updateAboutFact(editingId, payload);
        onUpdated(updated);
        setStatus({ type: 'success', text: 'About card updated.' });
        resetForm();
      } else {
        const { content } = await createAboutFact(payload);
        onUpdated(content);
        setStatus({ type: 'success', text: 'About card added.' });
        resetForm();
      }
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save about card.',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(fact: AboutFact) {
    setStatus(null);
    try {
      const updated = await deleteAboutFact(fact.id);
      onUpdated(updated);
      if (editingId === fact.id) resetForm();
      setStatus({ type: 'success', text: `Removed "${fact.label}".` });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete about card.',
      });
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-xl font-bold text-sage-900">About Cards</h2>
        <p className="mt-1 text-sm text-sage-600">
          Manage the personal information cards shown in the About section. Click a card on the
          public site to reveal its description and tags.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border-2 border-sage-100 bg-sage-50/70 p-4"
        noValidate
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label htmlFor="fact-label" className="block text-sm font-medium text-sage-700">
              Card Label
            </label>
            <input
              id="fact-label"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. Education"
              required
              className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-5">
            <label htmlFor="fact-headline" className="block text-sm font-medium text-sage-700">
              Headline
            </label>
            <input
              id="fact-headline"
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="e.g. Kolej Vokasional Sungai Petani 1"
              required
              className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="fact-icon" className="block text-sm font-medium text-sage-700">
              Icon
            </label>
            <select
              id="fact-icon"
              value={icon}
              onChange={(e) => setIcon(e.target.value as AboutFact['icon'])}
              className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
            >
              {ICON_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="fact-detail" className="block text-sm font-medium text-sage-700">
            Description
          </label>
          <textarea
            id="fact-detail"
            rows={3}
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Shown when the card is expanded."
            className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <label htmlFor="fact-tags" className="block text-sm font-medium text-sage-700">
              Tags
            </label>
            <input
              id="fact-tags"
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Comma separated, e.g. Frontend, Backend"
              className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="fact-accent" className="block text-sm font-medium text-sage-700">
              Accent Color
            </label>
            <select
              id="fact-accent"
              value={accent}
              onChange={(e) => setAccent(e.target.value as AboutFact['accent'])}
              className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
            >
              {ACCENT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-2 sm:col-span-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-10.5 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-sage-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sage-700 disabled:opacity-60"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              {editingId ? 'Update Card' : 'Add Card'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                aria-label="Cancel editing about card"
                className="inline-flex h-10.5 w-10.5 cursor-pointer items-center justify-center rounded-xl border-2 border-sage-200 bg-white text-sage-600 hover:bg-sage-100"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </form>

      {status && (
        <p
          role={status.type === 'error' ? 'alert' : 'status'}
          className={`rounded-lg px-3.5 py-2.5 text-sm ${
            status.type === 'error'
              ? 'border border-red-200 bg-red-50 text-red-700'
              : 'border border-sage-300 bg-sage-100 text-sage-800'
          }`}
        >
          {status.text}
        </p>
      )}

      {aboutFacts.length === 0 ? (
        <p className="rounded-2xl border-2 border-sage-100 bg-white px-6 py-8 text-center text-sm text-sage-500">
          No about cards yet. The public About section hides this block when it is empty.
        </p>
      ) : (
        <ul className="divide-y divide-sage-100 rounded-2xl border-2 border-sage-100 bg-white">
          {aboutFacts.map((fact) => {
            const FactIcon = FACT_ICONS[fact.icon] ?? Sparkles;
            return (
              <li
                key={fact.id}
                className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-white shadow-sm ${ICON_PREVIEW_STYLES[fact.accent]}`}
                  >
                    <FactIcon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-[0.14em] text-sage-500 uppercase">
                      {fact.label}
                    </p>
                    <p className="text-sm font-semibold text-sage-900">{fact.headline}</p>
                    {fact.detail && (
                      <p className="mt-1 line-clamp-2 text-xs text-sage-500">{fact.detail}</p>
                    )}
                    {fact.tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {fact.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-sage-100 px-2 py-0.5 text-[11px] font-semibold text-sage-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-13 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => startEdit(fact)}
                    aria-label={`Edit ${fact.label}`}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border-2 border-sage-200 text-sage-600 hover:bg-sage-100 hover:text-sage-900"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(fact)}
                    aria-label={`Delete ${fact.label}`}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border-2 border-sage-200 text-sage-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
