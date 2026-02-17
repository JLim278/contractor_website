import { FileUpload } from "./FileUpload.js";
import { RetrieveImages } from "./RetrieveImages.js";

/**
 * This script attaches required event listeners and loads required classes for loading portfolio images to the dashboard
 */
window.addEventListener('load', () => {
    const inputCardElem = document.getElementById('upload-card');
    const gridElem = document.getElementById('portfolio-grid');

    let retrieveImage = new RetrieveImages(gridElem);
    let fileUpload = new FileUpload(inputCardElem, () => {
        handleUploadCallback();
    });

    /**
     * Callback method called on successful upload
     */
    function handleUploadCallback() {
        let images = gridElem.querySelectorAll('div.img-card');
        images.forEach(image => {
            image.remove();
        });

        retrieveImage.updateImages();
    }
    // Close modal when user clicks on the close button
    document.getElementById('close-modal').addEventListener('click', () => {
        document.getElementById('image-modal').style.display = 'none';
    });

    // Close modal if user clicks anywhere outside the modal
    window.addEventListener('click', (event) => {
        const modal = document.getElementById('image-modal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});
