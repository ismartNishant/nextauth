export default function LoadingPage() {
    return (
      <div className="relative min-h-screen flex items-center justify-center bg-linear-to-br from-violet-700 via-purple-700 to-fuchsia-700 overflow-hidden">
  
        {/* Animated gradient blobs */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-fuchsia-500/40 rounded-full blur-[180px] animate-pulse" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-violet-400/40 rounded-full blur-[160px] animate-pulse" />
  
        {/* Loader container */}
        <div className="relative z-10 flex flex-col items-center gap-6 bg-white/10 backdrop-blur-xl p-12 rounded-3xl border border-white/20 shadow-2xl">
  
          {/* Spinning circle loader */}
          <div className="relative">
            <div className="w-16 h-16 border-4 border-white/20 rounded-full"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-fuchsia-300 border-t-transparent rounded-full animate-spin"></div>
          </div>
  
          {/* Text */}
          <p className="text-lg font-medium text-white/90 tracking-wide">
            Loading, please wait...
          </p>
  
          {/* Sub text shimmer */}
          <p className="text-sm text-white/70 animate-pulse">
            Preparing your experience ✨
          </p>
  
        </div>
      </div>
    );
  }
  