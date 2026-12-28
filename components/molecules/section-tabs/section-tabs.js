import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

// Molecule: a row of links to the parts of one thing (a pod, a circle, a site), under its name.
// items: [{label, href, current?, count?, countLabel?}]. Each is a link to its own address, so it can be bookmarked and
// opened in a new tab; that is why they are links with aria-current and not role="tab". The row scrolls sideways when it
// does not fit, and the current one is brought into view. Links to a part of the same page (#team) mark themselves.
// variant="secondary": a second row, under another one. Avoid more than one row where you can.
export class PWSectionTabs extends LitElement {
    static properties={items:{type:Array},label:{type:String},variant:{type:String,reflect:true},hash:{state:true}};
    constructor(){super();this.items=[];this.label="Sections";this.variant="primary";this.hash=location.hash;this.moved=()=>{this.hash=location.hash;};}
    connectedCallback(){super.connectedCallback();window.addEventListener("hashchange",this.moved);}
    disconnectedCallback(){window.removeEventListener("hashchange",this.moved);super.disconnectedCallback();}
    get currentIndex(){
        const given=this.items.findIndex(i=>i.current),anchors=this.items.map(i=>i.href?.startsWith("#")?i.href:null);
        if(!anchors.some(Boolean))return given;
        const at=anchors.indexOf(this.hash||null);
        return at>=0&&this.hash?at:given>=0?given:anchors.findIndex(Boolean);
    }
    updated(){
        const row=this.renderRoot.querySelector("ul"),now=this.renderRoot.querySelector("a[aria-current]");
        // Only the row moves, never the page.
        if(row&&now)requestAnimationFrame(()=>{const r=row.getBoundingClientRect(),n=now.getBoundingClientRect();if(n.left<r.left||n.right>r.right)row.scrollLeft+=n.left-r.left-(r.width-n.width)/2;});
    }
    render(){const at=this.currentIndex;return html`<link rel="stylesheet" @load=${()=>this.updated()} href=${styleUrl("molecules/section-tabs", new URL("./section-tabs.css", import.meta.url))}>
        <nav aria-label=${this.label}><ul>${this.items.map((t,i)=>html`<li><a href=${t.href} aria-current=${i===at?(t.href?.startsWith("#")?"location":"page"):nothing}><span class="text">${t.label}</span>${t.count?html`<span class="count" aria-hidden=${t.countLabel?"true":nothing}>${t.count}</span>${t.countLabel?html`<span class="sr">, ${t.countLabel}</span>`:nothing}`:nothing}</a></li>`)}</ul></nav>`;}
}
customElements.define("pw-section-tabs",PWSectionTabs);
