import { LitElement, html } from "lit";
import { styleUrl } from "../../styles.js";

// A round-cornered card with a border (modhob.ca's bubbles). tone="bright" for the lighter fill; centre for a lone card.
// Its heading and words are the page's own, in the default slot.
export class PWBubbleCard extends LitElement {
    static properties = { tone: { type: String, reflect: true }, centre: { type: Boolean, reflect: true } };
    constructor() { super(); this.tone = "plain"; this.centre = false; }
    render() {
        return html`<link rel="stylesheet" href=${styleUrl("molecules/bubble-card", new URL("./bubble-card.css", import.meta.url))}>
            <div class="bubble" part="bubble"><slot></slot></div>`;
    }
}
customElements.define("pw-bubble-card", PWBubbleCard);
