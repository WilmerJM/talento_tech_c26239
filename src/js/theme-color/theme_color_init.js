function initThemeColor() {
    const savedThemeColor = localStorage.getItem('theme-color');

    const dark = savedThemeColor
        ? savedThemeColor === 'dark'
        : window.matchMedia('(prefers-color-scheme: dark)').matches;

    document.documentElement.classList.toggle('dark', dark);
}
initThemeColor();