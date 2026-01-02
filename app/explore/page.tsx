export default function ExplorePage() {
    return (
        <div className="min-h-screen bg-zinc-950 p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">🔥 Esprileri Keşfet</h1>
                <p className="text-zinc-400 mb-8">Tüm espriler burada listelenecek</p>

                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-12 text-center">
                    <p className="text-2xl mb-4">🚧</p>
                    <p className="text-zinc-400">Bu sayfa yakında aktif olacak</p>
                    <a href="/" className="inline-block mt-4 text-purple-400 hover:text-purple-300">
                        ← Ana Sayfaya Dön
                    </a>
                </div>
            </div>
        </div>
    );
}
