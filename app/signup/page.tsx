export default function SignupPage() {
    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Effects */}
            <div className="bg-noise"></div>
            <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-pink-600/10 rounded-full blur-[120px] animate-blob pointer-events-none"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] animate-blob animation-delay-2000 pointer-events-none"></div>

            <div className="w-full max-w-md relative z-10">
                <div className="text-center mb-10 animate-fade-in-up">
                    <span className="text-4xl filter drop-shadow-[0_0_15px_rgba(236,72,153,0.5)] mb-4 inline-block">✨</span>
                    <h1 className="text-4xl font-bold mb-2 tracking-tight text-white">Komedyen Ol</h1>
                    <p className="text-zinc-400 font-light text-lg">Sesini duyurma zamanı geldi.</p>
                </div>

                <div className="glass-card rounded-3xl p-8 md:p-10 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    <form className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-medium uppercase tracking-wider text-zinc-500 ml-1">Kullanıcı Adı</label>
                            <input
                                type="text"
                                className="w-full px-5 py-4 bg-black/20 border border-white/5 rounded-2xl focus:outline-none focus:border-pink-500/50 focus:bg-black/40 transition-all text-white placeholder-zinc-600"
                                placeholder="@sahneismi"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium uppercase tracking-wider text-zinc-500 ml-1">Email</label>
                            <input
                                type="email"
                                className="w-full px-5 py-4 bg-black/20 border border-white/5 rounded-2xl focus:outline-none focus:border-pink-500/50 focus:bg-black/40 transition-all text-white placeholder-zinc-600"
                                placeholder="komik@insan.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium uppercase tracking-wider text-zinc-500 ml-1">Şifre</label>
                            <input
                                type="password"
                                className="w-full px-5 py-4 bg-black/20 border border-white/5 rounded-2xl focus:outline-none focus:border-pink-500/50 focus:bg-black/40 transition-all text-white placeholder-zinc-600"
                                placeholder="En az 8 karakter"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl font-bold text-lg text-white hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_-5px_rgba(236,72,153,0.4)] hover:shadow-[0_0_30px_-5px_rgba(236,72,153,0.6)] mt-2"
                        >
                            Hesap Oluştur
                        </button>

                        <p className="text-xs text-center text-zinc-500 mt-4 leading-relaxed">
                            Kayıt olarak <a href="#" className="underline hover:text-white">Kullanım Koşulları</a> ve <a href="#" className="underline hover:text-white">Gizlilik Politikası</a>'nı kabul etmiş olursun.
                        </p>
                    </form>
                </div>

                <div className="mt-8 text-center animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    <div className="text-sm">
                        <span className="text-zinc-500">Zaten hesabın var mı? </span>
                        <a href="/login" className="text-white hover:text-pink-300 font-medium transition-colors border-b border-transparent hover:border-pink-300 ml-1">
                            Giriş Yap
                        </a>
                    </div>
                    <div className="mt-6">
                        <a href="/" className="text-zinc-500 hover:text-zinc-300 text-sm flex items-center justify-center gap-2 transition-colors group">
                            <span className="group-hover:-translate-x-1 transition-transform">←</span> Ana Sayfaya Dön
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
