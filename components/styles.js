// Lets each app style the shared components itself. The design system holds the behaviour; an app lists its own
// stylesheets in the page, before any component loads:
//
//   <script type="application/json" id="component-styles">
//     {"atoms/button": "/static/brand/atoms/button.css"}
//   </script>
//
// A component that is not in the list, or a page with no list, uses the wireframe stylesheet next to the component.
// Full addresses (not a folder) so apps can use hashed file names. See STYLES.md for each component's hooks.
let own;

function readList() {
    const list = document.getElementById("component-styles");
    if (!list) return {};
    try { return JSON.parse(list.textContent) || {}; }
    catch (error) { console.warn("component-styles is not valid JSON, so components use the wireframe.", error); return {}; }
}

export function styleUrl(name, wireframe) {
    own ??= readList();
    return Object.hasOwn(own, name) ? new URL(own[name], document.baseURI).href : wireframe.href;
}
