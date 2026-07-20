import * as L from 'leaflet';

export type RcWmsLayerConfig = {
  id: string;
  label: string;
  layerName: string;
  styles?: string;
};

export type RcMarker = {
  lat: number;
  lng: number;
  tooltip?: string;
  popup?: string;
  iconUrl?: string;
  iconSize?: [number, number];
  iconAnchor?: [number, number];
  popupAnchor?: [number, number];
  data?: unknown;
};

export interface MapProperties {
  center?: L.LatLngExpression;
  zoom?: number;
  markers?: RcMarker[];
  minZoom?: number;
  maxZoom?: number;
  tileUrl?: string;
  tileOptions?: Partial<L.TileLayerOptions>;
  dragging?: boolean;
  scrollWheelZoom?: boolean;
  doubleClickZoom?: boolean;
  touchZoom?: boolean;
  zoomControl?: boolean;
  height?: string;
  containerClass?: string | string[] | Set<string> | { [klass: string]: unknown };

  fitBounds?: L.LatLngBoundsExpression;
  fitToMarkers?: boolean;
  autoFitOnMarkersChange?: boolean;
  fitBoundsPadding?: [number, number];

  leafletAssetsBaseUrl?: string;

  onMapReady?: (map: L.Map) => void;
  onMapClick?: (event: Event) => void;
  onMoveEnd?: (event: Event) => void;

  showLayerControls?: boolean;
  availableLayers?: RcWmsLayerConfig[];
  onLayerChange?: (activeLayerId: string | null) => void;
}
