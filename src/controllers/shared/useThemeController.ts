import { useEffect } from 'react';
import { useThemeModel } from '../../models/themeModel';

export function useThemeController() {
  const theme = useThemeModel((state) => state.theme);
  const toggleTheme = useThemeModel((state) => state.toggleTheme);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return { theme, toggleTheme };
}
