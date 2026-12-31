import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

// Molecule: a row of links to the parts of one thing (a pod, a circle, a site), under its name.
// items: [{label, href, current?, count?, countLabel?}]. Each is a link to its own address, so it can be bookmarked and
// opened in a new tab; that is why they are links with aria-current and not role="tab". When the row does not fit, as on
// a phone, it becomes one button that says where you are and opens the whole list: nothing scrolls sideways. Links to a
// part of the same page (#team) mark themselves.
// variant="secondary": a second row, under another one. Avoid more than one row where you can.
export class PWSectionTabs extends LitElement {
    static properties={items:{type:Array},label:{type:String},variant:{type:String,reflect:true},hash:{state:true},open:{state:true},compact:{type:Boolean,reflect:true}};
    constructor(){super();this.items=[];this.label="Sections";this.variant="primary";this.hash=location.hash;this.open=false;this.compact=innerWidth<640;this.needs=0;
        this.moved=()=>{this.hash=location.hash;};
        this.outside=event=>{if(this.open&&!event.composedPath().includes(this))this.open=false;};
        this.sizes=new ResizeObserver(()=>this.fit());}
    connectedCallback(){super.connectedCallback();window.addEventListener("hashchange",this.moved);document.addEventListener("click",this.outside);this.sizes.observe(this);}
    disconnectedCallback(){window.removeEventListener("hashchange",this.moved);document.removeEventListener("click",this.outside);this.sizes.disconnect();super.disconnectedCallback();}
    get currentIndex(){
        const given=this.items.findIndex(i=>i.current),anchors=this.items.map(i=>i.href?.startsWith("#")?i.href:null);
        if(!anchors.some(Boolean))return given;
        const at=anchors.indexOf(this.hash||null);
        return at>=0&&this.hash?at:given>=0?given:anchors.findIndex(Boolean);
    }
    // How wide the row wants to be is measured on the row itself, so it holds for any language and text size.
    fit(){
        const row=this.renderRoot?.querySelector("ul");
        if(!row||!this.styled||!this.clientWidth)return;
        row.classList.add("measure");this.needs=row.getBoundingClientRect().width;row.classList.remove("measure");
        this.compact=this.needs>this.clientWidth;
        if(!this.compact)this.open=false;
    }
    updated(changed){if(changed.has("items"))this.fit();}
    keys(event){if(event.key==="Escape"&&this.open){this.open=false;this.renderRoot.querySelector("button").focus();}}
    left(event){if(this.open&&event.relatedTarget&&!this.renderRoot.contains(event.relatedTarget))this.open=false;}
    count(t){return t.count?html`<span class="count" aria-hidden=${t.countLabel?"true":nothing}>${t.count}</span>${t.countLabel?html`<span class="sr">, ${t.countLabel}</span>`:nothing}`:nothing;}
    render(){const at=this.currentIndex,here=this.items[at];return html`<link rel="stylesheet" @load=${()=>{this.styled=true;this.fit();}} href=${styleUrl("molecules/section-tabs", new URL("./section-tabs.css", import.meta.url))}>
        <nav aria-label=${this.label} @keydown=${this.keys} @focusout=${this.left}>
            <button type="button" aria-expanded=${this.open} aria-controls="list" @click=${()=>{this.open=!this.open;}}><span class="text">${here?.label??this.label}</span>${here?this.count(here):nothing}<span class="chevron" aria-hidden="true"></span></button>
            <ul id="list" class=${this.open?"open":""}>${this.items.map((t,i)=>html`<li><a href=${t.href} @click=${()=>{this.open=false;}} aria-current=${i===at?(t.href?.startsWith("#")?"location":"page"):nothing}><span class="text">${t.label}</span>${this.count(t)}</a></li>`)}</ul></nav>`;}
}
customElements.define("pw-section-tabs",PWSectionTabs);
