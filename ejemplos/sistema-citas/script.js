// Lógica visual básica
document.querySelectorAll('.date-box').forEach(box => {
    box.addEventListener('click', () => {
        document.querySelector('.date-box.active').classList.remove('active');
        box.classList.add('active');
    });
});

document.querySelectorAll('.time-box').forEach(box => {
    if(box.classList.contains('booked')) return;
    box.addEventListener('click', () => {
        const active = document.querySelector('.time-box.active');
        if(active) active.classList.remove('active');
        box.classList.add('active');
    });
});

document.querySelector('.confirm-btn').addEventListener('click', (e) => {
    e.preventDefault();
    const btn = e.target;
    btn.innerHTML = '¡Cita Confirmada! ✅';
    btn.style.background = '#10b981';
    setTimeout(() => {
        btn.innerHTML = 'Confirmar y Agendar';
        btn.style.background = '#0f172a';
    }, 2000);
});
