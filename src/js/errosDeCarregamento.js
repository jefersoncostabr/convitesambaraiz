function iframeErro(idElemento) {
    var iframe = document.getElementById(idElemento);
    if (!iframe) return;

    // Inicializa contador de erros no elemento se não existir
    if (!iframe.contagemErros) iframe.contagemErros = 0;
    
    iframe.contagemErros++;

    if (iframe.contagemErros < 3) {
        console.log(`Erro ao carregar ${idElemento}. Tentando novamente (${iframe.contagemErros}/3)...`);
        setTimeout(() => recarregarIframe(idElemento), 2000); // Espera 2s antes de tentar
    } else {
        console.warn(`Falha definitiva no ${idElemento}. Provável bloqueio por extensão (AdBlock).`);
    }
}

function recarregarIframe(e) {
    var iframe = document.getElementById(e);
    if(iframe) iframe.src = iframe.src; 
}