export default function LoadingDashboard() {
  return <div className="page-wrap space-y-6" role="status">
    <span className="sr-only">Loading dashboard</span>
    <div aria-hidden="true" className="space-y-6 motion-safe:animate-pulse">
      <div className="h-48 rounded-xl bg-muted" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-32 rounded-xl bg-muted" />
        <div className="h-32 rounded-xl bg-muted" />
      </div>
    </div>
  </div>;
}
