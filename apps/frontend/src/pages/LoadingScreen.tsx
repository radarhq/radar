function LoadingScreen() {
  return (
    <main className="flex h-screen w-screen items-center justify-center bg-[#09090b] text-white">
      <div className="flex flex-col items-center gap-3">
        <img
          src="/radar.ico"
          className="h-20 w-20 object-contain"
        />

        <h1 className="text-3xl font-semibold tracking-tight">
          radar
        </h1>

        <p className="text-sm text-zinc-500">
          Initializing your workspace...
        </p>
      </div>
    </main>
  );
}

export default LoadingScreen;