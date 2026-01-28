document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        
        this.style.color = '#d4a017';
        setTimeout(() => {
            if (!window.location.hash.includes(this.getAttribute('href'))) {
                this.style.color = 'white';
            }
        }, 1000);
    });
});