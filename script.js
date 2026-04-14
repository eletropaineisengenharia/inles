alert("✅ AUTO ATIVADO!");
console.log("🔥 Funcionando...");

setInterval(() => {
    // Clica próximo automaticamente
    let btn = document.querySelector('button, .btn, .next, [onclick*="proxima"]');
    if(btn) btn.click();
}, 2000);
