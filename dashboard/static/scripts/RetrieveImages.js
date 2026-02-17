/**
 * This function loads portfolio images and handles dashboard interaction
 */
export class RetrieveImages {
    constructor(parentElem) {
        this.parentElem = parentElem;
        this.updateImages();
    }

    /**
     * Populates dashboard with portfolio images when called
     */
    updateImages() {
        let url = '../../backend/portfolio/get_images.php';

        fetch(url)
            .then(response => response.json())
            .then(response => this.populateImagesCallback(response));
    }


    /**
     * Callback method called on fetch response that handles image JSON data
     * @param jsonData
     */
    populateImagesCallback(jsonData) {
        jsonData.forEach(image => {
            const imgElem = document.createElement('img');
            imgElem.src = `data:image/jpeg;base64, ${image.image_data}`;
            imgElem.alt = image.file_name;  // alt text 

            const imgCardElem = document.createElement('div');
            imgCardElem.classList.add('img-card');
            imgCardElem.classList.add('pane');
            imgCardElem.setAttribute('data-id', image.id);
            imgCardElem.appendChild(imgElem);

            // Add click event to each image to open in a modal
            imgCardElem.addEventListener('click', () => {
                this.openModal(imgElem.src, image.file_name, image.id);  // Pass image ID to the modal
            });

            this.parentElem.appendChild(imgCardElem);
        });
    }

    openModal(imgSrc, caption, imageId) {
        // Set the image source to the modal's image element
        document.getElementById('modal-image').src = imgSrc;
        // Set the caption of the image
        document.getElementById('image-caption').textContent = caption;

        // Display the modal
        document.getElementById('image-modal').style.display = 'block';
        const deleteButton = document.getElementById('delete-image');
        deleteButton.onclick = () => {
            this.deleteImage(imageId);  // Pass image ID to delete function
        };
    }

    /**
     * This function handles deleting images
     * @param imageId
     */
    deleteImage(imageId) {
        // Send a DELETE request to the backend to delete the image
        const url = '../../backend/portfolio/delete_image.php';

        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id: imageId })  // Send image ID to the backend
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Remove image from the frontend after successful deletion
                    this.removeImageFromUI(imageId);
                    // Hide the modal
                    document.getElementById('image-modal').style.display = 'none';
                } else {
                    alert('Error deleting image');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Failed to delete the image.');
            });
    }

    // Remove image from the UI after deletion
    removeImageFromUI(imageId) {
        const images = this.parentElem.querySelectorAll('.img-card');
        images.forEach(imgCard => {
            const img = imgCard.querySelector('img');
            if (imgCard.getAttribute('data-id') === imageId.toString()) {
                imgCard.remove();
            }
        });
    }
}
