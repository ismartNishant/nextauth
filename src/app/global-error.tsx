"use client";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <html>
      <body className="relative min-h-screen flex items-center justify-center bg-linear-to-br from-violet-700 via-purple-700 to-fuchsia-700 overflow-hidden">

        {/* Neon blobs */}
        <div className="absolute -top-24 -left-24 w-[450px] h-[450px] bg-fuchsia-500/40 rounded-full blur-[180px] animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-[380px] h-[380px] bg-violet-400/40 rounded-full blur-[180px] animate-pulse"></div>

        {/* Glass Card */}
        <div className="relative z-10 flex flex-col items-center text-center gap-6 bg-white/10 backdrop-blur-xl px-12 py-14 rounded-3xl border border-white/20 shadow-2xl max-w-md">

          {/* Error Icon */}
          <svg width="70" height="70" viewBox="0 0 24 24" className="text-white drop-shadow-xl">
            <path
              fill="currentColor"
              d="M11 7h2v6h-2zm0 8h2v2h-2z"
            />
            <path
              fill="currentColor"
              d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8a8.009 8.009 0 0 1-8 8z"
            />
          </svg>

          <h2 className="text-3xl font-bold text-white">App Crashed</h2>

          <p className="text-white/80 text-sm">
            {error?.message || "A critical error occurred."}
          </p>

          <button
            onClick={reset}
            className="mt-4 px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-xl transition-all"
          >
            Restart Application
          </button>

        </div>

      </body>
    </html>
  );
}
