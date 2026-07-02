export default function ContactLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-cream">
      <div className="flex flex-col items-center gap-4">
        <div
          className="h-12 w-12 animate-spin rounded-full border-4 border-mist border-t-forest"
          role="status"
          aria-label="Loading"
        />
        <p className="font-body text-sm text-forest/70">Loading contact page…</p>
      </div>
    </div>
  );
}
