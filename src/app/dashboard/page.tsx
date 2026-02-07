"use client";

import { useState } from "react";

export default function Dashboard() {
    const [gmailConnected, setGmailConnected] = useState(false);
    const [githubConnected, setGithubConnected] = useState(false);
    const [repoName, setRepoName] = useState("demo-email-bot");
    const [issues, setIssues] = useState([
        { id: 1, title: "URGENT: Database Latency Spikes", status: "open", priority: "P0", createdAt: "2 min ago" },
        { id: 2, title: "[Bot] Production server is down!", status: "open", priority: "P0", createdAt: "5 min ago" },
        { id: 3, title: "Test Issue from Email Bot", status: "closed", priority: "P2", createdAt: "1 hour ago" },
    ]);

    const connectGmail = () => {
        // TODO: Implement Gmail OAuth
        setGmailConnected(true);
    };

    const connectGitHub = () => {
        // TODO: Implement GitHub OAuth
        setGithubConnected(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Header */}
            <header className="bg-black/20 border-b border-gray-800">
                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="text-xl font-bold text-white">📧 Email Command Center</div>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-400">user@example.com</span>
                        <button className="text-gray-400 hover:text-white">Logout</button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-6 py-8">
                {/* Connection Cards */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {/* Gmail Connection */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-white">📧 Gmail</h2>
                            {gmailConnected && (
                                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                                    Connected
                                </span>
                            )}
                        </div>
                        {gmailConnected ? (
                            <div>
                                <p className="text-gray-400 mb-2">Connected as: somuchandaluri@gmail.com</p>
                                <p className="text-gray-500 text-sm">Scanning every 2 minutes</p>
                            </div>
                        ) : (
                            <button
                                onClick={connectGmail}
                                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
                            >
                                Connect Gmail
                            </button>
                        )}
                    </div>

                    {/* GitHub Connection */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-white">📝 GitHub</h2>
                            {githubConnected && (
                                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                                    Connected
                                </span>
                            )}
                        </div>
                        {githubConnected ? (
                            <div>
                                <p className="text-gray-400 mb-2">Repository: satwik028/{repoName}</p>
                                <input
                                    type="text"
                                    value={repoName}
                                    onChange={(e) => setRepoName(e.target.value)}
                                    className="w-full px-3 py-2 bg-white/5 border border-gray-700 rounded-lg text-white text-sm"
                                    placeholder="Repository name"
                                />
                            </div>
                        ) : (
                            <button
                                onClick={connectGitHub}
                                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition"
                            >
                                Connect GitHub
                            </button>
                        )}
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold text-white">12</div>
                        <div className="text-gray-400 text-sm">Emails Scanned</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold text-purple-400">3</div>
                        <div className="text-gray-400 text-sm">Issues Created</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold text-green-400">9</div>
                        <div className="text-gray-400 text-sm">Spam Filtered</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold text-yellow-400">2</div>
                        <div className="text-gray-400 text-sm">P0 Issues</div>
                    </div>
                </div>

                {/* Recent Issues */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4">Recent Issues Created</h2>
                    <div className="space-y-3">
                        {issues.map((issue) => (
                            <div
                                key={issue.id}
                                className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition"
                            >
                                <div>
                                    <h3 className="text-white font-medium">{issue.title}</h3>
                                    <p className="text-gray-500 text-sm">{issue.createdAt}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span
                                        className={`px-2 py-1 rounded text-xs font-bold ${issue.priority === "P0"
                                                ? "bg-red-500/20 text-red-400"
                                                : issue.priority === "P1"
                                                    ? "bg-yellow-500/20 text-yellow-400"
                                                    : "bg-gray-500/20 text-gray-400"
                                            }`}
                                    >
                                        {issue.priority}
                                    </span>
                                    <span
                                        className={`px-2 py-1 rounded text-xs ${issue.status === "open"
                                                ? "bg-green-500/20 text-green-400"
                                                : "bg-gray-500/20 text-gray-400"
                                            }`}
                                    >
                                        {issue.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bot Status */}
                <div className="mt-8 text-center">
                    <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        Bot is running
                    </div>
                    <p className="text-gray-500 mt-2 text-sm">Last scan: 30 seconds ago</p>
                </div>
            </main>
        </div>
    );
}
