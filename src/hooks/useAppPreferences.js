import { useState, useEffect } from "react";

const PREFERENCES_KEY = "bookbinder_prefs";

const DEFAULT_PREFS = {
  dyslexicFont: false,
  focusMode: false,
  highContrast: false,
  textScale: 1,
  welcomeShown: false,
  onboardingShown: false,
};

export default function useAppPreferences() {
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(PREFERENCES_KEY);
      if (saved) {
        setPrefs(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Error loading preferences:", e);
    }
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever prefs change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(PREFERENCES_KEY, JSON.stringify(prefs));
    }
  }, [prefs, isLoading]);

  const toggle = (key) => {
    setPrefs((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const update = (key, value) => {
    setPrefs((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const reset = () => {
    setPrefs(DEFAULT_PREFS);
  };

  return {
    prefs,
    toggle,
    update,
    reset,
    isLoading,
  };
}