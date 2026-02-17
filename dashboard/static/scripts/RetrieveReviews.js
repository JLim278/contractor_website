/**
 * This class populates the dashboard with reviews and handles dashboard interaction
 */
export class RetrieveReviews {
    constructor(parentElem) {
        this.parentElem = parentElem;
    }

    /**
     * Populates dashboard with reviews
     */
    updateReviews() {
        let url = '../../backend/reviews/fetch-reviews.php';

        fetch(url)
            .then(response => response.json())
            .then(response => this.populateReviewsCallback(response))
    }

    /**
     * Callback method called on fetch response that handles review JSON data
     * @param jsonData JSON containing review data
     */
    populateReviewsCallback(jsonData) {
        jsonData.forEach(review => {
            const reviewElem
        });
    }
}