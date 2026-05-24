const navLink = document.getElementsByClassName('nav-link');
const navMobile = document.getElementsByClassName('nav-mobile')
const navOpen = document.getElementsByClassName('bi-list');
const navExit = document.getElementsByClassName('bi-x-lg');

const menuAppearance = function(){
    navExit[0].addEventListener('click', function (){
        navMobile[0].classList.remove('nav-mobile-on');
    })
    navOpen[0].addEventListener('click', function (){
        console.log('xd')
        navMobile[0].classList.add('nav-mobile-on');
    })
}

const pageNavigation = function(){

}

menuAppearance();