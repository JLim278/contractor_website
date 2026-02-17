import {LoadInbox} from "./LoadInbox.js";

/**
 * This script attaches necessary classes and events for managing the dashboard inbox 
 */
window.addEventListener('load', () => {
    let inboxGridElem = document.getElementById('inbox-grid');
    let inspectorElem = document.getElementById('inspector')

    let laodInbox = new LoadInbox(inboxGridElem, inspectorElem, () => {});
});