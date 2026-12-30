document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('quizForm');
    const resultDiv = document.getElementById('quizResult');

    const answers = {
        q1: { correct: 'a', text: 'HyperText Markup Language' },
        q2: { correct: 'b', text: '<header>, <nav>, <main>, <footer>' },
        q3: { correct: 'c', text: 'color' },
        q4: { correct: 'a', text: 'border-radius' },
        q5: { correct: 'b', text: 'JavaScript' },
        q6: { correct: 'c', text: 'document.getElementById()' },
        q7: { correct: 'a', text: 'SELECT' },
        q8: { correct: 'b', text: '<a>' },
        q9: { correct: 'c', text: 'alt' },
        q10: { correct: 'a', text: 'display: flex;' }
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let score = 0;
        let detailsHTML = '<h3>Correction détaillée :</h3><ul>';

        for (let i = 1; i <= 10; i++) {
            const key = 'q' + i;
            const selected = form.querySelector(`input[name="${key}"]:checked`);
            const correctInfo = answers[key];

            if (selected && selected.value === correctInfo.correct) {
                score++;
                detailsHTML += `<li class="correct-ans">Question ${i} : Correct ! (${correctInfo.text})</li>`;
            } else {
                detailsHTML += `<li class="wrong-ans">Question ${i} : Incorrect. Réponse correcte : ${correctInfo.text}</li>`;
            }
        }
        detailsHTML += '</ul>';

        let appreciation = score >= 8 ? 'Excellent travail !' : score >= 5 ? 'Bon résultat, continuez ainsi !' : 'N\'hésitez pas à réviser un peu et réessayer.';
        resultDiv.innerHTML = `<h2>Votre score : ${score} / 10</h2><p><strong>${appreciation}</strong></p>${detailsHTML}`;
        resultDiv.style.display = 'block';
        resultDiv.scrollIntoView({ behavior: 'smooth' });
    });
});
