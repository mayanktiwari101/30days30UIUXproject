const searchIcon = document.getElementById('searchIcon');
const searchInput = document.getElementById('searchInput');

searchIcon.addEventListener('click', () => {
    searchInput.classList.toggle('active-search');

    if (searchInput.classList.contains('active-search')) {
        searchInput.focus();
    }
});