// Light/dark theme. The visitor's choice is stored in localStorage; without one the system setting
// applies and is followed when it changes. The inline script in src/app.html applies the same rule
// before the first paint, so the page never flashes the wrong theme.

export type Theme = 'light' | 'dark';

/** localStorage key, also read by the script in src/app.html. */
export const THEME_STORAGE_KEY = 'atlas-theme';

const systemQuery = '(prefers-color-scheme: dark)';

class ThemeState {
	current = $state<Theme>('light');
	#chosen = false;

	/** Reads what the inline script applied and starts following the system setting. */
	init() {
		const applied = document.documentElement.dataset.theme;
		this.current = applied === 'dark' ? 'dark' : 'light';
		this.#chosen = this.#stored() !== null;
		const media = matchMedia(systemQuery);
		const follow = () => {
			if (!this.#chosen) this.#apply(media.matches ? 'dark' : 'light');
		};
		media.addEventListener('change', follow);
		return () => media.removeEventListener('change', follow);
	}

	/** Switches to the other theme and remembers the choice. */
	toggle() {
		this.#chosen = true;
		const next: Theme = this.current === 'dark' ? 'light' : 'dark';
		try {
			localStorage.setItem(THEME_STORAGE_KEY, next);
		} catch {
			// private mode or storage disabled: the choice lasts for this page view
		}
		this.#apply(next);
	}

	#apply(theme: Theme) {
		this.current = theme;
		document.documentElement.dataset.theme = theme;
	}

	#stored(): Theme | null {
		try {
			const value = localStorage.getItem(THEME_STORAGE_KEY);
			return value === 'light' || value === 'dark' ? value : null;
		} catch {
			return null;
		}
	}
}

export const theme = new ThemeState();
