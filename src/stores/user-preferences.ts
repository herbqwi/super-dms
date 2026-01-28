import type { Locale } from "@/integrations/i18n/config";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ThemeMode = "light" | "dark" | "system";
export type FontSize = "small" | "medium" | "large";

interface AppearancePreferences {
  primaryColor: string;
  fontSize: FontSize;
  theme: ThemeMode;
  language: Locale;
  starredColors: string[];
}

export interface DirtyAppearanceFields {
  theme: boolean;
  language: boolean;
}

export interface ServerAppearancePreferences {
  primaryColor: string;
  fontSize: FontSize;
  theme: ThemeMode;
  language: Locale;
}

interface UserPreferencesState {
  appearance: AppearancePreferences;
  dirtyFields: DirtyAppearanceFields;
  setPrimaryColor: (color: string) => void;
  setFontSize: (size: FontSize) => void;
  setTheme: (theme: ThemeMode) => void;
  setLanguage: (language: Locale) => void;
  setAppearance: (appearance: Partial<AppearancePreferences>) => void;
  toggleStarredColor: (color: string) => void;
  updateStarredColor: (oldColor: string, newColor: string) => void;
  isColorStarred: (color: string) => boolean;
  setDirtyField: (field: keyof DirtyAppearanceFields, isDirty: boolean) => void;
  clearDirtyFields: () => void;
  syncFromServer: (serverPreferences: ServerAppearancePreferences) => void;
}

const STORAGE_KEY = "super-admin:user-preferences";

const DEFAULT_APPEARANCE: AppearancePreferences = {
  primaryColor: "#2e6acd",
  fontSize: "medium",
  theme: "light",
  language: "en",
  starredColors: [],
};

const DEFAULT_DIRTY_FIELDS: DirtyAppearanceFields = {
  theme: false,
  language: false,
};

export const useUserPreferencesStore = create<UserPreferencesState>()(
  persist(
    (set, get) => ({
      appearance: DEFAULT_APPEARANCE,
      dirtyFields: DEFAULT_DIRTY_FIELDS,
      setPrimaryColor: (primaryColor) =>
        set((state) => ({
          appearance: { ...state.appearance, primaryColor },
        })),
      setFontSize: (fontSize) =>
        set((state) => ({
          appearance: { ...state.appearance, fontSize },
        })),
      setTheme: (theme) =>
        set((state) => ({
          appearance: { ...state.appearance, theme },
        })),
      setLanguage: (language) =>
        set((state) => ({
          appearance: { ...state.appearance, language },
        })),
      setAppearance: (appearance) =>
        set((state) => ({
          appearance: { ...state.appearance, ...appearance },
        })),
      toggleStarredColor: (color) =>
        set((state) => {
          const normalizedColor = color.toLowerCase();
          const currentStarred = state.appearance.starredColors;
          const isStarred = currentStarred.some(
            (c) => c.toLowerCase() === normalizedColor,
          );
          const starredColors = isStarred
            ? currentStarred.filter((c) => c.toLowerCase() !== normalizedColor)
            : [...currentStarred, color];
          return {
            appearance: { ...state.appearance, starredColors },
          };
        }),
      updateStarredColor: (oldColor, newColor) =>
        set((state) => {
          const normalizedOldColor = oldColor.toLowerCase();
          const starredColors = state.appearance.starredColors.map((c) =>
            c.toLowerCase() === normalizedOldColor ? newColor : c,
          );
          return {
            appearance: { ...state.appearance, starredColors },
          };
        }),
      isColorStarred: (color): boolean => {
        const state = useUserPreferencesStore.getState();
        const normalizedColor = color.toLowerCase();
        return state.appearance.starredColors.some(
          (c: string) => c.toLowerCase() === normalizedColor,
        );
      },
      setDirtyField: (field, isDirty) =>
        set((state) => ({
          dirtyFields: { ...state.dirtyFields, [field]: isDirty },
        })),
      clearDirtyFields: () =>
        set(() => ({
          dirtyFields: DEFAULT_DIRTY_FIELDS,
        })),
      syncFromServer: (serverPreferences) => {
        const { dirtyFields, appearance } = get();
        const merged: Partial<AppearancePreferences> = {
          primaryColor: serverPreferences.primaryColor,
          fontSize: serverPreferences.fontSize,
          theme: dirtyFields.theme ? appearance.theme : serverPreferences.theme,
          language: dirtyFields.language
            ? appearance.language
            : serverPreferences.language,
        };
        set((state) => ({
          appearance: { ...state.appearance, ...merged },
          dirtyFields: DEFAULT_DIRTY_FIELDS,
        }));
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        appearance: state.appearance,
        dirtyFields: state.dirtyFields,
      }),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as
          | Partial<UserPreferencesState>
          | undefined;
        return {
          ...currentState,
          appearance: {
            ...DEFAULT_APPEARANCE,
            ...persisted?.appearance,
          },
          dirtyFields: {
            ...DEFAULT_DIRTY_FIELDS,
            ...persisted?.dirtyFields,
          },
        };
      },
    },
  ),
);
