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
            <div className="text-center py-12 bg-zinc-900/50 rounded-2xl border border-zinc-800">
                <p className="text-2xl mb-2">😴</p>
                <p className="text-zinc-400">Henüz espri yok</p>
                <p className="text-sm text-zinc-500 mt-2">İlk espriyi sen paylaş!</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {jokes.map((joke, index) => (
                <div
                    key={joke.id}
                    className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300"
                >
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold">
                                #{index + 1}
                            </div>
                        </div>

                        <div className="flex-1">
                            <p className="text-lg mb-3">{joke.content}</p>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4 text-sm text-zinc-400">
                                    <span>@{joke.author.username}</span>
                                    {joke.aiScore && (
                                        <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                                            AI: {joke.aiScore}/100
                                        </span>
                                    )}
                                </div>

                                <div className="flex items-center gap-3">
                                    <button className="flex items-center gap-1 hover:text-green-400 transition-colors">
                                        <span>⬆</span>
                                        <span>{joke.upvotesCount}</span>
                                    </button>
                                    <button className="flex items-center gap-1 hover:text-red-400 transition-colors">
                                        <span>⬇</span>
                                        <span>{joke.downvotesCount}</span>
                                    </button>
                                    <span className="text-purple-400 font-bold ml-2">
                                        {joke.netScore} puan
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
