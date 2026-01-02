import Leaderboard from "@/components/Leaderboard";

export default function Home() {
    return (
        <div className="min-h-screen bg-zinc-950 relative selection:bg-purple-500/30">
            {/* Noise Texture */}
            <div className="bg-noise"></div>

            {/* Ambient Background Glows */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen opacity-30 animate-blob"></div>
                <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[120px] mix-blend-screen opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] mix-blend-screen opacity-30 animate-blob animation-delay-4000"></div>
            </div>

            {/* Navigation */}
            <nav className="fixed w-full top-0 z-40 border-b border-white/5 bg-zinc-950/50 backdrop-blur-xl supports-[backdrop-filter]:bg-zinc-950/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center gap-3">
                            <span className="text-3xl filter drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">🎤</span>
                            <span className="text-2xl font-bold tracking-tight text-white/90">
                                Espri<span className="text-gradient-accent">Matik</span>
                            </span>
                        </div>
                        <div className="hidden md:flex items-center gap-8">
                            <a href="/explore" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-300">
                                Keşfet
                            </a>
                            <a href="/rankings" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-300">
                                Sıralamalar
                            </a>
                        </div>
                        <div className="flex items-center gap-4">
                            <a href="/login" className="hidden md:block text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                                Giriş
                            </a>
                            <a href="/submit" className="glass px-5 py-2.5 rounded-full text-sm font-medium text-white hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-purple-500/50 shadow-[0_0_20px_-5px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_-5px_rgba(168,85,247,0.5)]">
                                Espri Paylaş
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative pt-32 pb-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col items-center text-center mb-24 animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium mb-8 uppercase tracking-wider backdrop-blur-md">
                            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
                            Beta Yayında
                        </div>

                        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 drop-shadow-2xl">
                            Mizahın <br className="hidden md:block" />
                            <span className="text-gradient-accent">Geleceği</span>
                        </h1>

                        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed mb-10 font-light">
                            Yapay zeka analizli modern komedi platformu. <br />
                            <span className="text-zinc-300 font-normal">Takipçi değil, şaka kalitesi kazanır.</span>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <a href="/explore" className="group relative px-8 py-4 bg-white text-black rounded-full font-semibold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                                <span className="relative z-10">Keşfetmeye Başla</span>
                            </a>
                            <a href="/signup" className="px-8 py-4 glass rounded-full font-semibold text-lg text-white hover:bg-white/10 transition-all border border-white/10 hover:border-white/20">
                                Komedyen Ol
                            </a>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32 max-w-5xl mx-auto">
                        {[
                            { label: "Günlük Espri", value: "2.5K+", icon: "📝" },
                            { label: "Aktif Komedyen", value: "850+", icon: "🎭" },
                            { label: "AI Analizi", value: "100%", icon: "🤖" },
                        ].map((stat, i) => (
                            <div key={i} className="glass-card p-8 rounded-3xl text-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                                <div className="text-4xl font-bold text-white mb-2 tracking-tight">{stat.value}</div>
                                <div className="text-sm text-zinc-500 font-medium uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Leaderboard Section */}
                    <div className="max-w-4xl mx-auto relative">
                        <div className="absolute -left-20 top-0 w-1 bg-gradient-to-b from-purple-500/0 via-purple-500/50 to-purple-500/0 h-full hidden xl:block"></div>

                        <div className="flex items-end justify-between mb-12">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-2">Haftanın En İyileri</h2>
                                <p className="text-zinc-400">Topluluğun oylarıyla zirveye çıkanlar</p>
                            </div>
                            <a href="/rankings" className="text-purple-400 hover:text-purple-300 font-medium text-sm flex items-center gap-1 transition-colors">
                                Tümünü Gör <span>→</span>
                            </a>
                        </div>

                        <Leaderboard />
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 py-12 relative z-10 bg-zinc-950">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-zinc-600 text-sm">
                        © 2024 EspriMatik. <span className="opacity-50">Mizah ciddiyet ister.</span>
                    </p>
                </div>
            </footer>
        </div>
    );
}
