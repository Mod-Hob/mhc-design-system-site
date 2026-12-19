import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import "../../atoms/word-pill/word-pill.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";
export class PWArticlePreviewCard extends LitElement {
    static properties={theme:{type:String,reflect:true},title:{type:String},pattern:{type:String},duration:{type:String},byline:{type:String},src:{type:String},alt:{type:String},href:{type:String},target:{type:String}};
    constructor(){super();this.theme="light";this.title="Story title";this.pattern="Plot Pattern";this.duration="15 min";this.byline="";this.src="";this.alt="";this.href="";}
    emit(action,detail={}){this.dispatchEvent(new CustomEvent("pw-action",{detail:{action,...detail},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/article-preview-card", new URL("./article-preview-card.css", import.meta.url))}><article><div class="media">${this.src?html`<img src=${this.src} alt=${this.alt}>`:html`<pw-icon name="media/Image.svg" size="large"></pw-icon>`}</div><h2>${this.title}</h2><div class="pills"><pw-word-pill variant="character" size="large">${this.pattern}</pw-word-pill><pw-word-pill variant="character" size="large">${this.duration}</pw-word-pill></div><p>${this.byline}</p><p><slot></slot></p><pw-button variant="secondary" .href=${this.href||null} .target=${this.target??"_blank"} @click=${()=>this.emit("read")}>Read on Substack</pw-button></article>`;}
}
customElements.define("pw-article-preview-card",PWArticlePreviewCard);
