import { LitElement, html, nothing } from "lit";
import { styleUrl } from "../../styles.js";

export class PWImageThumbnail extends LitElement {
    static properties = { src:{type:String},alt:{type:String},_failed:{state:true} };
    constructor() { super(); this.src="";this.alt="";this._failed=false; }
    willUpdate(changed) { if(changed.has("src")) this._failed=false; }
    render() { const shown=this.src&&!this._failed; return html`<link rel="stylesheet" href=${styleUrl("atoms/image-thumbnail", new URL("./image-thumbnail.css", import.meta.url))}><span class="thumbnail" role=${!shown&&this.alt?"img":nothing} aria-label=${!shown&&this.alt?this.alt:nothing}>${shown?html`<img src=${this.src} alt=${this.alt||""} @error=${()=>{this._failed=true;}}>`:nothing}</span>`; }
}
customElements.define("pw-image-thumbnail", PWImageThumbnail);
