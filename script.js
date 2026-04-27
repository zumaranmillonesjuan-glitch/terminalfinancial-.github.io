async function cargarNoticiasVerticales() {
    const fuentes = [
        { id: 'GESTIÓN', domain: 'gestion.pe', q: 'site:gestion.pe "última hora" OR "economía" OR "política"' },
        { id: 'BLOOMBERG', domain: 'bloomberglinea.com', q: 'site:bloomberglinea.com "mercados" OR "finanzas"' },
        { id: 'EL COMERCIO', domain: 'elcomercio.pe', q: 'site:elcomercio.pe "economía" OR "política" -inurl:noticias' },
        { id: 'FORBES', domain: 'forbes.pe', q: 'site:forbes.pe OR site:forbes.es "negocios"' },
        { id: 'REUTERS', domain: 'reuters.com', q: 'site:reuters.com "latam" OR "finanzas"' }
    ];

    const contenedor = document.getElementById('noticias-columna');
    const ahora = new Date();
    
    contenedor.innerHTML = ''; 

    const procesarFuente = async (f) => {
        const logoReal = `https://www.google.com/s2/favicons?sz=128&domain=${f.domain}`;
        const urlRSS = `https://news.google.com/rss/search?q=${encodeURIComponent(f.q + " when:1d")}&hl=es-419&gl=PE&ceid=PE:es-419&v=${ahora.getTime()}`;
        const apiURL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(urlRSS)}`;
        
        try {
            const res = await fetch(apiURL);
            const data = await res.json();
            
            if (data.status === 'ok' && data.items.length > 0) {
                // Filtro básico que ya servía
                const noticiasFiltradas = data.items.filter(item => {
                    const t = item.title.toLowerCase();
                    return t.length > 40 && !t.includes("en noticias") && !t.includes("?");
                }).slice(0, 6);

                noticiasFiltradas.forEach(noticia => {
                    const titular = noticia.title.split(' - ')[0].trim();
                    const card = document.createElement('a');
                    card.href = noticia.link;
                    card.target = "_blank";
                    card.className = "news-card-link";
                    
                    card.innerHTML = `
                        <div class="news-card">
                            <div class="news-thumb-container"><img src="${logoReal}" class="news-thumbnail"></div>
                            <div class="news-content">
                                <div class="source-header">[${f.id}]</div>
                                <div class="news-title">${titular}</div>
                            </div>
                        </div>`;
                    contenedor.appendChild(card);
                });
            }
        } catch (e) { console.log("Fallo en fuente"); }
    };

    fuentes.forEach(f => procesarFuente(f));
}

cargarNoticiasVerticales();
setInterval(cargarNoticiasVerticales, 15 * 60 * 1000);