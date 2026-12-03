import { useEffect, useState } from 'react';
import ScatterMaplibreDemo from './demos/scatter-maplibre.jsx';
import ScatterGaodeDemo from './demos/scatter-gaode.jsx';
import ScatterTdtDemo from './demos/scatter-tdt.jsx';
import LineFillDemo from './demos/line-fill.jsx';

const DEMOS = [
  { hash: '#/scatter-maplibre', label: 'scatter × maplibre', Component: ScatterMaplibreDemo },
  { hash: '#/scatter-gaode', label: 'scatter × 高德', Component: ScatterGaodeDemo },
  { hash: '#/scatter-tdt', label: 'scatter × 天地图', Component: ScatterTdtDemo },
  { hash: '#/line-fill', label: 'line + fill', Component: LineFillDemo },
];

export default function App() {
  const [hash, setHash] = useState(location.hash || DEMOS[0].hash);
  useEffect(() => {
    const onHashChange = () => setHash(location.hash || DEMOS[0].hash);
    window.addEventListener('hashchange', onHashChange);
    if (!location.hash) location.hash = DEMOS[0].hash;
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const { Component } = DEMOS.find((d) => d.hash === hash) ?? DEMOS[0];
  return (
    <div className="flex h-screen flex-col">
      <nav className="flex h-8 flex-none items-center gap-3 border-b border-neutral-200 bg-neutral-50 px-3 text-xs">
        <strong>L7 3.0</strong>
        {DEMOS.map((d) => (
          <a
            key={d.hash}
            href={d.hash}
            className={d.hash === hash ? 'font-semibold text-neutral-900' : 'text-blue-600'}
          >
            {d.label}
          </a>
        ))}
      </nav>
      <main className="min-h-0 flex-1">
        <Component />
      </main>
    </div>
  );
}
