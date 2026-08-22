import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LOCATIONS, type LocationPoint } from '@/data/mockData';
import { Globe, ArrowLeftRight, AtSign, Radio, Layers, Crosshair } from 'lucide-react';

const SOURCE_META: Record<LocationPoint['source'], { color: string; icon: typeof Globe; label: string }> = {
  cell: { color: '#5a8cff', icon: Radio, label: 'Cell tower' },
  ip: { color: '#f59e0b', icon: Globe, label: 'IP-derived' },
  txn: { color: '#10b981', icon: ArrowLeftRight, label: 'Transaction' },
  social: { color: '#ec4899', icon: AtSign, label: 'Social geo-tag' },
};

interface Props { points?: LocationPoint[]; selectedId?: string; onSelect?: (p: LocationPoint) => void; height?: number; showPaths?: boolean; }

export function MapView({ points = LOCATIONS, selectedId, onSelect, height = 460, showPaths = true }: Props) {
  const mapNode = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<L.LayerGroup | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const paths = useMemo(() => {
    const byEntity = new Map<string, LocationPoint[]>();
    points.forEach((p) => byEntity.set(p.entityId, [...(byEntity.get(p.entityId) ?? []), p]));
    return [...byEntity.values()].filter((path) => path.length > 1);
  }, [points]);

  useEffect(() => {
    if (!mapNode.current || mapRef.current) return;
    const map = L.map(mapNode.current, { zoomControl: false, minZoom: 4, maxZoom: 17 }).setView([20.5937, 78.9629], 5);
    L.control.zoom({ position: 'topright' }).addTo(map);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors &copy; CARTO' }).addTo(map);
    mapRef.current = map; setMapReady(true);
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    layersRef.current?.clearLayers();
    const layers = L.layerGroup().addTo(map); layersRef.current = layers;
    [[19.076, 72.878, 42000], [18.52, 73.86, 26000], [28.6139, 77.209, 24000]].forEach(([lat, lng, radius]) => {
      L.circle([lat, lng], { radius, stroke: false, fillColor: '#1682ff', fillOpacity: 0.08, className: 'leaflet-heat-zone' }).addTo(layers);
      L.circle([lat, lng], { radius: radius * 0.35, stroke: false, fillColor: '#ff5f56', fillOpacity: 0.16, className: 'leaflet-hot-core' }).addTo(layers);
    });
    if (showPaths) paths.forEach((path, index) => L.polyline(path.map((p) => [p.lat, p.lng] as L.LatLngExpression), { color: ['#5a8cff', '#22d3ee', '#ec4899', '#10b981'][index % 4], weight: 2, opacity: 0.82, dashArray: '8 9', className: 'leaflet-route-flow' }).addTo(layers));
    points.forEach((p) => {
      const meta = SOURCE_META[p.source]; const selected = selectedId === p.id;
      L.circleMarker([p.lat, p.lng], { radius: selected ? 9 : 6, color: meta.color, weight: 1.5, fillColor: meta.color, fillOpacity: selected ? 0.88 : 0.65, className: 'leaflet-investigation-point' }).bindPopup(`<strong>${p.label}</strong><br>${p.lat.toFixed(4)}, ${p.lng.toFixed(4)} · ±${p.accuracy}m`).on('click', () => onSelect?.(p)).addTo(layers);
      L.circleMarker([p.lat, p.lng], { radius: selected ? 17 : 11, color: meta.color, weight: 1, fill: false, opacity: 0.5, className: 'leaflet-pulse-ring' }).addTo(layers);
    });
    return () => { layers.clearLayers(); };
  }, [mapReady, onSelect, paths, points, selectedId, showPaths]);

  return <div className="relative w-full overflow-hidden rounded-lg border border-ink-700/60" style={{ height }}>
    <div ref={mapNode} className="leaflet-map-shell" />
    <div className="absolute top-3 left-3 z-[500] rounded-lg border border-ink-600/80 bg-ink-950/85 px-3 py-2 shadow-card backdrop-blur-sm"><div className="flex items-center gap-2 text-xs font-semibold text-slatey-100"><Layers className="h-3.5 w-3.5 text-brand-300" /> INDIA · LIVE ANALYSIS</div><div className="mt-1 flex items-center gap-1.5 text-[10px] text-slatey-500"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success-400" /> {points.length} correlated points</div></div>
    <button onClick={() => mapRef.current?.setView([20.5937, 78.9629], 5)} className="absolute right-3 bottom-12 z-[500] rounded-md border border-ink-600 bg-ink-900/90 p-2 text-slatey-300 hover:text-white" title="Reset India view"><Crosshair className="h-4 w-4" /></button>
    <div className="absolute bottom-2 left-3 z-[500] flex flex-wrap gap-3 rounded-md bg-ink-950/75 px-2 py-1.5 text-[10px] backdrop-blur-sm">{Object.entries(SOURCE_META).map(([key, meta]) => <span key={key} className="flex items-center gap-1 text-slatey-300"><span className="h-2 w-2 rounded-full" style={{ background: meta.color }} />{meta.label}</span>)}</div>
  </div>;
}
