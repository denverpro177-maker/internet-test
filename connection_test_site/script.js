document.addEventListener('DOMContentLoaded', () => {
    const checkButton = document.getElementById('checkButton');
    const statusMessage = document.getElementById('statusMessage');
    const iconContainer = document.querySelector('.icon-container');

    // Create HTML5 Audio API object
    const audio = new Audio('audio.mp3');
    audio.volume = 1.0; // Set volume to 100%

    checkButton.addEventListener('click', () => {
        // Reset states
        statusMessage.className = 'status-message';
        statusMessage.textContent = '';
        
        // Show loading state
        checkButton.disabled = true;
        checkButton.textContent = 'Проверка...';
        statusMessage.textContent = 'Воспроизведение тестового сигнала...';
        statusMessage.classList.add('show', 'loading');
        iconContainer.classList.add('loading-icon');

        // Play audio file
        audio.play()
            .then(() => {
                // Audio started successfully
                audio.onended = () => {
                    statusMessage.className = 'status-message show success';
                    statusMessage.textContent = 'Проверка успешно завершена!';
                    resetButton();
                };
            })
            .catch(error => {
                // Handling failure or block by browser policies
                console.error('Audio playback error:', error);
                statusMessage.className = 'status-message show error';
                statusMessage.textContent = 'Ошибка: не удалось воспроизвести аудиофайл.';
                resetButton();
            });
    });

    function resetButton() {
        checkButton.disabled = false;
        checkButton.textContent = 'Начать проверку';
        iconContainer.classList.remove('loading-icon');
    }
});
