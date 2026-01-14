const btnMenu = document.querySelector('#alterarMenu');
const menu = document.querySelector('.menu');

btnMenu.addEventListener('click', () => {
    if(menu.style.display == 'flex'){
        menu.style.display = 'none'
    } else {
        menu.style.display = 'flex'

    }
});