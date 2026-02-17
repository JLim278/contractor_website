import { LoadReviews } from "./LoadReviews.js";

/**
 * This script attaches required event listenersr and initializes required classes for displaying and handling review interactions on the dashboard
 */
window.addEventListener('load', () => {
    let reviewGridElem = document.getElementById('review-grid');
    let pullReviewsElem = document.getElementById('pull-reviews');

    let loadReviews = new LoadReviews(reviewGridElem, () => { });

    pullReviewsElem.addEventListener('click', () => {
        const url = '../../backend/reviews/update-reviews.php';
        console.log("Updated reviews");
        fetch(url)
            .then(response => response.text())
            .then(text => console.log(text))
    });
});