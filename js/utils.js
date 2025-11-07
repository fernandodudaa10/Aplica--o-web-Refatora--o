// js/utils.js

/**
 * Função Pura: Valida se um email tem um formato básico válido.
 */
export function isValidEmail(email) {
    // Regex simples para validação
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

/**
 * Função Pura: Converte o objeto de formulário em um objeto limpo de dados.
 * 🌟 Esta função estava faltando o 'export' ou estava incorreta na lista de exportação!
 */
export function getFormData(formElement) {
    const nome = formElement.querySelector('#nome').value.trim();
    const email = formElement.querySelector('#email').value.trim();
    return { nome, email };
}


/**
 * Função Pura: Gera o HTML de um item da lista (para o DOM)
 */
export function createClientHtml(cliente) {
    return `
        <li class="cliente-item" data-id="${cliente.id}">
            <span><strong>Nome:</strong> ${cliente.nome}</span>
            <span><strong>E-mail:</strong> ${cliente.email}</span>
            <div>
                <button class="edit-btn" data-id="${cliente.id}">Editar</button>
                <button class="delete-btn" data-id="${cliente.id}">Excluir</button>
            </div>
        </li>
    `;
}

/**
 * Função Pura: Limpa o formulário e altera o texto do botão para "Salvar Cliente".
 */
export function resetForm(formElement) {
    formElement.reset();
    formElement.querySelector('button[type="submit"]').textContent = 'Salvar Cliente';
    formElement.removeAttribute('data-editing-id');
}