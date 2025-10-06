const buttons = document.querySelectorAll('button:not(:disabled)');

buttons.forEach(button => {
    let clickCount = 0;

    button.addEventListener('click', function() {

        if (button.classList.contains('loading')) return;

        const originalText = button.textContent;

        button.classList.add('loading');
        button.textContent = 'Loading...';
        button.disabled = true;

        setTimeout(() => {
            button.classList.remove('loading');
            button.textContent = originalText;
            button.disabled = false;
        }, 2000);
    });
});