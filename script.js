document.getElementById('appointmentForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Предотвращаем перезагрузку страницы
    
    // Здесь в будущем можно настроить отправку данных на email или в Telegram
    alert('Спасибо! Ваш запрос принят. Наш администратор свяжется с вами в течение 10 минут для подтверждения записи.');
    
    this.reset(); // Очищаем форму
});
