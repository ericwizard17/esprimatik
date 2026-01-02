"use client";

import { useEffect, useState } from "react";

interface Joke {
    id: string;
    content: string;
    author: {
        username: string;
        displayName: string;
    };
    upvotesCount: number;
    downvotesCount: number;
    netScore: number;
    aiScore: number | null;
}

export default function Leaderboard() {
    const [jokes, setJokes] = useState<Joke[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:4000/api/rankings/weekly")
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setJokes(data.data.rankings.map((r: any) => r.joke));
                }
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to fetch jokes:", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
                <p className="mt-4 text-zinc-400">Espriler yükleniyor...</p>
            </div>
        );
    }

    if (jokes.length === 0) {
        return (
            <div className="text-center py-12 glass-card rounded-3xl border border-white/5">
                <p className="text-4xl mb-4 grayscale opacity-50">😴</p>
                <p className="text-zinc-400 font-medium">Henüz espri yok</p>
                <p className="text-sm text-zinc-600 mt-2">İlk espriyi sen paylaş, sahne senin.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {jokes.map((joke, index) => (
                <div
                    key={joke.id}
                    className="glass-card rounded-2xl p-6 group transition-all duration-300 hover:border-purple-500/30"
                >
                    <div className="flex items-start gap-5">
                        <div className="flex-shrink-0 pt-1">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold shadow-lg
                ${index === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-600 text-black' :
                                    index === 1 ? 'bg-gradient-to-br from-zinc-300 to-zinc-500 text-black' :
                                        index === 2 ? 'bg-gradient-to-br from-amber-700 to-yellow-900 text-white' :
                                            'bg-white/5 text-zinc-500 border border-white/5'}`}>
                                #{index + 1}
                            </div>
                        </div>

                        <div className="flex-1">
                            <p className="text-lg text-white/90 leading-relaxed mb-4 font-light">{joke.content}</p>

                            <div className="flex items-center justify-between border-t border-white/5 pt-4">
                                <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 opacity-70"></div>
                                        @{joke.author.username}
                                    </div>
                                    {joke.aiScore && (
                                        <span className="flex items-center gap-1 text-purple-400/80">
                                            <span>🤖</span> {joke.aiScore}
                                        </span>
                                    )}
                                </div>

                                <div className="flex items-center gap-1 bg-black/20 rounded-lg p-1">
                                    <button className="px-3 py-1 rounded-md hover:bg-green-500/20 hover:text-green-400 text-zinc-500 transition-all flex flex-col items-center leading-none gap-1">
                                        <span className="text-xs">▲</span>
                                        <span className="text-[10px]">{joke.upvotesCount}</span>
                                    </button>
                                    <div className="w-px h-6 bg-white/5 mx-1"></div>
                                    <button className="px-3 py-1 rounded-md hover:bg-red-500/20 hover:text-red-400 text-zinc-500 transition-all flex flex-col items-center leading-none gap-1">
                                        <span className="text-xs">▼</span>
                                        <span className="text-[10px]">{joke.downvotesCount}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
