const closeBtn = document.getElementById('close-btn');
const subscribeBox = document.getElementById('subscribe-box');

closeBtn.addEventListener('click', () => {
    subscribeBox.classList.add('hidden');
});