/**
 * This script attaches listeners and loads required classes for handling user login
 */
window.addEventListener('load', () => {
    formElem = document.getElementById('login-form');
    usernameElem = document.getElementById('username');
    passwordElem = document.getElementById('password');

    function authenticate() {
        // TODO encode URI
        let params = `username=${usernameElem.value}&password=${encodeURIComponent(passwordElem.value)}`;

        let config = {
            method: 'POST',
            headers: { 'content-type': 'application/x-www-form-urlencoded' },
            body: params
        }

        fetch("../../backend/authentication/login.php", config)
            .then(response => response.text())
            .then(response => authenticationCallback(response))
            .catch(error => console.log("error: ", error));
    }

    /**
     * Callback method called once server responds with authentication status
     * @param $code
     */
    function authenticationCallback($code) {
        if ($code.slice(-5) === "VALID") {
            window.location.href = "./inbox.php";
        } else {
            console.log($code.slice(-5));
        }
    }

    formElem.addEventListener('submit', (event) => {
        event.preventDefault();
        authenticate();
    });
});