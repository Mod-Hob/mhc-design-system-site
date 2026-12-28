import { LitElement, html } from "lit";
import { styleUrl } from "../../styles.js";

// A full-width band: a centred head (slot="head": heading and a line or two), then what the page puts in it.
// pale: on the card colour, to set one band apart from the next. Words stay in the page.
export class PWBand extends LitElement {
    static properties = { pale: { type: Boolean, reflect: true } };
    constructor() { super(); this.pale = false; }
    render() {
        return html`<link rel="stylesheet" href=${styleUrl("organisms/band", new URL("./band.css", import.meta.url))}>
            <div class="band" part="band"><div class="head" part="head"><slot name="head"></slot></div><div class="body"><slot></slot></div></div>`;
    }
}
customElements.define("pw-band", PWBand);
