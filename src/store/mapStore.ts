import { create } from 'zustand';
import type { Map } from 'leaflet';
import { MapFeature, DrawingTool } from '../types';
import { SHAPE_LIMITS } from '../config/shapeLimits';

interface MapStore {
  // Features on the map
  features: MapFeature[];
  
  // Drawing state
  drawingTool: DrawingTool;
  isDrawing: boolean;
  tempFeature: MapFeature | null;
  
  // Map control (for location search)
  mapInstance: Map | null;
  setMapInstance: (map: Map | null) => void;
  
  // Feature selection and editing
  selectedFeatureId: string | null;
  setSelectedFeatureId: (id: string | null) => void;
  
  // History for undo/redo
  history: MapFeature[][];
  historyIndex: number;
  
  // Actions
  setDrawingTool: (tool: DrawingTool) => void;
  setIsDrawing: (isDrawing: boolean) => void;
  setTempFeature: (feature: MapFeature | null) => void;
  addFeature: (feature: MapFeature) => void;
  removeFeature: (id: string) => void;
  updateFeature: (id: string, feature: MapFeature) => void;
  clearAllFeatures: () => void;
  
  // History management
  saveToHistory: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  
  // Getters
  getFeaturesByType: (type: string) => MapFeature[];
  canAddFeature: (type: string) => { canAdd: boolean; reason?: string };
  getSelectedFeature: () => MapFeature | null;
}

export const useMapStore = create<MapStore>((set, get) => ({
  features: [],
  drawingTool: null,
  isDrawing: false,
  tempFeature: null,
  mapInstance: null,
  selectedFeatureId: null,
  history: [[]],
  historyIndex: 0,
  
  setMapInstance: (map) => set({ mapInstance: map }),
  
  setSelectedFeatureId: (id) => set({ selectedFeatureId: id }),

  setDrawingTool: (tool) => set({ drawingTool: tool }),
  
  setIsDrawing: (isDrawing) => set({ isDrawing }),
  
  setTempFeature: (feature) => set({ tempFeature: feature }),
  
  addFeature: (feature) => {
    const state = get();
    const newFeatures = [...state.features, feature];
    set({ features: newFeatures });
    get().saveToHistory();
  },
  
  removeFeature: (id) => {
    const state = get();
    const newFeatures = state.features.filter((f) => f.id !== id);
    set({ features: newFeatures, selectedFeatureId: state.selectedFeatureId === id ? null : state.selectedFeatureId });
    get().saveToHistory();
  },
  
  updateFeature: (id, updatedFeature) => {
    const state = get();
    const newFeatures = state.features.map((f) =>
      f.id === id ? updatedFeature : f
    );
    set({ features: newFeatures });
    get().saveToHistory();
  },
  
  clearAllFeatures: () => {
    set({ features: [], selectedFeatureId: null });
    get().saveToHistory();
  },
  
  saveToHistory: () => {
    const state = get();
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push([...state.features]);
    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },
  
  undo: () => {
    const state = get();
    if (state.historyIndex > 0) {
      const newIndex = state.historyIndex - 1;
      set({
        features: [...state.history[newIndex]],
        historyIndex: newIndex,
        selectedFeatureId: null,
      });
    }
  },
  
  redo: () => {
    const state = get();
    if (state.historyIndex < state.history.length - 1) {
      const newIndex = state.historyIndex + 1;
      set({
        features: [...state.history[newIndex]],
        historyIndex: newIndex,
        selectedFeatureId: null,
      });
    }
  },
  
  canUndo: () => {
    const state = get();
    return state.historyIndex > 0;
  },
  
  canRedo: () => {
    const state = get();
    return state.historyIndex < state.history.length - 1;
  },
  
  getSelectedFeature: () => {
    const state = get();
    if (!state.selectedFeatureId) return null;
    return state.features.find((f) => f.id === state.selectedFeatureId) || null;
  },
  
  getFeaturesByType: (type) => {
    const state = get();
    return state.features.filter((f) => f.properties.type === type);
  },
  
  canAddFeature: (type) => {
    const state = get();
    const count = state.getFeaturesByType(type).length;
    const limit = SHAPE_LIMITS[type as keyof typeof SHAPE_LIMITS];
    
    if (limit && count >= limit) {
      return {
        canAdd: false,
        reason: `Maximum limit of ${limit} ${type}(s) reached`,
      };
    }
    
    return { canAdd: true };
  },
}));
