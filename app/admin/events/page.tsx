'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Edit2, Trash2, Calendar, MapPin, Save, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FALLBACK_EVENTS, EventItem } from '@/lib/data/fallback';

export default function AdminEventsPage() {
  const [events, setEvents] = useState<EventItem[]>(FALLBACK_EVENTS);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [saved, setSaved] = useState(false);

  const handleAddNew = () => {
    const newId = String(Date.now());
    const newEv: EventItem = {
      id: newId,
      slug: `event-${newId.slice(-4)}`,
      title: 'New Academy Demonstration',
      date: 'December 2026',
      venue: 'Chennai Training Ground',
      category: 'Demonstration',
      coverImage: '/events/beach-masterclass.webp',
      description: 'Traditional weapon demonstration and student showcase.',
      registrationUrl: '/admission',
      isUpcoming: true,
    };
    setEvents([newEv, ...events]);
    setEditingEvent(newEv);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent) return;

    setEvents((prev) =>
      prev.map((ev) => (ev.id === editingEvent.id ? editingEvent : ev))
    );
    setEditingEvent(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this event?')) {
      setEvents(events.filter((e) => e.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-steel/20 pb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy">Events &amp; Tournaments</h1>
          <p className="text-xs text-steel mt-1">
            Manage upcoming championships, demonstration workshops, and historical milestones.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Button type="button" onClick={handleAddNew} variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Add Event
          </Button>
          {saved && (
            <div className="flex items-center space-x-1.5 text-green-700 bg-green-100 px-3 py-1 text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Saved</span>
            </div>
          )}
        </div>
      </div>

      {/* Editing Form */}
      {editingEvent && (
        <form onSubmit={handleSaveEdit} className="bg-sand/40 border-2 border-navy p-6 sm:p-8 space-y-5 shadow-lg">
          <h3 className="font-serif text-lg font-bold text-navy border-b border-steel/20 pb-2">
            Edit Event: {editingEvent.title}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Event Title *
              </label>
              <input
                type="text"
                value={editingEvent.title}
                onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })}
                required
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Slug (URL identifier) *
              </label>
              <input
                type="text"
                value={editingEvent.slug}
                onChange={(e) => setEditingEvent({ ...editingEvent, slug: e.target.value })}
                required
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Date &amp; Time Text *
              </label>
              <input
                type="text"
                value={editingEvent.date}
                onChange={(e) => setEditingEvent({ ...editingEvent, date: e.target.value })}
                required
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Venue *
              </label>
              <input
                type="text"
                value={editingEvent.venue}
                onChange={(e) => setEditingEvent({ ...editingEvent, venue: e.target.value })}
                required
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Category
              </label>
              <select
                value={editingEvent.category}
                onChange={(e) => setEditingEvent({ ...editingEvent, category: e.target.value })}
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              >
                <option value="Championship">Championship</option>
                <option value="Demonstration">Demonstration</option>
                <option value="Trials">Talent Identification / Trials</option>
                <option value="Performance">Cultural Performance</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Status
              </label>
              <div className="flex items-center space-x-6 pt-2">
                <label className="flex items-center space-x-2 text-xs font-semibold text-navy cursor-pointer">
                  <input
                    type="radio"
                    name="isUpcoming"
                    checked={editingEvent.isUpcoming}
                    onChange={() => setEditingEvent({ ...editingEvent, isUpcoming: true })}
                    className="text-saffron focus:ring-saffron"
                  />
                  <span>Upcoming</span>
                </label>
                <label className="flex items-center space-x-2 text-xs font-semibold text-navy cursor-pointer">
                  <input
                    type="radio"
                    name="isUpcoming"
                    checked={!editingEvent.isUpcoming}
                    onChange={() => setEditingEvent({ ...editingEvent, isUpcoming: false })}
                    className="text-saffron focus:ring-saffron"
                  />
                  <span>Past Milestone</span>
                </label>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Description *
              </label>
              <textarea
                rows={3}
                value={editingEvent.description}
                onChange={(e) => setEditingEvent({ ...editingEvent, description: e.target.value })}
                required
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-steel/20">
            <Button type="button" onClick={() => setEditingEvent(null)} variant="outline" size="sm">
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              <Save className="w-4 h-4 mr-1.5" />
              Save Event
            </Button>
          </div>
        </form>
      )}

      {/* Events Table */}
      <div className="bg-warm border border-steel/20 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-navy text-warm text-[10px] font-semibold uppercase tracking-wider">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Date &amp; Venue</th>
              <th className="p-4">Category</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-steel/15">
            {events.map((e) => (
              <tr key={e.id} className="hover:bg-sand/20 transition-colors">
                <td className="p-4">
                  <p className="font-serif font-bold text-navy">{e.title}</p>
                  <p className="text-[11px] text-steel font-mono">/events/{e.slug}</p>
                </td>
                <td className="p-4 text-xs text-steel">
                  <div className="flex items-center space-x-1.5 text-navy font-medium">
                    <Calendar className="w-3.5 h-3.5 text-saffron shrink-0" />
                    <span>{e.date}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-steel shrink-0" />
                    <span className="truncate max-w-xs">{e.venue}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="inline-block px-2 py-0.5 bg-navy/10 text-navy text-[10px] uppercase font-semibold">
                    {e.category}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`inline-block px-2 py-0.5 text-[10px] uppercase font-bold ${
                    e.isUpcoming ? 'bg-green-100 text-green-800' : 'bg-steel/15 text-steel'
                  }`}>
                    {e.isUpcoming ? 'Upcoming' : 'Past'}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => setEditingEvent(e)}
                      className="p-1.5 text-steel hover:text-navy"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(e.id)}
                      className="p-1.5 text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

