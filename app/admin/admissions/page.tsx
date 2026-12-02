'use client';

import React, { useState } from 'react';
import { Download, Search, Filter, Phone, Mail, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface AdmissionEntry {
  id: string;
  referenceId: string;
  studentName: string;
  dob: string;
  gender: string;
  parentName: string;
  parentPhone: string;
  parentWhatsapp: string;
  parentEmail: string;
  programInterest: string;
  previousExperience?: string;
  status: 'New' | 'Contacted' | 'Enrolled' | 'Rejected';
  adminNotes: string;
  createdAt: string;
}

const SAMPLE_ADMISSIONS: AdmissionEntry[] = [
  {
    id: 'adm-1',
    referenceId: 'TJ-2026-8491',
    studentName: 'K. Vignesh',
    dob: '2012-05-14',
    gender: 'Male',
    parentName: 'M. Kumar',
    parentPhone: '9840112233',
    parentWhatsapp: '9840112233',
    parentEmail: 'kumar.m@gmail.com',
    programInterest: 'Beginners Foundation (All Ages - Footwork & Stances)',
    previousExperience: 'None - First time learning',
    status: 'New',
    adminNotes: 'Requested weekend morning batch at RTO beach.',
    createdAt: '2026-11-20',
  },
  {
    id: 'adm-2',
    referenceId: 'TJ-2026-7243',
    studentName: 'S. Ananya',
    dob: '2010-08-22',
    gender: 'Female',
    parentName: 'S. Sundaram',
    parentPhone: '9444332211',
    parentWhatsapp: '9444332211',
    parentEmail: 'sundaram.s@yahoo.com',
    programInterest: 'Traditional Weapons Mastery (Staff, Sword, Spear, Surul)',
    previousExperience: '2 years basic karate',
    status: 'Contacted',
    adminNotes: 'Orientation scheduled for coming Saturday 7 AM.',
    createdAt: '2026-11-18',
  },
  {
    id: 'adm-3',
    referenceId: 'TJ-2026-5910',
    studentName: 'R. Gautham',
    dob: '2008-01-30',
    gender: 'Male',
    parentName: 'T. Rajendran',
    parentPhone: '9789012345',
    parentWhatsapp: '9789012345',
    parentEmail: 'rajendran.t@outlook.com',
    programInterest: 'Combat & Tournament Fighting Squad',
    previousExperience: 'Silambam staff basics',
    status: 'Enrolled',
    adminNotes: 'Batch A - Uniform kit issued.',
    createdAt: '2026-11-10',
  },
];

export default function AdminAdmissionsPage() {
  const [activeTab, setActiveTab] = useState<'admissions' | 'enquiries'>('admissions');
  const [admissions, setAdmissions] = useState<AdmissionEntry[]>(SAMPLE_ADMISSIONS);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<AdmissionEntry | null>(null);

  const handleStatusChange = (id: string, newStatus: AdmissionEntry['status']) => {
    setAdmissions((prev) =>
      prev.map((adm) => (adm.id === id ? { ...adm, status: newStatus } : adm))
    );
  };

  const handleNotesChange = (id: string, notes: string) => {
    setAdmissions((prev) =>
      prev.map((adm) => (adm.id === id ? { ...adm, adminNotes: notes } : adm))
    );
  };

  const exportCsv = () => {
    const headers = [
      'Reference ID',
      'Student Name',
      'DOB',
      'Gender',
      'Parent Name',
      'Phone',
      'WhatsApp',
      'Email',
      'Program',
      'Experience',
      'Status',
      'Notes',
      'Date',
    ];

    const rows = admissions.map((a) => [
      a.referenceId,
      `"${a.studentName}"`,
      a.dob,
      a.gender,
      `"${a.parentName}"`,
      a.parentPhone,
      a.parentWhatsapp,
      a.parentEmail,
      `"${a.programInterest}"`,
      `"${a.previousExperience || ''}"`,
      a.status,
      `"${a.adminNotes.replace(/"/g, '""')}"`,
      a.createdAt,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `team-j-admissions-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredAdmissions = admissions.filter((a) => {
    const matchesStatus = filterStatus === 'All' || a.status === filterStatus;
    const matchesSearch =
      a.studentName.toLowerCase().includes(search.toLowerCase()) ||
      a.referenceId.toLowerCase().includes(search.toLowerCase()) ||
      a.parentPhone.includes(search);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-steel/20 pb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-navy">
            Admissions &amp; Inquiries
          </h1>
          <p className="text-xs text-steel mt-1">
            Review online student applications, update review status, log coaching notes, and export to CSV.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Button type="button" onClick={exportCsv} variant="primary" size="sm">
            <Download className="w-4 h-4 mr-1.5" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-steel/20">
        <button
          onClick={() => setActiveTab('admissions')}
          className={`pb-3 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeTab === 'admissions'
              ? 'border-b-2 border-saffron text-navy'
              : 'text-steel hover:text-navy'
          }`}
        >
          Admissions Applications ({admissions.length})
        </button>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-warm border border-steel/20 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-2 flex-1 max-w-sm">
          <Search className="w-4 h-4 text-steel" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student, reference ID, phone..."
            className="w-full bg-transparent text-xs sm:text-sm text-navy focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-steel shrink-0" />
          <span className="text-xs font-semibold text-navy uppercase">Status:</span>
          {(['All', 'New', 'Contacted', 'Enrolled', 'Rejected'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                filterStatus === st
                  ? 'bg-navy text-warm'
                  : 'bg-sand/30 text-steel hover:text-navy'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Admissions Table */}
      <div className="bg-warm border border-steel/20 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-navy text-warm text-[10px] font-semibold uppercase tracking-wider">
            <tr>
              <th className="p-4">Ref ID &amp; Date</th>
              <th className="p-4">Student Details</th>
              <th className="p-4">Parent &amp; Contacts</th>
              <th className="p-4">Program Interest</th>
              <th className="p-4">Status</th>
              <th className="p-4">Coaching Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-steel/15">
            {filteredAdmissions.map((adm) => (
              <tr key={adm.id} className="hover:bg-sand/20 transition-colors">
                <td className="p-4">
                  <p className="font-mono font-bold text-navy">{adm.referenceId}</p>
                  <p className="text-[10px] text-steel mt-0.5">{adm.createdAt}</p>
                </td>
                <td className="p-4">
                  <p className="font-serif font-bold text-navy">{adm.studentName}</p>
                  <p className="text-[11px] text-steel">
                    {adm.gender} • DOB: {adm.dob}
                  </p>
                </td>
                <td className="p-4 text-xs text-steel space-y-1">
                  <p className="font-medium text-navy">{adm.parentName}</p>
                  <div className="flex items-center space-x-3 text-[11px]">
                    <a
                      href={`https://wa.me/91${adm.parentWhatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-saffron font-bold hover:underline"
                    >
                      WhatsApp ({adm.parentWhatsapp})
                    </a>
                  </div>
                </td>
                <td className="p-4 text-xs text-navy max-w-xs">
                  <p className="font-medium leading-snug">{adm.programInterest}</p>
                  {adm.previousExperience && (
                    <p className="text-[11px] text-steel italic mt-1">Exp: {adm.previousExperience}</p>
                  )}
                </td>
                <td className="p-4">
                  <select
                    value={adm.status}
                    onChange={(e) =>
                      handleStatusChange(adm.id, e.target.value as AdmissionEntry['status'])
                    }
                    className={`px-2 py-1 text-[11px] font-bold uppercase tracking-wider border rounded-none ${
                      adm.status === 'New'
                        ? 'bg-blue-50 text-blue-800 border-blue-300'
                        : adm.status === 'Contacted'
                        ? 'bg-amber-50 text-amber-800 border-amber-300'
                        : adm.status === 'Enrolled'
                        ? 'bg-green-50 text-green-800 border-green-300'
                        : 'bg-red-50 text-red-800 border-red-300'
                    }`}
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Enrolled">Enrolled</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
                <td className="p-4 max-w-xs">
                  <input
                    type="text"
                    value={adm.adminNotes}
                    onChange={(e) => handleNotesChange(adm.id, e.target.value)}
                    placeholder="Add batch/schedule note..."
                    className="w-full bg-sand/20 border border-steel/30 px-2 py-1 text-xs text-navy focus:outline-none focus:ring-1 focus:ring-saffron"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

