import { LitElement, html } from "lit";
import { styleUrl } from "../../styles.js";

// A photo behind a veil, with the words on a panel in front (modhob.ca's photo bands). The page keeps its own <img> in
// slot="photo" (so it can be responsive and lazy) and its own words in the default slot, so search and translation see them.
// tall: the first band of a page. wide: a wider panel. open: no panel box, for a group of cards over the photo.
export class PWPhotoPanel extends LitElement {
    static properties = { tall: { type: Boolean, reflect: true }, wide: { type: Boolean, reflect: true }, open: { type: Boolean, reflect: true } };
    constructor() { super(); this.tall = false; this.wide = false; this.open = false; }
    render() {
        return html`<link rel="stylesheet" href=${styleUrl("organisms/photo-panel", new URL("./photo-panel.css", import.meta.url))}>
            <div class="photo" part="photo"><slot name="photo"></slot><div class="panel" part="panel"><slot></slot></div></div>`;
    }
}
customElements.define("pw-photo-panel", PWPhotoPanel);
