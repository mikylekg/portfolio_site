const menuIcon = document.querySelector('#menu-icon')
const navBar = document.querySelector('.navbar')
const contactBtn = document.querySelector('.btn-contact')
const targetSection = document.querySelector('#contact')

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x')
    navBar.classList.toggle('active')
}

contactBtn.addEventListener("click", (event) => {
    event.preventDefault()
    targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    })
}
)