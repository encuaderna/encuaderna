import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";
import useAppPreferences from "@/hooks/useAppPreferences";

export default function Layout() {
  const { prefs } = useAppPreferences();
  const { dyslexicFont, focusMode, highContrast, textScale } = prefs;

  const layoutStyle = {
    fontFamily: dyslexicFont ? "'OpenDyslexic', sans-serif" : 'inherit',
    filter: highContrast ? "contrast(1.5) saturate(0.8)" : 'none',
    fontSize: `${textScale}rem`,
  };

  return (
    <div className="min-h-screen bg-background font-body flex flex-col" style={layoutStyle}>
      <AppHeader />
      <main className={`max-w-5xl mx-auto px-4 sm:px-6 py-8 flex-1 ${focusMode ? 'opacity-95' : ''}`}>
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
}