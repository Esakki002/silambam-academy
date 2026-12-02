'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, Edit2, Trash2, Eye, EyeOff, Save, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FALLBACK_WEAPONS, WeaponItem } from '@/lib/data/fallback';

export default function AdminWeaponsPage() {
  const [weapons, setWeapons] = useState<WeaponItem[]>(FALLBACK_WEAPONS);
  const [editingWeapon, setEditingWeapon] = useState<WeaponItem | null>(null);
  const [saved, setSaved] = useState(false);

  const handleEdit = (w: WeaponItem) => {
    setEditingWeapon({ ...w });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingWeapon) return;

    setWeapons((prev) =>
      prev.map((w) => (w.id === editingWeapon.id ? editingWeapon : w))
    );
    setEditingWeapon(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this weapon?')) {
      setWeapons(weapons.filter((w) => w.id !== id));
    }
  };

  const handleAddNew = () => {
    const newId = String(Date.now());
    const newW: WeaponItem = {
      id: newId,
      slug: `custom-weapon-${newId.slice(-4)}`,
      name: 'New Traditional Weapon',
      tamilName: 'புதிய ஆயுதம்',
      description: 'Comprehensive weapon movements, form, and tactical sparring.',
      category: 'weapon',
      imageUrl: '/weapons/silambam-staff.webp',
      sortOrder: weapons.length + 1,
    };
    setWeapons([...weapons, newW]);
    setEditingWeapon(newW);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-steel/20 pb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy">
            Weapons &amp; Training Catalog
          </h1>
          <p className="text-xs text-steel mt-1">
            Manage the 7 traditional weapons and 3 specialised training disciplines.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Button type="button" onClick={handleAddNew} variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Add New Weapon
          </Button>
          {saved && (
            <div className="flex items-center space-x-1.5 text-green-700 bg-green-100 px-3 py-1 text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Catalog Updated</span>
            </div>
          )}
        </div>
      </div>

      {/* Editing Form Modal */}
      {editingWeapon && (
        <div className="bg-sand/40 border-2 border-navy p-6 sm:p-8 space-y-5 shadow-lg">
          <h3 className="font-serif text-lg font-bold text-navy border-b border-steel/20 pb-2">
            Edit Weapon: {editingWeapon.name}
          </h3>

          <form onSubmit={handleSaveEdit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Weapon Name *
              </label>
              <input
                type="text"
                value={editingWeapon.name}
                onChange={(e) => setEditingWeapon({ ...editingWeapon, name: e.target.value })}
                required
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Tamil Name
              </label>
              <input
                type="text"
                value={editingWeapon.tamilName || ''}
                onChange={(e) => setEditingWeapon({ ...editingWeapon, tamilName: e.target.value })}
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Slug (URL identifier)
              </label>
              <input
                type="text"
                value={editingWeapon.slug}
                onChange={(e) => setEditingWeapon({ ...editingWeapon, slug: e.target.value })}
                required
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Category
              </label>
              <select
                value={editingWeapon.category}
                onChange={(e) =>
                  setEditingWeapon({
                    ...editingWeapon,
                    category: e.target.value as 'weapon' | 'specialised',
                  })
                }
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              >
                <option value="weapon">Traditional Weapon</option>
                <option value="specialised">Specialised Training Discipline</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Image URL (from R2 or /weapons/)
              </label>
              <input
                type="text"
                value={editingWeapon.imageUrl}
                onChange={(e) => setEditingWeapon({ ...editingWeapon, imageUrl: e.target.value })}
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">
                Description *
              </label>
              <textarea
                rows={3}
                value={editingWeapon.description}
                onChange={(e) => setEditingWeapon({ ...editingWeapon, description: e.target.value })}
                required
                className="w-full bg-warm border border-steel/30 px-3.5 py-2 text-sm text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div className="sm:col-span-2 flex items-center justify-end space-x-3 pt-4 border-t border-steel/20">
              <Button type="button" onClick={() => setEditingWeapon(null)} variant="outline" size="sm">
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                <Save className="w-4 h-4 mr-1.5" />
                Apply Updates
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Weapons Table */}
      <div className="bg-warm border border-steel/20 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-navy text-warm text-[10px] font-semibold uppercase tracking-wider">
            <tr>
              <th className="p-4">Visual</th>
              <th className="p-4">Name &amp; Tamil</th>
              <th className="p-4">Category</th>
              <th className="p-4">Description</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-steel/15">
            {weapons.map((w) => (
              <tr key={w.id} className="hover:bg-sand/20 transition-colors">
                <td className="p-4">
                  <div className="relative w-12 h-12 bg-navy/10 overflow-hidden border border-steel/20">
                    <Image src={w.imageUrl} alt={w.name} fill className="object-cover" />
                  </div>
                </td>
                <td className="p-4">
                  <p className="font-serif font-bold text-navy">{w.name}</p>
                  <p className="text-[11px] font-tamil text-saffron mt-0.5">{w.tamilName}</p>
                </td>
                <td className="p-4">
                  <span className={`inline-block px-2 py-0.5 text-[10px] uppercase font-semibold tracking-wider ${
                    w.category === 'weapon' ? 'bg-navy/10 text-navy' : 'bg-saffron/20 text-navy'
                  }`}>
                    {w.category}
                  </span>
                </td>
                <td className="p-4 text-xs text-steel max-w-xs truncate">
                  {w.description}
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => handleEdit(w)}
                      className="p-1.5 text-steel hover:text-navy"
                      title="Edit weapon"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(w.id)}
                      className="p-1.5 text-red-500 hover:text-red-700"
                      title="Delete weapon"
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

