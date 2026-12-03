class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <header>
            <h1>vermindarcie</h1>
            <nav>
                <p>
                    <a href="index" class="button">home</a>
                    <a href="about" class="button">about</a>
                    <a href="socials" class="button">socials</a>
                    <a href="comms" class="button">comms</a>
                    <a href="gallery" class="button">gallery</a>
                </p>
            </nav>
        </header>
        `;
    }
}
customElements.define('site-header', SiteHeader);
