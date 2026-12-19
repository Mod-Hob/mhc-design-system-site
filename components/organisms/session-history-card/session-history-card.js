import { LitElement, html, nothing } from "lit";
import "../../atoms/avatar/avatar.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";

// Figma SessionHistoryCard: one Play & Ponder booking. status = confirmed | pending | cancelled | completed.
// Wide (row) when the card has room, stacked with a full-width button when narrow (container query).
// The action is either action-label + action-href (a link), or anything in slot="action" (e.g. a form).
export class PWSessionHistoryCard extends LitElement {
    static properties = {
        status:{type:String,reflect:true}, statusLabel:{type:String,attribute:"status-label"},
        host:{type:String}, hostLabel:{type:String,attribute:"host-label"}, hostPhoto:{type:String,attribute:"host-photo"},
        heading:{type:String}, meta:{type:String},
        reservationLabel:{type:String,attribute:"reservation-label"}, reservation:{type:String},
        costLabel:{type:String,attribute:"cost-label"}, cost:{type:String},
        actionLabel:{type:String,attribute:"action-label"}, actionHref:{type:String,attribute:"action-href"}
    };
    constructor(){ super(); this.status="confirmed"; this.statusLabel="Confirmed"; this.host=""; this.hostLabel=""; this.hostPhoto="";
        this.heading=""; this.meta=""; this.reservationLabel="Reservation"; this.reservation=""; this.costLabel="Total cost"; this.cost="";
        this.actionLabel=""; this.actionHref=""; }
    initials(){ return (this.host||"").split(/\s+/).map(w=>w[0]||"").join("").slice(0,2).toUpperCase(); }
    render(){
        const coin=html`<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"></circle><circle class="rim" cx="12" cy="12" r="7.5"></circle></svg>`;
        return html`<link rel="stylesheet" href=${styleUrl("organisms/session-history-card", new URL("./session-history-card.css", import.meta.url))}>
        <article>
            <div class="main">
                <p class="host"><pw-avatar size="small" variant=${this.hostPhoto?"photo":"initials"} src=${this.hostPhoto||nothing} initials=${this.initials()} label=${this.host}></pw-avatar>
                    <span>${this.hostLabel||this.host}</span><span class="status">${this.statusLabel}</span></p>
                <h3>${this.heading}</h3>
                ${this.meta?html`<p class="meta">${this.meta}</p>`:nothing}
            </div>
            <dl class="facts">
                ${this.reservation?html`<div><dt>${this.reservationLabel}</dt><dd>${this.reservation}</dd></div>`:nothing}
                ${this.cost?html`<div><dt>${this.costLabel}</dt><dd class="cost">${coin}${this.cost}</dd></div>`:nothing}
            </dl>
            <div class="action"><slot name="action">${this.actionLabel?html`<pw-button variant="secondary" href=${this.actionHref||nothing}>${this.actionLabel}</pw-button>`:nothing}</slot></div>
        </article>`;
    }
}
customElements.define("pw-session-history-card", PWSessionHistoryCard);
