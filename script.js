// Mobile menu
const toggle = document.querySelector('.toggle');
const menu = document.querySelector('.top nav');

function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Close' : 'Menu';
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
    }
});

// Contact form: send without leaving the page. Without JavaScript it posts normally.
const form = document.querySelector('#contact-form');

if (form) {
    const status = form.querySelector('.status');
    const button = form.querySelector('button');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        button.disabled = true;
        status.textContent = 'Sending…';
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(form)
            });
            const result = await response.json();
            if (!response.ok || !result.success) throw new Error(result.message);
            form.reset();
            status.textContent = 'Message sent. Thank you, I’ll reply by email.';
        } catch (error) {
            status.textContent = 'Your message wasn’t sent. Please email bhattarainischal2002@gmail.com instead.';
        }
        button.disabled = false;
    });
}
