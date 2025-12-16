"use client";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-linear-to-br from-violet-700 via-purple-700 to-fuchsia-700 overflow-hidden">

      {/* Animated gradient blobs */}
      <div className="absolute -top-20 -left-28 w-[420px] h-[420px] bg-fuchsia-500/40 rounded-full blur-[170px] animate-pulse" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-violet-400/40 rounded-full blur-[150px] animate-pulse" />

      {/* Error Container */}
      <div className="relative z-10 flex flex-col items-center text-center gap-6 bg-white/10 backdrop-blur-xl px-12 py-14 rounded-3xl border border-white/20 shadow-2xl max-w-md">

        {/* Error Icon */}
        <div className="text-white">
          <svg width="60" height="60" viewBox="0 0 24 24" className="drop-shadow-xl">
            <path
              fill="currentColor"
              d="M11 7h2v6h-2zm0 8h2v2h-2z"
            />
            <path
              fill="currentColor"
              d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm0 18a8 8 0 1 1 8-8a8.009 8.009 0 0 1-8 8z"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-white">Something went wrong</h1>
        <p className="text-white/80 text-sm leading-relaxed">
          {error?.message || "An unexpected error occurred. Please try again."}
        </p>

        <button
          onClick={reset}
          className="mt-4 px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-xl backdrop-blur-lg border border-white/30 transition-all"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
