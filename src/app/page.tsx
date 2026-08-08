export default function Home() {
  return (
    <div className="romantic-bg flex flex-1 flex-col items-center justify-center px-6 py-12">
      <main className="relative z-10 w-full max-w-md">
        <div className="rounded-3xl border border-white/60 bg-white/70 p-8 shadow-[0_20px_60px_rgba(219,39,119,0.12)] backdrop-blur-md">
          <div className="mb-6 flex justify-center">
            <span
              className="heart-badge inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-300 to-rose-500 text-3xl shadow-lg shadow-rose-200"
              aria-hidden
            >
              💌
            </span>
          </div>

          <h1 className="mb-3 text-center text-2xl font-bold leading-relaxed text-[#4a2035]">
            می‌خوام باهات قرار بذارم
          </h1>

          <p className="mb-8 text-center text-base leading-8 text-[#7c3a5a]">
            یک دعوتنامهٔ کوچولو برای یک لحظهٔ خاص — آماده‌ای جواب بدی؟
          </p>

          <button
            type="button"
            className="w-full rounded-2xl bg-gradient-to-l from-rose-500 to-pink-400 px-6 py-4 text-lg font-semibold text-white shadow-lg shadow-rose-200 transition hover:from-rose-600 hover:to-pink-500 active:scale-[0.98]"
          >
            بزن بریم ✨
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-[#9d4b6a]/70">
          با عشق ساخته شده 💕
        </p>
      </main>
    </div>
  );
}
