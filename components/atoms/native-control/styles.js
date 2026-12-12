// Native light-DOM controls must be styled in their actual containing tree.
export function installStylesheet(element, href) {
    const root=element.getRootNode();
    const target=root.nodeType===9?root.head:root;
    if(!target?.querySelectorAll||!target.append)return;
    if(Array.from(target.querySelectorAll('link[rel="stylesheet"]')).some(l=>l.href===href))return;
    const link=element.ownerDocument.createElement("link");
    link.rel="stylesheet";link.href=href;target.append(link);
}
