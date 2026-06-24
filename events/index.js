document.addEventListener('DOMContentLoaded', function() {
    const detailsBtn = document.getElementById('detailsBtn');
    const expandedContent = document.getElementById('expandedContent');
    const promoCard = document.getElementById('promoCard');
    const imageBlock = document.querySelector('.image_block');
    const textBlock = document.querySelector('.text_block');
    
    if (detailsBtn && expandedContent && promoCard) {
        detailsBtn.addEventListener('click', function() {
            // Добавляем класс для разворачивания
            promoCard.classList.add('expanded');
            
            // Показываем дополнительный контент
            setTimeout(() => {
                expandedContent.classList.add('active');
            }, 300);
        });
    }
    
    // Обработчик для кнопки "Свернуть"
    const collapseBtn = document.getElementById('collapseBtn');
    if (collapseBtn && expandedContent && promoCard) {
        collapseBtn.addEventListener('click', function() {
            // Скрываем дополнительный контент
            expandedContent.classList.remove('active');
            
            // Сворачиваем карточку
            setTimeout(() => {
                promoCard.classList.remove('expanded');
            }, 300);
        });
    }
});