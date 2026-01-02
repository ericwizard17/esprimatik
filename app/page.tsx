import Link from 'next/link';

export default function HomePage() {
    return (
        <div className="min-h-screen bg-black relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -inset-[10px] opacity-50">
                    <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                    <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
                </div>
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-purple-900/80 to-violet-900/90"></div>
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 glass">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <span className="text-3xl">😂</span>
                            <span className="text-2xl font-bold gradient-text">EspriMatik</span>
                        </div>
                        <div className="hidden md:flex items-center space-x-8">
                            <Link href="/explore" className="text-gray-300 hover:text-white transition-colors">
                                Keşfet
                            </Link>
                            <Link href="/rankings" className="text-gray-300 hover:text-white transition-colors">
                                Sıralamalar
                            </Link>
                            <Link href="/categories" className="text-gray-300 hover:text-white transition-colors">
                                Kategoriler
                            </Link>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link
                                href="/login"
                                className="text-gray-300 hover:text-white transition-colors"
                            >
                                Giriş Yap
                            </Link>
                            <Link
                                href="/signup"
                                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-2 rounded-full font-semibold transition-all transform hover:scale-105"
                            >
                                Kayıt Ol
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4">
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <div className="animate-fade-in">
                        <div className="inline-block mb-6">
                            <span className="text-7xl animate-bounce-subtle inline-block">😂</span>
                        </div>
                        <h1 className="text-7xl md:text-8xl lg:text-9xl font-extrabold mb-8 leading-tight tracking-tight">
                            <span className="block gradient-text mb-2">Mizahın</span>
                            <span className="block text-white drop-shadow-2xl">Demokratik</span>
                            <span className="block text-white drop-shadow-2xl">Platformu</span>
                        </h1>
                        <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 max-w-4xl mx-auto font-light leading-relaxed">
                            Orijinal esprilerini paylaş, topluluk oyla,<br className="hidden md:block" />
                            en iyi komedyenler keşfedilsin ve ödüllendirilsin.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            <Link
                                href="/submit"
                                className="group relative bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 hover:from-yellow-500 hover:via-orange-500 hover:to-orange-600 text-black px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-2xl hover:shadow-yellow-500/50"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    🎤 Espri Paylaş
                                </span>
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-yellow-300 to-orange-400 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300"></div>
                            </Link>
                            <Link
                                href="/explore"
                                className="group glass hover:bg-white/10 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 border-2 border-white/20 hover:border-white/40"
                            >
                                <span className="flex items-center gap-2">
                                    🔥 Esprileri Keşfet
                                </span>
                            </Link>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 animate-slide-up">
                        <div className="glass p-10 rounded-3xl hover:scale-105 transition-all duration-300 hover:bg-white/10 group cursor-pointer">
                            <div className="text-6xl font-bold gradient-text mb-3 group-hover:scale-110 transition-transform">10K+</div>
                            <div className="text-gray-300 text-lg font-medium">Espri</div>
                        </div>
                        <div className="glass p-10 rounded-3xl hover:scale-105 transition-all duration-300 hover:bg-white/10 group cursor-pointer">
                            <div className="text-6xl font-bold gradient-text mb-3 group-hover:scale-110 transition-transform">5K+</div>
                            <div className="text-gray-300 text-lg font-medium">Komedyen</div>
                        </div>
                        <div className="glass p-10 rounded-3xl hover:scale-105 transition-all duration-300 hover:bg-white/10 group cursor-pointer">
                            <div className="text-6xl font-bold gradient-text mb-3 group-hover:scale-110 transition-transform">100K+</div>
                            <div className="text-gray-300 text-lg font-medium">Oy</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
                        Neden <span className="gradient-text">EspriMatik</span>?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="glass p-8 rounded-2xl hover:scale-105 transition-transform">
                            <div className="text-5xl mb-4">🎯</div>
                            <h3 className="text-2xl font-bold mb-4 text-white">Meritokrasi</h3>
                            <p className="text-gray-400">
                                Takipçi sayısı değil, içerik kalitesi önemli. En komik espri kazanır.
                            </p>
                        </div>
                        <div className="glass p-8 rounded-2xl hover:scale-105 transition-transform">
                            <div className="text-5xl mb-4">⚡</div>
                            <h3 className="text-2xl font-bold mb-4 text-white">Hızlı Geri Bildirim</h3>
                            <p className="text-gray-400">
                                Topluluk anında oy verir. Hangi esprilerin tuttuğunu hemen gör.
                            </p>
                        </div>
                        <div className="glass p-8 rounded-2xl hover:scale-105 transition-transform">
                            <div className="text-5xl mb-4">🏆</div>
                            <h3 className="text-2xl font-bold mb-4 text-white">Haftalık Ödüller</h3>
                            <p className="text-gray-400">
                                En iyi espriler ve komedyenler haftalık sıralamalarda öne çıkar.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 px-4 bg-black/30">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
                        Nasıl <span className="gradient-text">Çalışır</span>?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                1
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-white">Kayıt Ol</h3>
                            <p className="text-gray-400">Ücretsiz hesap oluştur</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                2
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-white">Espri Paylaş</h3>
                            <p className="text-gray-400">Orijinal esprini yaz</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                3
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-white">Oy Al</h3>
                            <p className="text-gray-400">Topluluk değerlendirsin</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                4
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-white">Keşfedil</h3>
                            <p className="text-gray-400">Sıralamalarda yüksel</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center glass p-12 rounded-3xl">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                        Komedi Yolculuğuna <span className="gradient-text">Başla</span>
                    </h2>
                    <p className="text-xl text-gray-300 mb-8">
                        Bugün katıl, yarın viral ol. Mizah için takipçi sayısı gerekmez.
                    </p>
                    <Link
                        href="/signup"
                        className="inline-block bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black px-12 py-4 rounded-full font-bold text-xl transition-all transform hover:scale-105 shadow-2xl"
                    >
                        Ücretsiz Başla 🚀
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-4 border-t border-gray-800">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <span className="text-2xl">😂</span>
                                <span className="text-xl font-bold gradient-text">EspriMatik</span>
                            </div>
                            <p className="text-gray-400">Mizahın demokratik platformu</p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-white">Platform</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="/explore" className="hover:text-white transition-colors">Keşfet</Link></li>
                                <li><Link href="/rankings" className="hover:text-white transition-colors">Sıralamalar</Link></li>
                                <li><Link href="/categories" className="hover:text-white transition-colors">Kategoriler</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-white">Topluluk</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="/guidelines" className="hover:text-white transition-colors">Kurallar</Link></li>
                                <li><Link href="/faq" className="hover:text-white transition-colors">SSS</Link></li>
                                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4 text-white">Yasal</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="/privacy" className="hover:text-white transition-colors">Gizlilik</Link></li>
                                <li><Link href="/terms" className="hover:text-white transition-colors">Şartlar</Link></li>
                                <li><Link href="/contact" className="hover:text-white transition-colors">İletişim</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="text-center text-gray-500 pt-8 border-t border-gray-800">
                        © 2026 EspriMatik. Tüm hakları saklıdır.
                    </div>
                </div>
            </footer>
        </div>
    );
}
