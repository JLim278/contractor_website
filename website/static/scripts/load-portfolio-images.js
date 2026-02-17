window.addEventListener("load", () => {
    let portfolioGridElem = document.getElementById("portfolio-grid");

    // get images from db to display 
    function updateImages() {
        let url = '../../backend/portfolio/get_images.php';

        fetch(url)
            .then(response => response.json())
            .then(response => populateImagesCallback(response))
    }

    // for each image create an image element and append it to the grid
    function populateImagesCallback(jsonData) {
        jsonData.forEach(imageData => {
            const imgElem = document.createElement("img");
            // currently only supports jpeg images
            imgElem.src = `data:image/jpeg;base64,${imageData.image_data}`;

            portfolioGridElem.appendChild(imgElem);
        });
    }
    updateImages();
});