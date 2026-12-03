class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <header>
            <h1>vermindarcie</h1>
            <nav>
                <p>
                    <a href="index.html" class="button">home</a>
                    <a href="about.html" class="button">about</a>
                    <a href="socials.html" class="button">socials</a>
                    <a href="comms.html" class="button">comms</a>
                    <a href="gallery.html" class="button">gallery</a>
                </p>
            </nav>
        </header>
        `;
    }
}
customElements.define('site-header', SiteHeader);
