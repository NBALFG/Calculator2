const display = document.getElementById('display');
const keys = document.getElementById('keys');

keys.addEventListener('click', function (event) {
    const target = event.target;
    if (target.tagName !== 'BUTTON') return;

    const value = target.getAttribute('data-value');
    const action = target.getAttribute('data-action');

    if (value !== null) {
        display.value += value;
        return;
    }
    if (action === 'clear') {
        display.value = '';
    } else if (action === 'equals') {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = 'Error';
        }
    }
});
