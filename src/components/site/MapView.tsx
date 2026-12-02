import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Activity } from "@/lib/activities";

export default function MapView({ items, onSelect, height = "100%" }: { items: Activity[]; onSelect?: (a: Activity) => void; height?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const cb = useRef(onSelect);
  cb.current = onSelect;

  useEffect(() => {
    if (!el.current) return;
    const m = L.map(el.current, { scrollWheelZoom: true }).setView([36.86, 10.29], 12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(m);
    map.current = m;
    layer.current = L.layerGroup().addTo(m);
    return () => { m.remove(); map.current = null; };
  }, []);

  useEffect(() => {
    const g = layer.current;
    const m = map.current;
    if (!g || !m) return;
    g.clearLayers();
    const css = getComputedStyle(document.documentElement);
    items.forEach((a) => {
      const color = css.getPropertyValue(a.category === "nautical" ? "--accent" : "--camping").trim();
      const mk = L.circleMarker([a.lat, a.lng], { radius: 10, color: "white", weight: 3, fillColor: color, fillOpacity: 1 });
      mk.bindTooltip(a.name);
      mk.on("click", () => cb.current?.(a));
      mk.addTo(g);
    });
    if (items.length > 1) m.fitBounds(L.latLngBounds(items.map((a) => [a.lat, a.lng])), { padding: [40, 40] });
    else if (items[0]) m.setView([items[0].lat, items[0].lng], 14);
  }, [items]);

  return <div ref={el} style={{ height }} className="w-full overflow-hidden rounded-2xl" />;
}
