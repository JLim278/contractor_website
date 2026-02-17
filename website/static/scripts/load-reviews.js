window.addEventListener('load', () => {
    let reviewCaruselElem = document.getElementById("reviews-carusel");

    // get reviews from db to display 
    function updateReviews() {
        let url = '../../backend/reviews/fetch-reviews.php';

        fetch(url)
            .then(response => response.json())
            .then(response => populateReviewsCallback(response));
    }

    // for each review create a review card and append it to the carusel
    // (wip)
    function populateReviewsCallback(jsonData) {
        reviewCaruselElem.innerHTML = '';

        // User Info
        jsonData.forEach(review => {
            if (review.selected) {

                let reviewCardElem = document.createElement('div');
                reviewCardElem.className = 'review-card';

                let userInfoElem = `
                    <div class="user-info">
                        <img src="../static/images/person.jpg">
                        <div class="user-name">
                            <h3>${review.author_name}</h3>
                            <p>${shortenDate(review.date)}</p>
                        </div>
                    </div>`;

                // Stars
                let starsElem = document.createElement('div');
                starsElem.className = 'review-stars';

                //TODO to int?
                for (let i = 0; i < review.rating; i++) {
                    let star = document.createElement('p');
                    star.innerHTML = '★';

                    starsElem.appendChild(star);
                }

                // Text
                let reviewTextElem = document.createElement('p');
                reviewTextElem.innerHTML = review.text;

                // Building card
                reviewCardElem.innerHTML = userInfoElem;
                //reviewCardElem.appendChild(userInfoElem);
                reviewCardElem.appendChild(starsElem);
                reviewCardElem.appendChild(reviewTextElem);

                reviewCaruselElem.appendChild(reviewCardElem);
            }
        });
    }

    function shortenDate(dateTimeStr) {
        let date = new Date(dateTimeStr);
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        return `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
    }

    updateReviews();
});