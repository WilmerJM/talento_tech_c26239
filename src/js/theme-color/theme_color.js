const theme_btn = document.querySelector('#theme-toggle');

theme_btn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme-color', isDark ? 'dark' : 'light');
}); 