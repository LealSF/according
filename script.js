let accordingItem = document.querySelectorAll('.according');

accordingItem.forEach(item => {
    let toggle = item.querySelector('.main-topic');
    let content = item.querySelector('.content');
    let icon = item.querySelector('.main-topic .toggle svg');
    toggle.addEventListener('click', () => {
        icon.classList.toggle('active');
        content.classList.toggle('active');
    });
});