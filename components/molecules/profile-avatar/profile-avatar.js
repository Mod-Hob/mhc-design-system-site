import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

export class PWProfileAvatar extends LitElement {
    static properties={theme:{type:String,reflect:true},size:{type:String,reflect:true},src:{type:String},label:{type:String},disabled:{type:Boolean,reflect:true},_failed:{state:true}};
    constructor(){super();this.theme="light";this.size="desktop";this.src="";this.label="Edit profile photo";this.disabled=false;this._failed=false;}
    emit(action,detail={}){this.dispatchEvent(new CustomEvent("pw-action",{detail:{action,...detail},bubbles:true,composed:true}));}
    willUpdate(changed){if(changed.has("src"))this._failed=false;}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/profile-avatar", new URL("./profile-avatar.css", import.meta.url))}><button class="avatar" type="button" aria-label=${this.label} ?disabled=${this.disabled} @click=${()=>this.emit("edit-profile-photo")}>${this.src&&!this._failed?html`<img src=${this.src} alt="" @error=${()=>this._failed=true}>`:nothing}<span class="edit"><pw-icon name="actions/Edit.svg" size="small" color="var(--color-text-primary)"></pw-icon></span></button>`;}
}
customElements.define("pw-profile-avatar",PWProfileAvatar);
