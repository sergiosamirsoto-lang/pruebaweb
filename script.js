document.addEventListener('DOMContentLoaded', () => {
    // 1. Lógica de Pestañas
    const navButtons = document.querySelectorAll('.nav-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('overlay');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            tabContents.forEach(c => c.classList.remove('active'));
            document.getElementById(btn.getAttribute('data-target')).classList.add('active');
            if (window.innerWidth <= 900) closeMenu();
            window.scrollTo(0,0);
        });
    });

    function openMenu() { sidebar.classList.add('open'); overlay.classList.add('active'); }
    function closeMenu() { sidebar.classList.remove('open'); overlay.classList.remove('active'); }
    menuToggle.addEventListener('click', () => sidebar.classList.contains('open') ? closeMenu() : openMenu());
    overlay.addEventListener('click', closeMenu);

    // 2. Efecto 3D Tilt (Solo para Desktop)
    const cards = document.querySelectorAll('.js-tilt');
    
    if(window.innerWidth > 900) {
        cards.forEach(card => {
            if(card.classList.contains('locked')) return;
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -10;
                const rotateY = ((x - centerX) / centerX) * 10;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                card.style.transition = 'transform 0.5s ease';
            });

            card.addEventListener('mouseenter', () => {
                card.style.transition = 'none';
            });
        });
    }

    // 3. Dark Mode Toggle
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    // Check saved theme
    if(localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        if(document.documentElement.getAttribute('data-theme') === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            icon.classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
        }
    });

    // 4. Cursor Interactivo Glow
    const cursor = document.getElementById('cursorGlow');
    if(window.innerWidth > 900) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Agrandar el glow al pasar sobre elementos clickeables
        const interactables = document.querySelectorAll('button, a, .product-card:not(.locked)');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '600px';
                cursor.style.height = '600px';
                cursor.style.background = 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, rgba(0,0,0,0) 70%)'; // Cambia a rosado al hacer hover
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '400px';
                cursor.style.height = '400px';
                cursor.style.background = 'radial-gradient(circle, var(--glow-color) 0%, rgba(0,0,0,0) 60%)';
            });
        });
    }
});
