import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ZoneARisque, Signalement } from '../../types';
import { 
  MapPin, 
  Layers, 
  ShieldAlert, 
  Filter, 
  Waves, 
  Route, 
  Droplets, 
  Hospital, 
  Maximize2, 
  Minimize2,
  Navigation,
  Info,
  ChevronRight,
  Eye
} from 'lucide-react';

interface InteractiveZoneMapProps {
  zones: ZoneARisque[];
  signalements?: Signalement[];
  selectedZoneId?: string;
  onSelectZone: (zoneId: string) => void;
  onSelectSignalement?: (signalementId: string) => void;
  className?: string;
}

export const InteractiveZoneMap: React.FC<InteractiveZoneMapProps> = ({
  zones,
  signalements = [],
  selectedZoneId,
  onSelectZone,
  onSelectSignalement,
  className = ''
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  const [mapType, setMapType] = useState<'streets' | 'satellite'>('streets');
  const [displayFilter, setDisplayFilter] = useState<'all' | 'zones' | 'signalements'>('all');
  const [riskFilter, setRiskFilter] = useState<'all' | 'eleve' | 'moyen' | 'faible'>('all');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState<{
    type: 'zone' | 'signalement';
    data: ZoneARisque | Signalement;
  } | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // already initialized

    // Center on Dakar Banlieue (Pikine / Guédiawaye / Keur Massar)
    const map = L.map(mapContainerRef.current, {
      center: [14.765, -17.385],
      zoom: 12.5,
      zoomControl: false,
      attributionControl: false
    });

    // Add custom zoom control in top right
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Initial tile layer (CartoDB Positron / OSM style - crisp & light)
    const initialTileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    const tileLayer = L.tileLayer(initialTileUrl, {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    tileLayerRef.current = tileLayer;

    // Create marker layer group
    const markersLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;

    mapInstanceRef.current = map;

    // Resize observer to ensure proper map rendering
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(mapContainerRef.current);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Tile Layer when mapType changes
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;

    mapInstanceRef.current.removeLayer(tileLayerRef.current);

    let newUrl = '';
    if (mapType === 'streets') {
      newUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    } else {
      newUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    }

    const newTileLayer = L.tileLayer(newUrl, {
      maxZoom: 19,
      subdomains: mapType === 'streets' ? 'abcd' : '',
    }).addTo(mapInstanceRef.current);

    tileLayerRef.current = newTileLayer;
  }, [mapType]);

  // Update Markers when filters, zones or signalements change
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    const markersLayer = markersLayerRef.current;
    markersLayer.clearLayers();

    // 1. Plot Risk Zones (Polygons / Circles / Zone Markers)
    if (displayFilter === 'all' || displayFilter === 'zones') {
      const filteredZones = zones.filter(zone => {
        if (riskFilter === 'all') return true;
        return zone.riskLevel === riskFilter;
      });

      filteredZones.forEach(zone => {
        const { lat, lng } = zone.coordinates;
        const isSelected = selectedZoneId === zone.id;

        const color = zone.riskLevel === 'eleve' 
          ? '#EF4444' 
          : zone.riskLevel === 'moyen' 
          ? '#F59E0B' 
          : '#10B981';

        const fillColor = zone.riskLevel === 'eleve' 
          ? 'rgba(239, 68, 68, 0.25)' 
          : zone.riskLevel === 'moyen' 
          ? 'rgba(245, 158, 11, 0.22)' 
          : 'rgba(16, 185, 129, 0.22)';

        // Circle perimeter representing the zone coverage
        const circle = L.circle([lat, lng], {
          radius: zone.riskLevel === 'eleve' ? 1400 : zone.riskLevel === 'moyen' ? 1100 : 900,
          color: color,
          fillColor: fillColor,
          fillOpacity: 0.35,
          weight: isSelected ? 3 : 2,
          dashArray: zone.riskLevel === 'eleve' ? undefined : '5, 5'
        });

        circle.on('click', () => {
          setSelectedEntity({ type: 'zone', data: zone });
          onSelectZone(zone.id);
        });

        circle.addTo(markersLayer);

        // Custom HTML Marker for the Zone
        const iconHtml = `
          <div style="position: relative; display: flex; flex-direction: column; align-items: center;">
            <div style="
              width: 38px;
              height: 38px;
              border-radius: 50%;
              background: ${color};
              color: white;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 4px 12px rgba(0,0,0,0.35);
              border: 3px solid white;
              font-weight: 900;
              font-size: 11px;
              cursor: pointer;
              transition: transform 0.2s ease;
            ">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div style="
              background: rgba(15, 23, 42, 0.92);
              backdrop-filter: blur(4px);
              color: white;
              padding: 2px 8px;
              border-radius: 6px;
              font-size: 11px;
              font-weight: 700;
              white-space: nowrap;
              margin-top: 4px;
              box-shadow: 0 2px 6px rgba(0,0,0,0.25);
              border: 1px solid rgba(255,255,255,0.2);
              cursor: pointer;
            ">
              ${zone.name}
            </div>
          </div>
        `;

        const customIcon = L.divIcon({
          html: iconHtml,
          className: 'custom-zone-marker',
          iconSize: [40, 60],
          iconAnchor: [20, 20]
        });

        const marker = L.marker([lat, lng], { icon: customIcon });

        marker.on('click', () => {
          setSelectedEntity({ type: 'zone', data: zone });
          onSelectZone(zone.id);
        });

        marker.addTo(markersLayer);
      });
    }

    // 2. Plot Signalements Citoyens
    if (displayFilter === 'all' || displayFilter === 'signalements') {
      signalements.forEach(sig => {
        if (!sig.coordinates) return;
        const { lat, lng } = sig.coordinates;

        const getCategoryBg = () => {
          switch (sig.category) {
            case 'inondation': return '#7C3AED'; // Violet/Purple theme
            case 'route_bloquee': return '#EA580C'; // Orange
            case 'eau_stagnante': return '#059669'; // Emerald
            case 'alerte_sante': return '#9333EA'; // Purple
            default: return '#6D28D9';
          }
        };

        const markerBg = getCategoryBg();

        const sigIconHtml = `
          <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer;">
            <div style="
              width: 32px;
              height: 32px;
              border-radius: 10px;
              background: ${markerBg};
              color: white;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 4px 10px rgba(0,0,0,0.3);
              border: 2px solid white;
              transform: rotate(-45deg);
            ">
              <div style="transform: rotate(45deg); display: flex; align-items: center; justify-content: center;">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
            </div>
            <div style="
              background: white;
              color: #0f172a;
              padding: 1px 6px;
              border-radius: 4px;
              font-size: 10px;
              font-weight: 800;
              white-space: nowrap;
              margin-top: 5px;
              box-shadow: 0 2px 4px rgba(0,0,0,0.15);
              border: 1px solid #e2e8f0;
            ">
              ${sig.title}
            </div>
          </div>
        `;

        const sigIcon = L.divIcon({
          html: sigIconHtml,
          className: 'custom-sig-marker',
          iconSize: [32, 50],
          iconAnchor: [16, 20]
        });

        const sigMarker = L.marker([lat, lng], { icon: sigIcon });

        sigMarker.on('click', () => {
          setSelectedEntity({ type: 'signalement', data: sig });
          if (onSelectSignalement) {
            onSelectSignalement(sig.id);
          }
        });

        sigMarker.addTo(markersLayer);
      });
    }
  }, [zones, signalements, displayFilter, riskFilter, selectedZoneId]);

  // Recenter map on Dakar
  const handleRecenter = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([14.765, -17.385], 12.5, { duration: 1.2 });
    }
  };

  return (
    <div className={`space-y-3 ${isFullscreen ? 'fixed inset-4 z-50 bg-slate-900/90 p-4 rounded-2xl shadow-2xl overflow-y-auto backdrop-blur-md' : ''} ${className}`}>
      {/* Top Map Control Bar (Positioned BEFORE the Map Canvas Card) */}
      <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Left: Branding & Status */}
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-violet-100 text-violet-700 font-bold shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-slate-900 text-xs sm:text-sm">
              Cartographie Interactive Municipale
            </span>
            <span className="text-[10px] bg-violet-100 text-violet-800 px-2 py-0.5 rounded-full font-bold hidden sm:inline">
              Dakar Banlieue • Temps Réel
            </span>
          </div>
        </div>

        {/* Middle: Display Mode Filters (Tout, Zones, Signalements) */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setDisplayFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
              displayFilter === 'all' ? 'bg-violet-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tout ({zones.length + signalements.length})
          </button>
          <button
            type="button"
            onClick={() => setDisplayFilter('zones')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer flex items-center space-x-1.5 ${
              displayFilter === 'zones' ? 'bg-violet-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Zones ({zones.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setDisplayFilter('signalements')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer flex items-center space-x-1.5 ${
              displayFilter === 'signalements' ? 'bg-violet-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Signalements ({signalements.length})</span>
          </button>
        </div>

        {/* Right: Map Layers & Controls */}
        <div className="flex items-center space-x-2">
          {/* Street / Satellite Toggle */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setMapType('streets')}
              className={`px-2.5 py-1.5 rounded-md text-[11px] font-extrabold transition-all cursor-pointer ${
                mapType === 'streets' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
              }`}
            >
              Plan
            </button>
            <button
              type="button"
              onClick={() => setMapType('satellite')}
              className={`px-2.5 py-1.5 rounded-md text-[11px] font-extrabold transition-all cursor-pointer ${
                mapType === 'satellite' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
              }`}
            >
              Satellite
            </button>
          </div>

          {/* Recenter Button */}
          <button
            type="button"
            onClick={handleRecenter}
            title="Recentrer la carte"
            className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <Navigation className="w-4 h-4" />
          </button>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={() => {
              setIsFullscreen(!isFullscreen);
              setTimeout(() => {
                mapInstanceRef.current?.invalidateSize();
              }, 150);
            }}
            title={isFullscreen ? 'Réduire' : 'Plein écran'}
            className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer hidden sm:block"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Map Canvas Container */}
      <div className="relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm">
        <div 
          ref={mapContainerRef} 
          className="w-full h-96 sm:h-[460px] z-0 focus:outline-none"
        />

      {/* Floating Entity Detail Popover on Map Click */}
      {selectedEntity && (
        <div className="absolute bottom-12 left-4 z-[400] max-w-sm w-full bg-white rounded-2xl border border-slate-200 shadow-2xl p-4 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                selectedEntity.type === 'zone' ? 'bg-violet-100 text-violet-800' : 'bg-rose-100 text-rose-800'
              }`}>
                {selectedEntity.type === 'zone' ? 'Zone à risque' : 'Signalement citoyen'}
              </span>
              <h4 className="font-extrabold text-slate-900 text-sm mt-1">
                {selectedEntity.type === 'zone' 
                  ? (selectedEntity.data as ZoneARisque).name 
                  : (selectedEntity.data as Signalement).title}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setSelectedEntity(null)}
              className="text-slate-400 hover:text-slate-700 p-1 rounded-lg cursor-pointer text-xs"
            >
              ✕
            </button>
          </div>

          <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
            {selectedEntity.data.description}
          </p>

          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 flex items-center">
              <MapPin className="w-3.5 h-3.5 text-violet-600 mr-1" />
              {selectedEntity.type === 'zone' 
                ? (selectedEntity.data as ZoneARisque).commune 
                : (selectedEntity.data as Signalement).location}
            </span>

            <button
              type="button"
              onClick={() => {
                if (selectedEntity.type === 'zone') {
                  onSelectZone((selectedEntity.data as ZoneARisque).id);
                } else if (onSelectSignalement) {
                  onSelectSignalement((selectedEntity.data as Signalement).id);
                }
              }}
              className="px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer flex items-center space-x-1"
            >
              <span>Consulter</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Bottom Map Legend Bar */}
      <div className="bg-white/95 backdrop-blur-md px-4 py-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-3 z-[300]">
        <div className="flex items-center space-x-4">
          <span className="font-bold text-slate-900 text-[11px]">Légende :</span>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            <span className="text-slate-700 text-[11px] font-medium">Risque faible</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
            <span className="text-slate-700 text-[11px] font-medium">Risque moyen</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
            <span className="text-slate-700 text-[11px] font-medium">Risque élevé</span>
          </div>
          <div className="flex items-center space-x-1.5 border-l border-slate-200 pl-3">
            <span className="w-2.5 h-2.5 rounded-sm bg-violet-600 inline-block" />
            <span className="text-slate-700 text-[11px] font-medium">Signalements citoyens</span>
          </div>
        </div>

        <div className="text-[11px] text-slate-500 font-medium">
          Cliquez sur un repère pour afficher les détails
        </div>
      </div>
    </div>
  </div>
);
};

export default InteractiveZoneMap;
