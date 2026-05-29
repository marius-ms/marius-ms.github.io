const navLink = document.getElementsByClassName('nav-link');
const navLinkMobile = document.getElementsByClassName('nav-link-mobile');
const navMobile = document.getElementsByClassName('nav-mobile')
const navOpen = document.getElementsByClassName('bi-list');
const navExit = document.getElementsByClassName('bi-x-lg');
const section = document.getElementsByTagName('section');
const onde = document.getElementsByClassName('onde');
const ondeBox = document.getElementsByClassName('ondebox');
const about = document.getElementById('about');
const wavesPlacement = function() {
    const aboutTop = about.getBoundingClientRect().top + window.scrollY;
    ondeBox[0].style.top = aboutTop - parseFloat(getComputedStyle(onde[0]).height) + 'px';
}

wavesPlacement();
window.addEventListener('resize', wavesPlacement);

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
    for (let i = 0; i < navLinkMobile.length; i++) {
        navLinkMobile[i].addEventListener('click', function(){
            navMobile[0].classList.remove('nav-mobile-on');
            const targetY = section[i+1].getBoundingClientRect().top + window.scrollY - 90;
            window.scrollTo({ top: targetY, behavior: 'smooth' });
        })
    }
    for (let i = 0; i < navLink.length; i++) {
        navLink[i].addEventListener('click', function(){
            const targetY = section[i+1].getBoundingClientRect().top + window.scrollY - 90;
            window.scrollTo({ top: targetY, behavior: 'smooth' });
        })
    }
}

menuAppearance();
pageNavigation();