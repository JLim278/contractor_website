/**
 * This is responsible for loading and populating inbox content
 */
export class LoadInbox {
    constructor(parentElem, inspectorElem, updateCallback) {
        this.parentElem = parentElem;
        this.inspectorElem = inspectorElem;
        this.updateCallback = updateCallback;

        this.updateInbox();
    }

    /**
     * Populates inbox with form submissions when called
     */
    updateInbox() {
        let url = '../../backend/contact/fetch-contact-forms.php';

        fetch(url)
            .then(response => response.json())
            .then(response => this.populateReviewsCallback(response))
            .catch(error => console.log("error: ", error));
    }

    /**
     * callback called on fetch response for handling form JSON data
     * @param jsonData JSON containing form data
     */
    populateReviewsCallback(jsonData) {
        this.parentElem.innerHTML = '';

        jsonData.forEach(form => {
            let formCardElem = document.createElement('div')
            formCardElem.className = `form-card pane`;
            formCardElem.innerHTML = `
                <div class="left-align">
                    <h3>${form.first_name} ${form.last_name}</h3>
                    <p>${form.email}</p>
                </div>

                <div class="right-align">
                    <p>${form.date_added}</p> 
                </div>
            `;

            formCardElem.addEventListener('click', (event) => {
                this.formClickHandler(event, form);
            });

            this.parentElem.appendChild(formCardElem);

        })
    }

    /**
     * This function handles the click event for the form, populating the inspector element with the form data
     * @param event Event to handle
     * @param formData JSON Form Data
     */
    formClickHandler(event, formData) {
        // TODO use event to highlight form

        this.inspectorElem.innerHTML = `
            <div class="inline">
                <h2>${formData.first_name}</h2>
                <h2>${formData.last_name}</h2>
            </div>
                <h3>${formData.email}</h3>
                <h3>${formData.phone}</h3>
                <h3>${formData.subject}</h3>
                <p>${formData.message}</p>
            </div>
        `;
    }
}