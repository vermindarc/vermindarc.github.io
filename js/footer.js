class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <hr class="gradient">
        <footer>
            <footertext>2026. Vermin Darcie. All rights reserved.</footertext><br>
            <footertext>I acknowledge the Aboriginal people and Torres Strait Islander people as the Traditional Owners and custodians of the land that I (and this website) live on.</footertext>
        </footer>
        `;
    }
}
customElements.define('site-footer', SiteFooter);
