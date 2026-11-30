document.querySelectorAll('.projetos-card').forEach((card) => {
    const video = card.querySelector('.projeto-video')
    if (!video) return

    function iniciar() {
        card.classList.add('reproduzindo')
        const promessa = video.play()
        if (promessa) promessa.catch(() => { })
    }

    function parar() {
        card.classList.remove('reproduzindo')
        video.pause()
        video.currentTime = 0
    }

    card.addEventListener('mouseenter', iniciar)
    card.addEventListener('mouseleave', parar)
    card.addEventListener('focusin', iniciar)
    card.addEventListener('focusout', parar)

    // Celular (sem hover): toque no card alterna entre reproduzir e parar
    card.addEventListener('touchstart', () => {
        card.classList.contains('reproduzindo') ? parar() : iniciar()
    }, { passive: true })
})