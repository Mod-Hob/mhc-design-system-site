import { LitElement, html, nothing } from "lit";
import "../../atoms/button/button.js";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

export class PWProfileNav extends LitElement {
    static properties={theme:{type:String,reflect:true},size:{type:String,reflect:true},value:{type:String},items:{type:Array},label:{type:String}};
    constructor(){
        super();this.theme="light";this.size="auto";this.value="credits";this.label="Profile";
        this.items=[
            {value:"profile",label:"Profile",short:"Profile",icon:"user/AccountCircle.svg",mobileOnly:true},
            {value:"credits",label:"Credits & Plans",short:"Credits",icon:"setting/CreditCard.svg"},
            {value:"history",label:"Purchase History",short:"History",icon:"setting/Schedule.svg"},
            {value:"settings",label:"Settings",short:"Settings",icon:"setting/Settings.svg"}
        ];
    }
    select(item,event){
        if(item.disabled||event.defaultPrevented)return;
        // Preserve native link behavior including modified clicks.
        if(item.href)return;
        this.value=item.value;
        this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:true,composed:true}));
        this.dispatchEvent(new CustomEvent("pw-action",{detail:{action:"profile-navigation",value:this.value},bubbles:true,composed:true}));
    }
    compact(item){
        const current=item.value===this.value;
        const content=html`<pw-icon .name=${item.icon} color="currentColor"></pw-icon><span class="short">${item.short||item.label}</span>`;
        return item.href&&!item.disabled?html`<a class="compact-item" ?data-mobile-only=${item.mobileOnly} href=${item.href} aria-label=${item.label} aria-current=${current?"page":nothing}>${content}</a>`:
            html`<button class="compact-item" type="button" ?data-mobile-only=${item.mobileOnly} ?disabled=${item.disabled} aria-label=${item.label} aria-current=${current?"page":nothing} @click=${e=>this.select(item,e)}>${content}</button>`;
    }
    render(){return html`<link rel="stylesheet" href=${styleUrl("organisms/profile-nav", new URL("./profile-nav.css", import.meta.url))}>
        <nav aria-label=${this.label}>
            <div class="desktop">${this.items.filter(i=>!i.mobileOnly).map(item=>html`<pw-button variant="secondary" size="small" .href=${item.href||null} ?disabled=${item.disabled} ?current=${this.value===item.value}
                icon="navigation/ChevronLeft.svg" aria-label=${item.label} @click=${e=>this.select(item,e)}>${item.label}</pw-button>`)}</div>
            <div class="compact">${this.items.map(item=>this.compact(item))}</div>
        </nav>`;}
}
customElements.define("pw-profile-nav",PWProfileNav);
