'use client';

import { useState } from 'react';
import Link from 'next/link';

// Demo recordings data with more entries
const allRecordings = [
    {
        id: 'session_1765290772636_g3aedjzaq',
        title: 'Vercel Deployment Demo',
        description: 'How to deploy a project on Vercel',
        duration: '00:42',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
        status: 'completed',
        views: 24
    },
    {
        id: 'session_1765089986708_lyv7icnrb',
        title: 'Website Navigation Tutorial',
        description: 'Basic navigation and interaction demo',
        duration: '00:35',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
        status: 'completed',
        views: 156
    },
    {
        id: 'session_demo_3',
        title: 'Product Feature Walkthrough',
        description: 'Showcasing new product features',
        duration: '01:15',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
        status: 'processing',
        views: 0
    },
    {
        id: 'session_demo_4',
        title: 'Customer Onboarding Flow',
        description: 'Complete onboarding experience',
        duration: '02:30',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72),
        status: 'completed',
        views: 89
    },
    {
        id: 'session_demo_5',
        title: 'API Integration Guide',
        description: 'Step by step API setup',
        duration: '03:45',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96),
        status: 'completed',
        views: 203
    },
    {
        id: 'session_demo_6',
        title: 'Settings Configuration',
        description: 'How to configure app settings',
        duration: '01:20',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 120),
        status: 'completed',
        views: 67
    }
];

// Recording Row Component
function RecordingRow({ recording, isSelected, onSelect }: {
    recording: typeof allRecordings[0];
    isSelected: boolean;
    onSelect: () => void;
}) {
    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className={`flex items-center gap-4 p-4 rounded-xl transition-all ${isSelected
                ? 'bg-indigo-500/10 border border-indigo-500/30'
                : 'hover:bg-white/5 border border-transparent'
            }`}>
            {/* Checkbox */}
            <input
                type="checkbox"
                checked={isSelected}
                onChange={onSelect}
                className="w-4 h-4 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0"
            />

            {/* Thumbnail */}
            <Link href={`/recording/${recording.id}`} className="shrink-0">
                <div className="w-32 h-20 rounded-lg bg-gradient-to-br from-indigo-900/30 to-purple-900/30 relative overflow-hidden group">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-8 h-8 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-white text-xs">
                        {recording.duration}
                    </div>
                    {/* Hover Play */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </div>
                </div>
            </Link>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <Link href={`/recording/${recording.id}`}>
                    <h3 className="font-medium text-white hover:text-indigo-400 transition-colors truncate">
                        {recording.title}
                    </h3>
                </Link>
                <p className="text-sm text-gray-400 truncate">{recording.description}</p>
            </div>

            {/* Status */}
            <div className="shrink-0">
                {recording.status === 'completed' ? (
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                        Completed
                    </span>
                ) : (
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 flex items-center gap-1">
                        <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Processing
                    </span>
                )}
            </div>

            {/* Views */}
            <div className="shrink-0 w-20 text-right">
                <p className="text-sm text-gray-400">{recording.views} views</p>
            </div>

            {/* Date */}
            <div className="shrink-0 w-28 text-right">
                <p className="text-sm text-gray-400">{formatDate(recording.createdAt)}</p>
            </div>

            {/* Actions */}
            <div className="shrink-0">
                <button className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default function RecordingsPage() {
    const [recordings] = useState(allRecordings);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'processing'>('all');

    const toggleSelect = (id: string) => {
        setSelectedIds(prev =>
            prev.includes(id)
                ? prev.filter(i => i !== id)
                : [...prev, id]
        );
    };

    const toggleSelectAll = () => {
        if (selectedIds.length === recordings.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(recordings.map(r => r.id));
        }
    };

    const filteredRecordings = recordings.filter(r => {
        const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filterStatus === 'all' || r.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    return (
        <div>
            {/* Page Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Recordings</h1>
                    <p className="text-gray-400">Manage all your screen recordings</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Recording
                </button>
            </div>

            {/* Filters */}
            <div className="glass-panel rounded-xl p-4 mb-6 flex flex-wrap items-center gap-4 border border-white/5">
                {/* Search */}
                <div className="flex-1 min-w-[200px]">
                    <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search recordings..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        />
                    </div>
                </div>

                {/* Status Filter */}
                <div className="flex items-center gap-2">
                    {(['all', 'completed', 'processing'] as const).map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filterStatus === status
                                    ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Bulk Actions */}
                {selectedIds.length > 0 && (
                    <div className="flex items-center gap-2 ml-auto">
                        <span className="text-sm text-gray-400">{selectedIds.length} selected</span>
                        <button className="px-3 py-1.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all">
                            Delete
                        </button>
                    </div>
                )}
            </div>

            {/* Recordings List */}
            <div className="glass-panel rounded-xl border border-white/5">
                {/* Header */}
                <div className="flex items-center gap-4 p-4 border-b border-white/5 text-sm text-gray-400">
                    <input
                        type="checkbox"
                        checked={selectedIds.length === recordings.length && recordings.length > 0}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0"
                    />
                    <div className="w-32 shrink-0">Preview</div>
                    <div className="flex-1">Title</div>
                    <div className="shrink-0 w-24">Status</div>
                    <div className="shrink-0 w-20 text-right">Views</div>
                    <div className="shrink-0 w-28 text-right">Date</div>
                    <div className="shrink-0 w-10" />
                </div>

                {/* Rows */}
                <div className="divide-y divide-white/5">
                    {filteredRecordings.map((recording) => (
                        <RecordingRow
                            key={recording.id}
                            recording={recording}
                            isSelected={selectedIds.includes(recording.id)}
                            onSelect={() => toggleSelect(recording.id)}
                        />
                    ))}
                </div>

                {/* Empty State */}
                {filteredRecordings.length === 0 && (
                    <div className="text-center py-16">
                        <svg className="w-16 h-16 mx-auto text-gray-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <p className="text-gray-400">No recordings found matching your search</p>
                    </div>
                )}
            </div>
        </div>
    );
}
