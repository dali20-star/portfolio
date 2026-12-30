document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('contactFeedback');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nom = document.getElementById('nom').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!nom || !email || !message) {
            feedback.style.color = '#b91c1c';
            feedback.textContent = 'Veuillez remplir tous les champs obligatoires.';
            return;
        }

        feedback.style.color = '#15803d';
        feedback.textContent = `Merci ${nom} ! Votre message a bien été préparé (simulation côté client).`;
        form.reset();
    });
});
