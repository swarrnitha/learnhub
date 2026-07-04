export default function LoadingSpinner() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-ocean dark:border-slate-800 dark:border-t-mint" />
    </div>
  );
}
