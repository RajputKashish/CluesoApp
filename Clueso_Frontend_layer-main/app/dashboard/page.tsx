'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Demo recordings data
const demoRecordings = [
    {
        id: 'session_1765290772636_g3aedjzaq',
        title: 'Vercel Deployment Demo',
        description: 'How to deploy a project on Vercel',
        thumbnail: null,
        duration: '00:42',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        status: 'completed'
    },
    {
        id: 'session_1765089986708_lyv7icnrb',
        title: 'Website Navigation Tutorial',
        description: 'Basic navigation and interaction demo',
        thumbnail: null,
        duration: '00:35',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
        status: 'completed'
    },
    {
        id: 'session_demo_3',
        title: 'Product Feature Walkthrough',
        description: 'Showcasing new product features',
        thumbnail: null,
        duration: '01:15',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
        status: 'processing'
    }
];

// Stats Component
function StatsCards() {
    const stats = [
        { label: 'Total Recordings', value: '12', change: '+3 this week', icon: '🎬' },
        { label: 'Videos Created', value: '8', change: '+2 this week', icon: '📹' },
        { label: 'Total Duration', value: '45m', change: '', icon: '⏱️' },
        { label: 'AI Minutes Used', value: '32', change: '68 remaining', icon: '🤖' }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
                <div key={index} className="glass-panel rounded-xl p-6 border border-white/5">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold text-white">{stat.value}</p>
                            {stat.change && (
                                <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                            )}
                        </div>
                        <span className="text-2xl">{stat.icon}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}

// Recording Card Component
function RecordingCard({ recording }: { recording: typeof demoRecordings[0] }) {
    const formatDate = (date: Date) => {
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (hours < 1) return 'Just now';
        if (hours < 24) return `${hours}h ago`;
        if (days < 7) return `${days}d ago`;
        return date.toLocaleDateString();
    };

    return (
        <Link href={`/recording/${recording.id}`}>
            <div className="group glass-panel rounded-xl overflow-hidden border border-white/5 hover:border-indigo-500/30 transition-all duration-300 cursor-pointer">
                {/* Thumbnail */}
                <div className="aspect-video bg-gradient-to-br from-indigo-900/30 to-purple-900/30 relative overflow-hidden">
                    {/* Placeholder pattern */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-16 h-16 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/70 text-white text-xs font-medium">
                        {recording.duration}
                    </div>

                    {/* Status Badge */}
                    {recording.status === 'processing' && (
                        <div className="absolute top-2 left-2 px-2 py-1 rounded bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs font-medium flex items-center gap-1">
                            <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Processing
                        </div>
                    )}

                    {/* Hover Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Info */}
                <div className="p-4">
                    <h3 className="font-semibold text-white mb-1 group-hover:text-indigo-400 transition-colors truncate">
                        {recording.title}
                    </h3>
                    <p className="text-sm text-gray-400 truncate mb-2">
                        {recording.description}
                    </p>
                    <p className="text-xs text-gray-500">
                        {formatDate(recording.createdAt)}
                    </p>
                </div>
            </div>
        </Link>
    );
}

// Empty State Component
function EmptyState() {
    return (
        <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                <svg className="w-10 h-10 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No recordings yet</h3>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
                Start by creating your first recording using the Chrome extension.
                Your recordings will appear here.
            </p>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Create Recording
            </button>
        </div>
    );
}

// Quick Actions Component
function QuickActions() {
    return (
        <div className="glass-panel rounded-xl p-6 border border-white/5 mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="flex items-center gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all group">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </div>
                    <div className="text-left">
                        <p className="font-medium text-white">New Recording</p>
                        <p className="text-sm text-gray-400">Start screen capture</p>
                    </div>
                </button>

                <button className="flex items-center gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all group">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                    </div>
                    <div className="text-left">
                        <p className="font-medium text-white">Upload Video</p>
                        <p className="text-sm text-gray-400">Import existing file</p>
                    </div>
                </button>

                <button className="flex items-center gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all group">
                    <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400 group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6z" />
                        </svg>
                    </div>
                    <div className="text-left">
                        <p className="font-medium text-white">Use Template</p>
                        <p className="text-sm text-gray-400">Start from template</p>
                    </div>
                </button>
            </div>
        </div>
    );
}

export default function DashboardPage() {
    const [recordings, setRecordings] = useState(demoRecordings);

    return (
        <div>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
                <p className="text-gray-400">Welcome back! Here&apos;s what&apos;s happening with your recordings.</p>
            </div>

            {/* Stats */}
            <StatsCards />

            {/* Quick Actions */}
            <QuickActions />

            {/* Recent Recordings */}
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Recent Recordings</h2>
                <Link href="/dashboard/recordings" className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors">
                    View all →
                </Link>
            </div>

            {recordings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recordings.map((recording) => (
                        <RecordingCard key={recording.id} recording={recording} />
                    ))}
                </div>
            ) : (
                <EmptyState />
            )}
        </div>
    );
}
