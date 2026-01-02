import Leaderboard from "@/components/Leaderboard";

export default function Home() {
    return (
        <div className="min-h-screen bg-zinc-950">
            {/* Navigation */}
            <nav className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <span className="text-3xl">🎤</span>
                            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                EspriMatik
                            </span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <a href="/explore" className="text-zinc-400 hover:text-white transition-colors">
                                Keşfet
                            </a>
                            <a href="/submit" className="text-zinc-400 hover:text-white transition-colors">
                                Espri Paylaş
                            </a>
                            <a href="/login" className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-all">
                                Giriş Yap
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-4xl mx-auto p-6 py-12">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        🔥 Haftanın En İyileri
                    </h1>
                    <p className="text-zinc-400">En çok oy alan espriler</p>
                </div>
                <Leaderboard />
            </main>
        </div>
    );
}
