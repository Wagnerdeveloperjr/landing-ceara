// 1. Função de Pedido via WhatsApp
function validarEPedir(produto, preco) {
    const campoEndereco = document.getElementById('endereco-cliente');
    const endereco = campoEndereco.value;

    if (endereco.trim() === "") {
        alert("⚠️ Wagner Informa: Por favor, digite o endereço de entrega!");
        campoEndereco.focus();
        return;
    }

    const numeroCelular = "5527999591091"; 
    const texto = `*NOVO PEDIDO - CEARÁ BEBIDAS*\n\n` +
                  `📦 *Produto:* ${produto}\n` +
                  `💰 *Valor:* R$ ${preco}\n` +
                  `📍 *Entregar em:* ${endereco}\n\n` +
                  `_Pedido gerado pelo sistema da Distribuidora._`;

    window.open(`https://wa.me/${numeroCelular}?text=${encodeURIComponent(texto)}`, '_blank');
}

// 2. Animação de Scroll (Intersection Observer)
// Faz os cartões aparecerem suavemente quando o usuário rola a página
document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll(".card");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        observer.observe(card);
    });
});
