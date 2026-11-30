export function Speaker({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M1 5h3V4h1V3h1V2h2v12H6v-1H5v-1H4v-1H1z" />
      {muted ? (
        <path d="M10 5h1v1h1v1h1V6h1V5h1v1h-1v1h-1v2h1v1h1v1h-1v-1h-1V9h-1v1h-1v1h-1v-1h1V9h1V7h-1V6h-1z" />
      ) : (
        <path d="M10 6h1v4h-1zM12 4h1v1h1v6h-1v1h-1v-1h1V5h-1z" />
      )}
    </svg>
  )
}
