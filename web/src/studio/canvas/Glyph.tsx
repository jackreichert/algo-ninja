// Shared silhouettes let the palette and diagram use the same visual vocabulary.
const paths: Record<string,string> = {
  cdn: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M3 12h18M12 3Q4 12 12 21Q20 12 12 3',
  'search-index': 'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0M15 15l6 6M7 8h6M7 12h4',
  'geo-index': 'M12 22Q4 13 4 9a8 8 0 0 1 16 0Q20 13 12 22M9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  replica: 'M8 3h12v13H8zM4 8v13h12M11 7h6M11 11h6',
  stream: 'M2 5h12l-2-2m2 2-2 2M8 12h14l-2-2m2 2-2 2M2 19h13l-2-2m2 2-2 2',
  client: 'M3 4h18v13H3zM12 17v4m-5 0h10',
  'load-balancer': 'M10 3h4v4h-4zM3 17h5v4H3zM16 17h5v4h-5zM12 7v5H5.5v5M12 12h6.5v5',
  api: 'M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16',
  service: 'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
  worker: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
  scheduler: 'M12 3a9 9 0 1 0 .01 0M12 7v5l4 2',
  database: 'M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
  cache: 'M14 2L4 14h7l-1 8 10-12h-7z',
  'object-store': 'M3 5h18v5H3zM5 10v10h14V10m-9 4h4',
  queue: 'M2 5h20M2 19h20M3 9h4v6H3zM10 9h4v6h-4zM17 9h4v6h-4z',
  'event-bus': 'M3 12h18M8 12V5h8m-3-3 3 3-3 3m-1 4v7h7m-3-3 3 3-3 3',
  'external-provider': 'M13 4h7v7M20 4L9 15M9 5H4v15h15v-5',
  info: 'M12 2a10 10 0 1 0 .01 0M12 11v6m0-10v.5',
  place: 'M12 5a7 7 0 1 0 .01 0M12 2v6m0 8v6M2 12h6m8 0h6',
  Undo: 'M9 4l-6 6 6 6M4 10h10q7 0 7 9',
  Redo: 'M15 4l6 6-6 6M20 10H10q-7 0-7 9',
  Fit: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  'Zoom in': 'M10 3a7 7 0 1 0 .01 0M15 15l6 6M7 10h6m-3-3v6',
  'Zoom out': 'M10 3a7 7 0 1 0 .01 0M15 15l6 6M7 10h6',
  'Pan left': 'M20 12H4l7-7m-7 7 7 7',
  'Pan right': 'M4 12h16l-7-7m7 7-7 7',
  'Pan up': 'M12 20V4l-7 7m7-7 7 7',
  'Pan down': 'M12 4v16l-7-7m7 7 7-7',
}

export function Glyph({name}: {name:string}) {
  return <svg className="studio-glyph" viewBox="0 0 24 24" aria-hidden="true" fill="none"
    stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name] ?? paths.service} />
  </svg>
}
