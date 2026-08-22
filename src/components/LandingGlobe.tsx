import { useEffect, useMemo, useRef } from 'react';
import Globe from 'react-globe.gl';
import * as THREE from 'three';
const earthTexture = new URL('../../node_modules/three-globe/example/img/earth-blue-marble.jpg', import.meta.url).href;
const earthBump = new URL('../../node_modules/three-globe/example/img/earth-topology.png', import.meta.url).href;
const cloudsTextureUrl = new URL('../../node_modules/three-globe/example/clouds/clouds.png', import.meta.url).href;

type ActivityPoint = { lat: number; lng: number; size: number; color: string; label: string };
type ActivityArc = { startLat: number; startLng: number; endLat: number; endLng: number; color: string };

const POINTS: ActivityPoint[] = [
  { lat: 19.076, lng: 72.878, size: 0.8, color: '#ff6acb', label: 'Mumbai' },
  { lat: 28.6139, lng: 77.209, size: 0.55, color: '#6ba8ff', label: 'New Delhi' },
  { lat: 1.3521, lng: 103.8198, size: 0.45, color: '#6ba8ff', label: 'Singapore' },
  { lat: 51.5072, lng: -0.1276, size: 0.4, color: '#6ba8ff', label: 'London' },
  { lat: 40.7128, lng: -74.006, size: 0.5, color: '#6ba8ff', label: 'New York' },
  { lat: 25.2048, lng: 55.2708, size: 0.45, color: '#ff6acb', label: 'Dubai' },
  { lat: 35.6762, lng: 139.6503, size: 0.42, color: '#6ba8ff', label: 'Tokyo' },
];

const ARCS: ActivityArc[] = [
  { startLat: 19.076, startLng: 72.878, endLat: 1.3521, endLng: 103.8198, color: '#ff5fc7' },
  { startLat: 19.076, startLng: 72.878, endLat: 25.2048, endLng: 55.2708, color: '#ff73d3' },
  { startLat: 19.076, startLng: 72.878, endLat: 51.5072, endLng: -0.1276, color: '#5b91ff' },
  { startLat: 28.6139, startLng: 77.209, endLat: 40.7128, endLng: -74.006, color: '#a06dff' },
  { startLat: 25.2048, startLng: 55.2708, endLat: 35.6762, endLng: 139.6503, color: '#ff5fc7' },
  { startLat: 19.076, startLng: 72.878, endLat: 18.52, endLng: 73.86, color: '#65a1ff' },
  { startLat: 19.076, startLng: 72.878, endLat: 28.6139, endLng: 77.209, color: '#65a1ff' },
  { startLat: 18.52, startLng: 73.86, endLat: 12.9716, endLng: 77.5946, color: '#10d9b0' },
  { startLat: 28.6139, startLng: 77.209, endLat: 22.5726, endLng: 88.3639, color: '#a06dff' },
  { startLat: 19.076, startLng: 72.878, endLat: 13.0827, endLng: 80.2707, color: '#ff6acb' },
  { startLat: 19.076, startLng: 72.878, endLat: 23.0225, endLng: 72.5714, color: '#65a1ff' },
  { startLat: 1.3521, startLng: 103.8198, endLat: 35.6762, endLng: 139.6503, color: '#ff6acb' },
  { startLat: 51.5072, startLng: -0.1276, endLat: 40.7128, endLng: -74.006, color: '#a06dff' },
  { startLat: 19.076, startLng: 72.878, endLat: 6.9271, endLng: 79.8612, color: '#5ff5ff' },
  { startLat: 19.076, startLng: 72.878, endLat: 31.2304, endLng: 121.4737, color: '#ff69d4' },
  { startLat: 28.6139, startLng: 77.209, endLat: 55.7558, endLng: 37.6173, color: '#76a7ff' },
  { startLat: 12.9716, startLng: 77.5946, endLat: 25.2048, endLng: 55.2708, color: '#65f5d0' },
  { startLat: 22.5726, startLng: 88.3639, endLat: 35.6762, endLng: 139.6503, color: '#c879ff' },
  { startLat: 40.7128, startLng: -74.006, endLat: 34.0522, endLng: -118.2437, color: '#5ff5ff' },
  { startLat: 37.7749, startLng: -122.4194, endLat: 51.5072, endLng: -0.1276, color: '#ff69d4' },
  { startLat: 48.8566, startLng: 2.3522, endLat: 25.2048, endLng: 55.2708, color: '#8d7dff' },
  { startLat: -33.8688, startLng: 151.2093, endLat: 1.3521, endLng: 103.8198, color: '#65f5d0' },
  { startLat: 19.076, startLng: 72.878, endLat: -1.2921, endLng: 36.8219, color: '#ff69d4' },
  { startLat: 28.6139, startLng: 77.209, endLat: 25.2048, endLng: 55.2708, color: '#5ff5ff' },
];

