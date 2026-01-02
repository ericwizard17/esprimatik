export default function LoginPage() {
    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Effects */}
            <div className="bg-noise"></div>
            <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] animate-blob pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] animate-blob animation-delay-2000 pointer-events-none"></div>

            <div className="w-full max-w-md relative z-10">
                <div className="text-center mb-10 animate-fade-in-up">
                    <span className="text-4xl filter drop-shadow-[0_0_15px_rgba(168,85,247,0.5)] mb-4 inline-block">🎤</span>
                    <h1 className="text-4xl font-bold mb-2 tracking-tight text-white">Hoş Geldin</h1>
                    <p className="text-zinc-400 font-light text-lg">Sahneye çıkmaya hazır mısın?</p>
                </div>

                <div className="glass-card rounded-3xl p-8 md:p-10 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-medium uppercase tracking-wider text-zinc-500 ml-1">Email</label>
                            <input
                                type="email"
                                className="w-full px-5 py-4 bg-black/20 border border-white/5 rounded-2xl focus:outline-none focus:border-purple-500/50 focus:bg-black/40 transition-all text-white placeholder-zinc-600"
                                placeholder="komik@insan.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between ml-1">
                                <label className="text-xs font-medium uppercase tracking-wider text-zinc-500">Şifre</label>
                                <a href="#" className="text-xs text-purple-400 hover:text-purple-300 transition-colors">Unuttun mu?</a>
                            </div>
                            <input
                                type="password"
                                className="w-full px-5 py-4 bg-black/20 border border-white/5 rounded-2xl focus:outline-none focus:border-purple-500/50 focus:bg-black/40 transition-all text-white placeholder-zinc-600"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 bg-white text-black rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.4)]"
                        >
                            Giriş Yap
                        </button>

                        <div className="relative py-2">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-white/5"></span>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-transparent px-2 text-zinc-600">veya</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button type="button" className="py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all flex items-center justify-center gap-2 group">
                                <span className="text-xl group-hover:scale-110 transition-transform">G</span>
                            </button>
                            <button type="button" className="py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all flex items-center justify-center gap-2 group">
                                <span className="text-xl group-hover:scale-110 transition-transform">𝕏</span>
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 text-center text-sm">
                        <span className="text-zinc-500">Hesabın yok mu? </span>
                        <a href="/signup" className="text-white hover:text-purple-300 font-medium transition-colors border-b border-transparent hover:border-purple-300 ml-1">
                            Şimdi Kayıt Ol
                        </a>
                    </div>
                </div>

                <div className="mt-8 text-center animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    <a href="/" className="text-zinc-500 hover:text-zinc-300 text-sm flex items-center justify-center gap-2 transition-colors group">
                        <span className="group-hover:-translate-x-1 transition-transform">←</span> Ana Sayfaya Dön
                    </a>
                </div>
            </div>
        </div>
    );
}
