export default function SubmitPage() {
    return (
        <div className="min-h-screen bg-zinc-950 p-6">
            <div className="max-w-2xl mx-auto py-12">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">Esprini Paylaş</h1>
                    <p className="text-zinc-400">Kimliğini oluştur, bir espri ile başla</p>
                </div>

                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Espri
                            </label>
                            <textarea
                                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors resize-none"
                                rows={6}
                                placeholder="Esprini buraya yaz..."
                                maxLength={500}
                            />
                            <div className="mt-2 text-right text-sm text-zinc-500">
                                0 / 500
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Kategori (Opsiyonel)
                            </label>
                            <select className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors">
                                <option>Genel</option>
                                <option>Dark Humor</option>
                                <option>Tech</option>
                                <option>Gözlem</option>
                                <option>Kelime Oyunu</option>
                            </select>
                        </div>

                        <div className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-4">
                            <p className="text-sm text-zinc-400">
                                💡 <strong>İpucu:</strong> Orijinal ol. Kopyala-yapıştır tespit edilir ve AI tarafından değerlendirilir.
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <button
                                type="button"
                                className="flex-1 py-3 bg-zinc-800 border border-zinc-700 rounded-lg font-medium hover:bg-zinc-700 transition-all"
                            >
                                Önizle
                            </button>
                            <button
                                type="submit"
                                className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
                            >
                                Paylaş
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mt-6 text-center">
                    <a href="/" className="text-zinc-500 hover:text-zinc-400 text-sm">
                        ← İptal Et
                    </a>
                </div>
            </div>
        </div>
    );
}