const LABELS = [
  { lat: 19.076, lng: 72.878, label: 'MUMBAI · 428 alerts', color: '#ff6acb' },
  { lat: 28.6139, lng: 77.209, label: 'NEW DELHI · 96 entities', color: '#6ba8ff' },
  { lat: 18.52, lng: 73.86, label: 'PUNE · 17 transactions', color: '#10d9b0' },
  { lat: 1.3521, lng: 103.8198, label: 'VPN EXIT · SG', color: '#ff6acb' },
];

export function LandingGlobe() {
  const globeRef = useRef<any>(null);
  const rings = useMemo(() => POINTS.filter((p) => p.color === '#ff6acb'), []);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    globe.pointOfView({ lat: 22, lng: 78, altitude: 2.05 }, 0);
    const controls = globe.controls();
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;
    controls.enablePan = false;
    controls.minDistance = 130;
    controls.maxDistance = 420;

    let cloudMesh: THREE.Mesh | undefined;
    let frame = 0;
    let disposed = false;
    new THREE.TextureLoader().load(cloudsTextureUrl, (texture) => {
      if (disposed) { texture.dispose(); return; }
      cloudMesh = new THREE.Mesh(
        new THREE.SphereGeometry(globe.getGlobeRadius() * 1.004, 75, 75),
        new THREE.MeshPhongMaterial({ map: texture, transparent: true, opacity: 0.52, depthWrite: false }),
      );
      globe.scene().add(cloudMesh);
      const rotateClouds = () => {
        if (disposed || !cloudMesh) return;
        cloudMesh.rotation.y -= 0.006 * Math.PI / 180;
        frame = requestAnimationFrame(rotateClouds);
      };
      rotateClouds();
    });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      if (cloudMesh) {
        globe.scene().remove(cloudMesh);
        cloudMesh.geometry.dispose();
        (cloudMesh.material as THREE.Material).dispose();
      }
    };
  }, []);

  return <div className="landing-globe relative mx-auto h-[600px] w-full max-w-[840px] overflow-visible bg-transparent">
    <Globe
      ref={globeRef}
      width={760}
      height={540}
      backgroundColor="rgba(0,0,0,0)"
      globeImageUrl={earthTexture}
      bumpImageUrl={earthBump}
      showAtmosphere
      atmosphereColor="#2f7bff"
      atmosphereAltitude={0.32}
      pointsData={POINTS}
      pointLat="lat"
      pointLng="lng"
      pointColor="color"
      pointAltitude={0.02}
      pointRadius="size"
      pointsMerge
      rendererConfig={{ antialias: false, powerPreference: 'high-performance' }}
      pointLabel="label"
      arcsData={ARCS}
      arcColor="color"
      arcAltitudeAutoScale={0.55}
      arcStroke={0.62}
      arcDashLength={0.35}
      arcDashGap={1.5}
      arcDashInitialGap={() => Math.random() * 3}
      arcDashAnimateTime={1800}
      ringsData={rings}
      ringLat="lat"
      ringLng="lng"
      ringColor={() => '#f15cff'}
      ringMaxRadius={5}
      ringPropagationSpeed={2.4}
      ringRepeatPeriod={1100}
      labelsData={LABELS}
      labelLat="lat"
      labelLng="lng"
      labelText="label"
      labelColor="color"
      labelSize={0.85}
      labelDotRadius={0.28}
      labelResolution={2}
    />
    <div className="absolute left-8 top-10 flex items-center gap-2 text-[10px] font-semibold tracking-[.18em] text-brand-200"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success-400" /> GLOBAL ACTIVITY FEED</div>
    <div className="absolute right-5 top-20 hidden w-36 rounded-lg border border-ink-600/70 bg-ink-950/80 p-2.5 text-[9px] backdrop-blur-sm sm:block">
      <p className="mb-2 text-[9px] font-semibold uppercase tracking-wider text-slatey-400">Live correlation</p>
      <div className="space-y-1.5"><span className="flex items-center justify-between text-slatey-300"><span><i className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-brand-400" />Telecom</span><b className="font-mono text-brand-300">18.4K</b></span><span className="flex items-center justify-between text-slatey-300"><span><i className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-pink-400" />Social</span><b className="font-mono text-pink-300">1,204</b></span><span className="flex items-center justify-between text-slatey-300"><span><i className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-success-400" />Banking</span><b className="font-mono text-success-300">312</b></span></div>
    </div>
    <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between text-[10px] text-slatey-500"><span>142,884 events correlated · 38 entities linked</span><span className="font-mono text-brand-300">DRAG TO EXPLORE</span></div>
  </div>;
}
