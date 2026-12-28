import { LitElement, html } from "lit";
import { styleUrl } from "../../styles.js";

// One person: a round photo with a ring (slot="photo", the page's own <img>), then their name, role and words, which the
// page puts in the default slot so they stay in the page.
export class PWFounderCard extends LitElement {
    render() {
        return html`<link rel="stylesheet" href=${styleUrl("molecules/founder-card", new URL("./founder-card.css", import.meta.url))}>
            <div class="card" part="card"><slot name="photo"></slot><slot></slot></div>`;
    }
}
customElements.define("pw-founder-card", PWFounderCard);
