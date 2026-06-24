// Открытие поп-апа
document.getElementById('money').addEventListener('click', () => {
    const overlay = document.querySelector('.overlay');
    overlay.style.display = 'flex';
    
    requestAnimationFrame(() => {
        overlay.classList.add('active');
        overlay.querySelector('.monetization').classList.add('active');
    });
});

// Закрытие по кнопке назад
document.getElementById('nazad').addEventListener('click', () => {
    const overlay = document.querySelector('.overlay');
    overlay.classList.remove('active');
    overlay.querySelector('.monetization').classList.remove('active');
    
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 400);
});

// Закрытие по клику на оверлей
document.querySelector('.overlay').addEventListener('click', (e) => {
    if(e.target === e.currentTarget){
        const overlay = e.currentTarget;
        overlay.classList.remove('active');
        overlay.querySelector('.monetization').classList.remove('active');
        
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 400);
    }
});

// Переключение табов оплаты
document.querySelectorAll('.vibar a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.vibar a').forEach(l => l.classList.remove('focus'));
        link.classList.add('focus');
    });
});