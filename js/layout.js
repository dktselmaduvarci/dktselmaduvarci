// Tüm sayfalarda ve file:// önizlemelerinde aynı menüyü kullan.
(() => {
    const onHome = document.body.id === 'homepage';
    const root = onHome ? '' : '../';
    const home = onHome ? '' : '../index.html';
    const whatsapp = 'https://wa.me/message/TFVLZ76KU4Y5K1';
    const instagram = 'https://www.instagram.com/dktselmaduvarci/';
    const maps = 'https://www.google.com/maps?q=Dkt.Selma+Duvarc%C4%B1,+Dil+ve+Konu%C5%9Fma+Terapisti';
    const external = 'target="_blank" rel="noopener noreferrer"';
    const phone = '<a href="tel:+905308732546">+90 530 873 25 46</a>';

    document.getElementById('site-header').innerHTML = `
        <div class="top-bar">
            <div class="container">
                <a href="${maps}" ${external}><i class="fas fa-location-dot"></i> Şişli, İstanbul</a>
                <span><i class="fas fa-phone"></i> ${phone}</span>
                <a href="${instagram}" ${external}><i class="fab fa-instagram"></i> dktselmaduvarci</a>
            </div>
        </div>
        <header>
            <nav class="container" aria-label="Ana menü">
                <a class="logo" href="${home || '#homepage'}" aria-label="Selma Duvarcı, Dil ve Konuşma Terapisti • Ana sayfa">
                    <img src="${root}assets/konusma.svg" alt="" width="42" height="42">
                    <span>Selma Duvarcı<small>Dil ve Konuşma Terapisti</small></span>
                </a>
                <button class="menu-toggle" type="button" aria-label="Menü" aria-controls="menu" aria-expanded="false">
                    <span></span><span></span><span></span>
                </button>
                <ul class="nav-links" id="menu">
                    <li><a href="${home}#hizmetlerimiz">Hizmetler</a></li>
                    <li><a href="${home}#terapi-yontemleri">Terapi Yöntemleri</a></li>
                    <li><a href="${root}pages/online-terapi.html">Online Terapi</a></li>
                    <li><a href="${home}#hakkimda">Hakkımda</a></li>
                    <li><a href="${home}#sertifikalar">Sertifikalar</a></li>
                    <li><a href="${home}#blog">Blog</a></li>
                    <li><a href="#iletisim">İletişim</a></li>
                </ul>
                <a href="${whatsapp}" class="btn-randevu" ${external}>
                    <i class="fab fa-whatsapp"></i> Randevu Al
                </a>
            </nav>
        </header>`;

    document.getElementById('site-contact').innerHTML = `
        <section class="contact-section" id="iletisim">
            <div class="container contact-grid">
                <div>
                    <span class="section-title">İletişim</span>
                    <h2>Konum ve randevu</h2>
                    <p>Görüşmeler randevuyla yapılır. Uygun gün ve saatleri öğrenmek için bana ulaşabilirsiniz.</p>
                    <ul class="contact-list">
                        <li><i class="fas fa-location-dot"></i><a href="${maps}" ${external}>Şişli, İstanbul · Haritada aç</a></li>
                        <li><i class="fas fa-phone"></i>${phone}</li>
                        <li><i class="fas fa-envelope"></i><a href="mailto:dktselmaduvarci@gmail.com">dktselmaduvarci@gmail.com</a></li>
                    </ul>
                    <div class="contact-social-buttons">
                        <a href="${whatsapp}" ${external} class="btn-whatsapp"><i class="fab fa-whatsapp"></i> WhatsApp</a>
                        <a href="${instagram}" ${external} class="text-link"><i class="fab fa-instagram"></i> Instagram</a>
                    </div>
                </div>
                <iframe class="map-frame" title="Selma Duvarcı, Şişli konumu" src="${maps}&amp;output=embed"
                    loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
        </section>`;

    document.getElementById('site-footer').innerHTML = `
        <footer>
            <div class="container">
                <small>© ${new Date().getFullYear()} Dkt. Selma Duvarcı. Tüm hakları saklıdır.</small>
                <a href="${home}#sss">Sıkça sorulan sorular</a>
                <a href="#main-content">Yukarı dön ↑</a>
            </div>
        </footer>
        <div class="floating-social">
            <a href="${whatsapp}" ${external} aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
            <a href="${instagram}" ${external} aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="${maps}" ${external} aria-label="Google Haritalar"><i class="fas fa-location-dot"></i></a>
        </div>`;

    const menu = document.getElementById('menu');
    const toggle = document.querySelector('.menu-toggle');
    function setMenu(open) {
        toggle.setAttribute('aria-expanded', String(open));
        menu.classList.toggle('active', open);
    }
    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
    document.addEventListener('click', event => {
        if (!toggle.contains(event.target)) setMenu(false);
        // Yalnızca tıklama sinyali. URL, kişisel bilgi veya randevu sonucu içermez.
        const link = event.target.closest('a[href^="https://wa.me/"]');
        if (link) {
            const placement = link.closest('header') ? 'header'
                : link.closest('.floating-social') ? 'floating'
                : link.closest('#iletisim') ? 'contact' : 'content';
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({ event: 'whatsapp_click', placement });
        }
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.classList.contains('active')) {
            setMenu(false);
            toggle.focus();
        }
    });
    document.addEventListener('focusin', event => {
        if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
    window.matchMedia('(max-width: 1120px)').addEventListener('change', () => setMenu(false));

    const links = [...menu.querySelectorAll('a')];
    const sections = links.filter(a => a.getAttribute('href').startsWith('#'))
        .map(a => document.querySelector(a.hash));
    const page = document.querySelector('.service-detail') ? '#hizmetlerimiz'
        : document.querySelector('.technique-detail') ? '#terapi-yontemleri'
        : document.querySelector('.blog-post') ? '#blog'
        : document.querySelector('.online-services') ? 'online-terapi.html' : null;
    const header = document.getElementById('site-header');
    let previous;
    function highlight() {
        const top = header.offsetHeight + 24;
        const active = sections.find(s => {
            const rect = s.getBoundingClientRect();
            return rect.top <= top && rect.bottom > top;
        });
        const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
        const current = bottom ? '#iletisim' : active ? '#' + active.id : page;
        if (current === previous) return;
        previous = current;
        for (const link of links) {
            if (current && link.getAttribute('href').endsWith(current)) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        }
    }
    window.addEventListener('scroll', highlight, { passive: true });
    window.addEventListener('resize', highlight);
    highlight();
})();
