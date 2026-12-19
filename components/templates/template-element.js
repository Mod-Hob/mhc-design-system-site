import { installStylesheet } from "../atoms/native-control/styles.js";

// A template only arranges what a page puts inside it. Its content stays in the page itself (no shadow root), so the
// page's landmarks, headings, forms and CSS keep working, and the layout still holds if scripts are off.
// A page should also link the template's stylesheet in its <head>, so the layout is there on the first paint; this adds
// the link only when it's missing.
export class TemplateElement extends HTMLElement {
    connectedCallback() { installStylesheet(this, this.constructor.stylesheet); }
}
