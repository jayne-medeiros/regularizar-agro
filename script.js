document.addEventListener('DOMContentLoaded', () => {

    // --- 0. LÓGICA DE INSTALAÇÃO PWA (BLINDADA) ---
    let deferredPrompt;
    const installContainer = document.getElementById('installContainer');
    const installBtn = document.getElementById('installBtn');
    const closeInstall = document.getElementById('closeInstall');

    // Detecta se é iPhone/iPad
    const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent) && !window.MSStream;
    // Detecta se já está instalado
    const isInstalled = window.matchMedia('(display-mode: standalone)').matches;

    // Função para mostrar a barra
    function showInstallBar() {
        if (!isInstalled && installContainer) {
            installContainer.style.display = 'flex';
            document.body.classList.add('install-active');
        }
    }

    // 1. CASO ANDROID (Ouve o evento)
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        showInstallBar(); // O evento disparou? Mostra a barra!
        console.log("Pode instalar no Android!");
    });

    // 2. CASO IPHONE (Não tem evento, força a barra)
    if (isIos && !isInstalled) {
        setTimeout(showInstallBar, 2000); // Mostra depois de 2 segundos
    }

    // Clique no botão "Baixar"
    if(installBtn) {
        installBtn.addEventListener('click', async () => {
            if (deferredPrompt) {
                // Cenário Android: Abre o prompt nativo
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                deferredPrompt = null;
                installContainer.style.display = 'none';
                document.body.classList.remove('install-active');
            } else if (isIos) {
                // Cenário iPhone: Mostra instrução (não dá pra instalar automático)
                alert("Para instalar no iPhone:\n1. Toque no botão 'Compartilhar' (quadrado com seta) abaixo.\n2. Role para cima e toque em 'Adicionar à Tela de Início'.");
            } else {
                // Fallback (PC ou Android sem evento)
                alert("Para instalar, procure a opção 'Adicionar à Tela de Início' ou 'Instalar App' no menu do seu navegador.");
            }
        });
    }

    // Fechar a barra
    if(closeInstall) {
        closeInstall.addEventListener('click', () => {
            installContainer.style.display = 'none';
            document.body.classList.remove('install-active');
        });
    }


    // --- 1. NAVEGAÇÃO ---
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    function switchTab(tabId) {
        tabContents.forEach(tab => tab.classList.remove('active'));
        navItems.forEach(item => item.classList.remove('active'));
        const target = document.getElementById(tabId);
        if(target) target.classList.add('active');
        const btn = document.querySelector(`.nav-item[data-target="${tabId}"]`);
        if(btn) btn.classList.add('active');
        window.scrollTo(0,0);
    }
    window.switchTab = switchTab;
    navItems.forEach(item => item.addEventListener('click', (e) => { e.preventDefault(); switchTab(item.getAttribute('data-target')); }));

    // --- 2. MAPA E LOCAIS ---
    const btnMapa = document.querySelector('.btn-outline');
    const mapModal = document.getElementById('mapModal');
    const mapCategories = document.getElementById('mapCategories');
    const mapList = document.getElementById('mapList');
    const mapBackBtn = document.getElementById('mapBackBtn');

    if(btnMapa && btnMapa.innerText.includes("Técnico")) {
        btnMapa.onclick = (e) => {
            e.preventDefault();
            mapModal.style.display = 'flex';
            resetMapModal();
        };
    }

    function resetMapModal() {
        mapCategories.style.display = 'grid';
        mapList.style.display = 'none';
        mapBackBtn.style.display = 'none';
        document.getElementById('mapModalTitle').innerText = 'Encontrar Assistência';
    }

    window.loadLocations = async (categoria, tituloAmigavel) => {
        const listContainer = document.getElementById('locationsResult');
        listContainer.innerHTML = '<p style="color:#666;">Buscando escritórios...</p>';
        mapCategories.style.display = 'none';
        mapList.style.display = 'block';
        mapBackBtn.style.display = 'block';
        document.getElementById('mapModalTitle').innerText = tituloAmigavel;

        try {
            const res = await fetch('api.php?type=locations');
            const data = await res.json();
            const filtrados = data.filter(item => item.categoria === categoria);

            if (filtrados.length === 0) {
                listContainer.innerHTML = '<p style="color:#999; margin-top:20px;">Nenhum local cadastrado nesta categoria ainda.</p>';
                return;
            }

            listContainer.innerHTML = filtrados.map(local => {
                const whatsNum = local.whatsapp ? local.whatsapp.replace(/\D/g, '') : '';
                const whatsLink = whatsNum ? `https://wa.me/55${whatsNum}` : '#';
                const showWhats = whatsNum ? 'inline-flex' : 'none';

                return `
                <div class="location-card">
                    <div style="text-align:left; margin-bottom:10px;">
                        <strong style="font-size:1rem; display:block;">${local.nome}</strong>
                        ${local.responsavel ? `<small style="color:#666; display:block; margin-top:2px;"><span class="material-icons-round" style="font-size:12px; vertical-align:middle;">person</span> ${local.responsavel}</small>` : ''}
                        <small style="color:#999;">${local.cidade}</small>
                    </div>
                    
                    <div style="display:flex; gap:10px;">
                        <a href="${local.link_mapa}" target="_blank" class="btn-action btn-map">
                            <span class="material-icons-round">map</span> Mapa
                        </a>
                        <a href="${whatsLink}" target="_blank" class="btn-action btn-whats" style="display:${showWhats};">
                            <span class="material-icons-round">chat</span> WhatsApp
                        </a>
                    </div>
                </div>
                `;
            }).join('');

        } catch (error) { listContainer.innerHTML = '<p style="color:red;">Erro ao carregar.</p>'; }
    }

    if(mapBackBtn) mapBackBtn.onclick = resetMapModal;

    // --- 3. FORMULÁRIO DÚVIDAS ---
    const formDuvidas = document.querySelector('.simple-form');
    if(formDuvidas) {
        formDuvidas.onsubmit = async (e) => {
            e.preventDefault();
            const btn = formDuvidas.querySelector('button');
            const txt = btn.innerText; btn.disabled=true; btn.innerText="Enviando...";
            const fd = new FormData(); fd.append('action', 'save_message');
            const inps = formDuvidas.querySelectorAll('input, textarea');
            fd.append('nome', inps[0].value); fd.append('whatsapp', inps[1].value); fd.append('duvida', inps[2].value);
            try { await fetch('api.php', {method:'POST', body:fd}); alert("Enviado!"); formDuvidas.reset(); } catch(e){ alert("Erro"); }
            btn.disabled=false; btn.innerText=txt;
        };
    }

    // --- 4. CALCULADORA ---
    const calcBtn = document.getElementById('calcBtn');
    if(calcBtn) {
        calcBtn.addEventListener('click', () => {
            const area = parseFloat(document.getElementById('areaInput').value);
            const fator = parseFloat(document.getElementById('biomaSelect').value);
            if (!area || area <= 0) { alert('Insira área válida.'); return; }
            document.getElementById('reservaValue').innerText = (area * fator).toFixed(2) + " ha";
            document.getElementById('result').classList.remove('hidden');
        });
    }

    // --- 5. CARREGAR MATERIAIS ---
    async function carregarMateriais() {
        const c = document.getElementById('downloads-container');
        if(!c) return;
        try {
            const res = await fetch('api.php');
            const d = await res.json();
            if(!d.length) { c.innerHTML='<p style="text-align:center;color:#999;padding:10px;">Sem materiais.</p>'; return; }
            c.innerHTML = d.map(i => `
                <div style="background:#fff;border:1px solid #eee;padding:15px;border-radius:12px;margin-bottom:10px;">
                    <strong style="color:var(--primary);display:block;">${i.titulo}</strong>
                    <p style="font-size:0.8rem;color:#666;margin:5px 0;">${i.descricao||''}</p>
                    <a href="${i.caminho}" download class="btn-text" style="font-size:0.9rem;text-decoration:none;color:var(--primary);font-weight:bold;">
                        <span class="material-icons-round" style="font-size:16px;vertical-align:middle;">download</span> Baixar
                    </a>
                </div>`).join('');
        } catch(e){}
    }
    carregarMateriais();
});

// --- 6. REGISTRAR SERVICE WORKER (ESSENCIAL PARA APARECER A OPÇÃO DE INSTALAR) ---
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('App pronto para instalar:', reg))
            .catch(err => console.log('Falha ao registrar App:', err));
    });
}