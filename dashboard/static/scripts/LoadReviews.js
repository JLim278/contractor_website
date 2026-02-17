/**
 * This class loads reviews from the database into the dashboard
 */
export class LoadReviews {
    constructor(parentElem, changeCallback) {
        this.parentElem = parentElem;
        this.changeCallback = changeCallback;

        this.selectedCount = 0;

        this.updateReviews();
    }

    /**
     * Populates dashboard with reviews when called
     */
    updateReviews() {
        let url = '../../backend/reviews/fetch-reviews.php';

        fetch(url)
            .then(response => response.json())
            .then(response => this.populateReviewsCallback(response))
    }

    /**
     * Callback called on fetch response for handling form JSON data
     * @param jsonData JSON containing form data
     */
    populateReviewsCallback(jsonData) {
        this.parentElem.innerHTML = '';

        // User Info
        jsonData.forEach(review => {

            let reviewCardElem = document.createElement('div');
            reviewCardElem.className = (review.selected ? 'review-card pane selected' : 'review-card pane');

            let userInfoElem = `
                <div class="user-info">
                    <img src="../static/images/person.jpg">
                    <div class="user-name">
                        <h3>${review.author_name}</h3>
                        <p>${this.shortenDate(review.date)}</p>
                    </div>
                </div>`;

            // Stars
            let starsElem = document.createElement('div');
            starsElem.className = 'review-stars';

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

            //Attaching listeners
            reviewCardElem.addEventListener("click", () => {
                this.handleClickEvent(review.author_UUID, review.selected);
            });

            this.parentElem.appendChild(reviewCardElem);
        });
    }

    /**
     * This method returns a shortened date
     * @param dateTimeStr Date to shorten
     * @returns {string} Shortened date
     */
    shortenDate(dateTimeStr) {
        let date = new Date(dateTimeStr);
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        return `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
    }

    /**
     * This method handles the click event for each review, toggling their selected state in the database
     * @param authorUUID UUID of the review's author
     * @param isSelected Selected state of review
     */
    handleClickEvent(authorUUID, isSelected) {
        // Update in database
        let params = `authorUUID=${authorUUID}&selected=${!isSelected}`;

        let config = {
            method: 'POST',
            headers: {'content-type': 'application/x-www-form-urlencoded'},
            body: params
        }

        fetch("../../backend/reviews/set-review-selected-state.php", config)
            .then(response => response.text())
            .then(response => this.checkSuccessCallback(response))
            .then(() => this.updateReviews())
    }

    checkSuccessCallback(code) {
        if (code!== "OK") {
            console.log(code)
        }
    }
}