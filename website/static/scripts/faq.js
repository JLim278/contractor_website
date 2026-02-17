window.addEventListener('load', ()=>{
  const questions = document.querySelectorAll('.faq-question');

questions.forEach(question => {
  question.addEventListener('click', () => {
    const answer = question.nextElementSibling;
    const isVisible = answer.style.display === 'block';

    // Hide all answers
    document.querySelectorAll('.faq-answer').forEach(ans => ans.style.display = 'none');

    // Toggle the selected answer
    answer.style.display = isVisible ? 'none' : 'block';
  });
});

})

