import { LitElement, html, nothing } from "lit";

export class PWQuoteCard extends LitElement {
    static properties = { attribution:{type:String},theme:{type:String,reflect:true} };
    constructor() { super(); this.attribution="";this.theme="light"; }

    render() { return html`<link rel="stylesheet" href=${new URL("./quote-card.css", import.meta.url).href}><figure><blockquote><slot></slot></blockquote>${this.attribution?html`<figcaption>${this.attribution}</figcaption>`:nothing}</figure>`; }
}
customElements.define("pw-quote-card", PWQuoteCard);
