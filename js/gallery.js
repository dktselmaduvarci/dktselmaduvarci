(() => {
    const track = document.getElementById('certTrack');
    const cards = [...track.querySelectorAll('.cert-card')];
    const dialog = document.getElementById('certModal');
    const image = document.getElementById('modalImage');
    const position = document.getElementById('certPosition');
    let current = 0;

    function move(direction) {
        if (track.scrollWidth <= track.clientWidth || cards.length < 2) return;
        const step = cards[1].offsetLeft - cards[0].offsetLeft;
        const last = track.scrollWidth - track.clientWidth;
        let target = track.scrollLeft + direction * step;
        if (direction > 0 && track.scrollLeft >= last - 1) target = 0;
        if (direction < 0 && track.scrollLeft <= 1) target = last;
        track.scrollTo({ left: target });
    }

    document.querySelector('.cert-nav.prev').addEventListener('click', () => move(-1));
    document.querySelector('.cert-nav.next').addEventListener('click', () => move(1));

    function show(index) {
        current = (index + cards.length) % cards.length;
        image.src = cards[current].dataset.full;
        image.alt = cards[current].querySelector('img').alt;
        position.textContent = `${current + 1} / ${cards.length}`;
    }

    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            show(index);
            dialog.showModal();
        });
    });

    document.getElementById('modalPrev').addEventListener('click', () => show(current - 1));
    document.getElementById('modalNext').addEventListener('click', () => show(current + 1));
    document.getElementById('modalClose').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    });
})();
