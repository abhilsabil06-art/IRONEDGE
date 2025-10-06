(function(){
    const year = document.getElementById('year');
    if(year){ year.textContent = new Date().getFullYear(); }

    // Shop filters
    const tags = document.querySelectorAll('.tag');
    const grid = document.getElementById('shop-grid');
    if(tags.length && grid){
        tags.forEach(tag => tag.addEventListener('click', () => {
            const filter = tag.getAttribute('data-filter');
            document.querySelectorAll('.tag').forEach(t => t.classList.remove('is-active'));
            tag.classList.add('is-active');
            grid.querySelectorAll('.product-card').forEach(card => {
                const match = filter === 'all' || card.getAttribute('data-category') === filter;
                card.style.display = match ? '' : 'none';
            });
        }));
    }

    // Scroll reveal
    const faders = document.querySelectorAll('.fade-on-scroll');
    if('IntersectionObserver' in window){
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('is-visible'); io.unobserve(e.target); } });
        }, { threshold: .15 });
        faders.forEach(el => io.observe(el));
    } else {
        faders.forEach(el => el.classList.add('is-visible'));
    }

    // Contact form basic validation + fake submit
    const form = document.getElementById('join-form');
    if(form){
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const errName = document.getElementById('err-name');
        const errEmail = document.getElementById('err-email');
        const success = document.getElementById('form-success');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;
            errName.textContent = '';
            errEmail.textContent = '';
            if(!name.value.trim()){ errName.textContent = 'Please enter your name.'; valid = false; }
            if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){ errEmail.textContent = 'Enter a valid email.'; valid = false; }
            if(!valid) return;
            setTimeout(() => {
                success.hidden = false;
                form.reset();
            }, 400);
        });
    }
})();


