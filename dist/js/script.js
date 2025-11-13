const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('nav-menu');

hamburger.addEventListener('click', function(){
    hamburger.classList.toggle('hamburger-active');
    navMenu.classList.toggle('hidden');
});

window.onscroll = function(){
    const header = this.document.querySelector('header');
    const fixedNav = header.offsetStop;

    if(window.pageXOffset > fixedNav){
        header.classList.add('navbar-fixed');
    }else{
        header.classList.remove('navbar-fixed');
    }
}