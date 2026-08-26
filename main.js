const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const overlay = document.getElementById('overlay');
const sidebar = document.getElementById('sidebar')

function toggleMenu() {
    sidebar.classList.toggle('active');

    const active = overlay.classList.toggle('active');

    document.body.style.overflow = active ? 'hidden' : '';
}

menuBtn.addEventListener('click', toggleMenu);
closeBtn.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);