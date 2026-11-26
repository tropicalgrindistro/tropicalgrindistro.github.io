
// JANELA COMO COMPRAR

document.addEventListener("DOMContentLoaded", function() {

    const abrirModal = document.getElementById("abrir-como-comprar");
    const fecharModal = document.getElementById("fechar-modal");
    const modal = document.getElementById("modal-compra");

    // ABRIR JANELA
    abrirModal.addEventListener("click", function(event) {
        event.preventDefault();
        modal.classList.add("ativo");
    });

    // FECHAR NO X
    fecharModal.addEventListener("click", function() {
        modal.classList.remove("ativo");
    });

    // FECHAR AO CLICAR FORA
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.classList.remove("ativo");
        }
    });

    // FECHAR COM ESC
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            modal.classList.remove("ativo");
        }
    });

});
