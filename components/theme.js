import styles from './theme.module.css'

const themeScript = `(() => {
  const storageKey = 'theme';
  const root = document.documentElement;
  root.lang ||= 'en';
  let preference;
  try { preference = localStorage.getItem(storageKey) ?? localStorage.getItem('site-theme'); } catch {}
  const night = preference === 'night' ||
    (preference !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  root.dataset.theme = night ? 'night' : 'light';

  document.addEventListener('click', (event) => {
    if (!event.target.closest?.('#theme-toggle')) return;
    const theme = root.dataset.theme === 'night' ? 'light' : 'night';
    root.dataset.theme = theme;
    try { localStorage.setItem(storageKey, theme); } catch {}
  });
})();`

export default function Theme({ children }) {
  return (
    <>
      {/* Apply the saved theme before rendering any visible content. */}
      <script>{themeScript}</script>
      {children}
      <button type="button" id="theme-toggle" className={styles.toggle}>
        <span className={styles.moon}>
          <span aria-hidden="true">☾</span>
          <span className={styles.toggleLabel}>Switch to night mode</span>
        </span>
        <span className={styles.sun}>
          <span aria-hidden="true">☀</span>
          <span className={styles.toggleLabel}>Switch to light mode</span>
        </span>
      </button>
    </>
  )
}
