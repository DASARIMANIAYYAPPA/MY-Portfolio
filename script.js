const togglcon = document.querySelector('.toggle-icon');

togglcon.addEventListener('click', () => {
   
    togglcon.classList.toggle("fa-solid");
    togglcon.classList.toggle("fa-regular");
    document.body.classList.toggle("dark-mode");
});