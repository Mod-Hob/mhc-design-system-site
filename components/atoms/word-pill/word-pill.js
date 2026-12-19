import { LitElement, html } from "lit";
import { styleUrl } from "../../styles.js";

/** A presentational story-word atom; selection and game behavior belong to its parent. */
export class PWWordPill extends LitElement {
    static properties = {
        variant: { type: String, reflect: true },
        size: { type: String, reflect: true }
    };

    constructor() {
        super();
        this.variant = "regular";
        this.size = "medium";
    }

    render() {
        return html`
            <link rel="stylesheet" href=${styleUrl("atoms/word-pill", new URL("./word-pill.css", import.meta.url))}>
            <span class="word-pill" part="pill"><slot></slot></span>
        `;
    }
}
customElements.define("pw-word-pill", PWWordPill);
