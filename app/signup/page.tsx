export default function SignupPage() {
    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold mb-2">Komedyen Ol</h1>
                    <p className="text-zinc-400">Kimliğini oluştur, sesini duyur</p>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">Kullanıcı Adı</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                                placeholder="@kullaniciadi"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Email</label>
                            <input
                                type="email"
                                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                                placeholder="ornek@email.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Şifre</label>
                            <input
                                type="password"
                                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
                                placeholder="En az 8 karakter"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
                        >
                            Hesap Oluştur
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm text-zinc-400">
                        Zaten hesabın var mı?{" "}
                        <a href="/login" className="text-purple-400 hover:text-purple-300">
                            Giriş Yap
                        </a>
                    </div>
                </div>

                <div className="mt-6 text-center">
                    <a href="/" className="text-zinc-500 hover:text-zinc-400 text-sm">
                        ← Ana Sayfaya Dön
                    </a>
                </div>
            </div>
        </div>
    );
}
