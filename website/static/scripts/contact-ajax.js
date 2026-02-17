// File to handle the AJAX form submission for the contact form
window.addEventListener('load', () => {
    let form = document.getElementById('contactForm');
    let mBox = document.getElementById('message');
    let eBox = document.getElementById('email');
    let sBox = document.getElementById('submit');
    eBox.addEventListener('input', () => {
        // REGEX to check if the email is valid
        if (eBox.value.length > 0 && !eBox.value.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)) {
            eBox.style.borderColor = 'red';
            sBox.disabled = true;
        }
        else {
            eBox.style.borderColor = '';
            sBox.disabled = false;
        }
    })
    mBox.addEventListener('input', () => {
        // Dynamically change the height of the message box
        mBox.style.height = 'auto';
        mBox.style.height = mBox.scrollHeight + 'px';
        document.getElementById('charCount').innerText = 500 - mBox.value.length;
    })
    form.addEventListener('submit', function (event) {
        event.preventDefault(); // Prevent the default form submission

        // Create an object to hold the form data
        let formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: eBox.value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            subject: document.getElementById('subject').value,
            message: mBox.value
        };

        // send the form data to the server 
        let url = "../../backend/submit-form.php";

        // return the response and inform the user if the form was submitted successfully or not
        fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        })
            .then(response => response.text())
            .then(data => {
                let responseM = document.getElementById("responseMessage");
                if (responseM.innerText[0] !== 'Y') {
                    responseM.innerText = data;
                    responseM.style.color = 'green';
                }
                else {
                    responseM.innerText = 'Form has been submitted, please wait a few seconds';
                    responseM.style.color = 'red';
                    sBox.disabled = true;
                    setTimeout(() => {
                        sBox.disabled = false;
                    }, 1000)
                }
            })
            .catch(error => console.error("Error: ", error));
    });
})