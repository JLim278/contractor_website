/**
 * This class handles image upload to the database
 */
export class FileUpload {
    constructor(inputCardElem, uploadCallback) {
        this.inputCardElem = inputCardElem;
        this.uploadCallback = uploadCallback;

        this.fileInputElem = this.createFileInputElem();
        this.attachEventListeners();
    }

    /**
     * Attach all required event listeners to the following elements:
     * - fileInputElem
     * - inputCardElem
     */
    attachEventListeners() {
        this.inputCardElem.addEventListener('click', () => {
            this.fileInputElem.click();
        });

        this.fileInputElem.addEventListener('change', (event) => {
            this.handleInput(event);
        });

        this.inputCardElem.addEventListener('drop', (event) => {
            this.handleDrop(event);
        });

        this.inputCardElem.addEventListener('dragover', (event) => {
            event.preventDefault();
        })

        console.log("attached event listeners");
    }

    /**
     * Creates the file input element required for drag and drop
     * @returns {HTMLInputElement}
     */
    createFileInputElem() {
        const fileInputElem = document.createElement('input');
        fileInputElem.type = 'file';
        fileInputElem.accept = 'image/*';
        fileInputElem.style.display = 'none';
        document.body.append(fileInputElem);

        return fileInputElem;
    }

    /**
     * Handles file upload event
     * @param event
     */
    handleInput(event) {
        const file = event.target.files[0];
        if (file) {
            this.handleImage(file);
        }
    }

    //TODO implement for animation
    handleDragOver() { }

    //TODO implement for animation
    handleDragLeave() { }

    /**
     * Handles file upload event on file drop
     * @param event
     */
    handleDrop(event) {
        event.preventDefault();

        let files = Array.from(event.dataTransfer.files);
        files.forEach(file => {
            if (file) {
                this.handleImage(file);
            }
        });
    }

    /**
     * Handles image upload
     * @param file
     */
    handleImage(file) {
        new Compressor(file, {
            quality: 0.8,  // Set the compression quality (0-1)
            maxWidth: 800, // Set max width for the image (optional)
            maxHeight: 600, // Set max height for the image (optional)
            success: (result) => {
                // Create FormData with the compressed file
                const formData = new FormData();
                formData.append('file', result);

                // Send the compressed image to the backend
                let config = {
                    method: 'POST',
                    body: formData
                }

                console.log("Sent req");

                fetch("../../backend/portfolio/upload_image.php", config)  // Use your upload endpoint
                    .then(response => response.text())
                    .then(response => this.checkUploadStatus(response));
            },
            error(err) {
                console.error("Compression Error:", err);
            }
        });
    }

    /**
     * Checks status of upload and triggers callback if upload was successful
     * @param code Status code of upload
     */
    checkUploadStatus(code) {
        if (code !== "OK") {
            console.log(code);
        } else {
            if (this.uploadCallback) {
                this.uploadCallback();
            }
        }
    }
}