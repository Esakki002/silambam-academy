'use client';

import React, { useState } from 'react';
import { Save, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FALLBACK_SETTINGS, FALLBACK_FAQS } from '@/lib/data/fallback';

export default function AdminContentPage() {
  const [description, setDescription] = useState(FALLBACK_SETTINGS.description);
  const [vision, setVision] = useState(FALLBACK_SETTINGS.vision);
  const [pullQuote, setPullQuote] = useState(FALLBACK_SETTINGS.pullQuote);
  const [goals, setGoals] = useState(FALLBACK_SETTINGS.futureGoals);
  const [coachBio, setCoachBio] = useState(FALLBACK_SETTINGS.coach.bio);
  const [coachPhilosophy, setCoachPhilosophy] = useState(FALLBACK_SETTINGS.coach.philosophy);
  const [credentials, setCredentials] = useState(FALLBACK_SETTINGS.coach.credentials);
  const [faqs, setFaqs] = useState(FALLBACK_FAQS);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const addGoal = () => setGoals([...goals, 'New academy strategic objective']);
  const removeGoal = (idx: number) => setGoals(goals.filter((_, i) => i !== idx));

  const addCredential = () => setCredentials([...credentials, 'New credential or world-record demonstration honour']);
  const removeCredential = (idx: number) => setCredentials(credentials.filter((_, i) => i !== idx));

  const addFaq = () => setFaqs([...faqs, { question: 'New Question', answer: 'Details shared upon direct enquiry.' }]);
  const removeFaq = (idx: number) => setFaqs(faqs.filter((_, i) => i !== idx));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-steel/20 pb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy">Page Content &amp; Copy</h1>
          <p className="text-xs text-steel mt-1">
            Edit verbatim texts, mission pull-quotes, coach credentials, and student FAQs across the website.
          </p>
        </div>

        {saved && (
          <div className="flex items-center space-x-2 text-green-700 bg-green-100 px-3 py-1.5 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Content saved</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* Academy Mission & Vision */}
        <div className="bg-warm border border-steel/20 p-6 sm:p-8 space-y-5 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-navy border-b border-steel/15 pb-2">
            Academy Description &amp; Vision
          </h3>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Full Academy Description
            </label>
            <textarea
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Academy Vision Statement
            </label>
            <textarea
              rows={2}
              value={vision}
              onChange={(e) => setVision(e.target.value)}
              className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Mission Pull-Quote
            </label>
            <input
              type="text"
              value={pullQuote}
              onChange={(e) => setPullQuote(e.target.value)}
              className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
            />
          </div>
        </div>

        {/* Future Goals */}
        <div className="bg-warm border border-steel/20 p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-steel/15 pb-2">
            <h3 className="font-serif text-lg font-bold text-navy">
              Future Strategic Goals
            </h3>
            <button
              type="button"
              onClick={addGoal}
              className="text-xs font-bold text-saffron hover:underline flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Goal</span>
            </button>
          </div>

          <div className="space-y-3">
            {goals.map((goal, idx) => (
              <div key={idx} className="flex items-center space-x-3">
                <span className="text-xs font-mono font-bold text-steel w-6 text-right">
                  {idx + 1}.
                </span>
                <input
                  type="text"
                  value={goal}
                  onChange={(e) => {
                    const updated = [...goals];
                    updated[idx] = e.target.value;
                    setGoals(updated);
                  }}
                  className="flex-1 bg-sand/20 border border-steel/30 px-3 py-2 text-xs sm:text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
                />
                <button
                  type="button"
                  onClick={() => removeGoal(idx)}
                  className="p-2 text-red-500 hover:text-red-700"
                  aria-label="Remove goal"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Chief Coach Profile & Credentials */}
        <div className="bg-warm border border-steel/20 p-6 sm:p-8 space-y-5 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-navy border-b border-steel/15 pb-2">
            Chief Coach: Dr.G. Jagadeesh
          </h3>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Biography &amp; Background
            </label>
            <textarea
              rows={6}
              value={coachBio}
              onChange={(e) => setCoachBio(e.target.value)}
              className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
              Guiding Philosophy (Pull-quote)
            </label>
            <input
              type="text"
              value={coachPhilosophy}
              onChange={(e) => setCoachPhilosophy(e.target.value)}
              className="w-full bg-sand/20 border border-steel/30 px-3.5 py-2.5 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-saffron"
            />
          </div>

          <div className="pt-2">
            <div className="flex items-center justify-between mb-3">
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                Credentials &amp; Honours
              </label>
              <button
                type="button"
                onClick={addCredential}
                className="text-xs font-bold text-saffron hover:underline flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Credential</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {credentials.map((cred, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <span className="w-2 h-2 rounded-full bg-saffron shrink-0" />
                  <input
                    type="text"
                    value={cred}
                    onChange={(e) => {
                      const updated = [...credentials];
                      updated[idx] = e.target.value;
                      setCredentials(updated);
                    }}
                    className="flex-1 bg-sand/20 border border-steel/30 px-3 py-2 text-xs sm:text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
                  />
                  <button
                    type="button"
                    onClick={() => removeCredential(idx)}
                    className="p-1.5 text-red-500 hover:text-red-700"
                    aria-label="Remove credential"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-warm border border-steel/20 p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-steel/15 pb-2">
            <h3 className="font-serif text-lg font-bold text-navy">
              Frequently Asked Questions (FAQ)
            </h3>
            <button
              type="button"
              onClick={addFaq}
              className="text-xs font-bold text-saffron hover:underline flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add FAQ</span>
            </button>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-4 bg-sand/20 border border-steel/20 space-y-2">
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => {
                      const updated = [...faqs];
                      updated[idx] = { ...updated[idx], question: e.target.value };
                      setFaqs(updated);
                    }}
                    placeholder="Question"
                    className="flex-1 bg-warm border border-steel/30 px-3 py-1.5 text-sm font-semibold text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
                  />
                  <button
                    type="button"
                    onClick={() => removeFaq(idx)}
                    className="p-1.5 text-red-500 hover:text-red-700 ml-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) => {
                    const updated = [...faqs];
                    updated[idx] = { ...updated[idx], answer: e.target.value };
                    setFaqs(updated);
                  }}
                  placeholder="Answer"
                  className="w-full bg-warm border border-steel/30 px-3 py-1.5 text-xs text-steel focus:outline-none focus:ring-1 focus:ring-saffron"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="md">
            <Save className="w-4 h-4 mr-2" />
            Save Content Changes
          </Button>
        </div>
      </form>
    </div>
  );
}

