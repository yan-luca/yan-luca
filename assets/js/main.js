(() => {
    // Relógio de Brasília
    const clockEl = document.getElementById('clock');
    const fmt = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' });
    const tick = () => { if (clockEl) clockEl.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 15000);

    document.getElementById('year').textContent = new Date().getFullYear();

    // Nav: borda ao rolar + menu mobile
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 10), { passive: true });

    const toggle = document.getElementById('menuToggle');
    const links = document.getElementById('navLinks');
    toggle.addEventListener('click', () => {
        const isOpen = toggle.classList.toggle('open');
        links.classList.toggle('open', isOpen);
        toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });
    links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
        toggle.setAttribute('aria-label', 'Abrir menu');
    }));

    // Reveal on scroll + contadores
    const animateCount = (el) => {
        const target = Number(el.dataset.count);
        const duration = 1200;
        const start = performance.now();
        const step = (now) => {
            const p = Math.min((now - start) / duration, 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };

    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in');
            entry.target.querySelectorAll?.('[data-count]').forEach(animateCount);
            io.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach((el, i) => {
        el.style.transitionDelay = `${(i % 4) * 70}ms`;
        io.observe(el);
    });

    // Curiosidades
    const facts = [
        'Troquei o motor do meu próprio carro — e documentei cada etapa.',
        'Tenho um Chevrolet Omega Suprema na garagem que virou laboratório sobre rodas.',
        'Rodo um cluster Proxmox multi-node em casa atrás de CGNAT usando Cloudflare Tunnels.',
        'O sistema ByteMe roda em produção no meu servidor e é controlado por um bot no Telegram.',
        'Abro dois portões aqui de casa pedindo para a Alexa — via ESP32 e relés.',
        'Meu robô de sumô era de MDF e coberto de adesivos de disk-gás. E funcionava.',
        'Criei um agente de IA em Python que lê resoluções do CNJ e extrai obrigações em JSON.',
        'Tenho certificado de eletricista de sistemas fotovoltaicos pelo Senai.'
    ];
    let factIdx = 0;
    const factText = document.getElementById('factText');
    const factIndex = document.getElementById('factIndex');
    document.getElementById('factBtn').addEventListener('click', () => {
        factIdx = (factIdx + 1) % facts.length;
        factText.classList.add('fade');
        setTimeout(() => {
            factText.textContent = facts[factIdx];
            factIndex.textContent = factIdx + 1;
            factText.classList.remove('fade');
        }, 220);
    });

    // Filtro de projetos
    const chips = document.querySelectorAll('.chip');
    const projects = document.querySelectorAll('.project');
    chips.forEach((chip) => chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        const f = chip.dataset.filter;
        projects.forEach((p) => p.classList.toggle('hide', f !== 'all' && p.dataset.cat !== f));
    }));

    // Copiar e-mail
    const copyBtn = document.getElementById('copyEmail');
    const copyLabel = document.getElementById('copyLabel');
    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(copyBtn.dataset.email);
            copyLabel.textContent = 'copiado ✓';
            copyLabel.classList.add('ok');
        } catch {
            window.location.href = `mailto:${copyBtn.dataset.email}`;
        }
        setTimeout(() => {
            copyLabel.textContent = 'copiar';
            copyLabel.classList.remove('ok');
        }, 2000);
    });
})();
