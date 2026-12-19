import { LitElement, html, nothing } from "lit";
import { styleUrl } from "../../styles.js";

export class PWAvatar extends LitElement {
    static properties = { size:{type:String,reflect:true},variant:{type:String,reflect:true},initials:{type:String},src:{type:String},label:{type:String},_failed:{state:true} };
    constructor() { super(); this.size="small";this.variant="placeholder";this.initials="";this.src="";this.label="";this._failed=false; }
    willUpdate(changed) { if(changed.has("src")) this._failed=false; }
    render() { const photo=this.variant==="photo"&&this.src&&!this._failed;const initials=this.variant==="initials"&&this.initials; return html`<link rel="stylesheet" href=${styleUrl("atoms/avatar", new URL("./avatar.css", import.meta.url))}>${photo?html`<img class="avatar photo" src=${this.src} alt=${this.label||"Profile photo"} @error=${()=>{this._failed=true;}}>`:html`<span class="avatar ${initials?"initials":"placeholder"}" role="img" aria-label=${this.label||(initials?this.initials:"No profile photo")}>${initials?this.initials:nothing}</span>`}`; }
}
customElements.define("pw-avatar", PWAvatar);
