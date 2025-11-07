// js/app.js (Atualizado)

import { apiService } from './services/apiService.js';
import { ClientAppManager } from './classes.js';
import { getFormData, isValidEmail, createClientHtml, resetForm } from './utils.js';

// Elementos do DOM
const clientForm = document.getElementById('clientForm');
const clientListElement = document.getElementById('clientList');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');

const manager = new ClientAppManager(apiService);

// Variável de estado local do app (para controlar o modo de edição)
// let isEditing = false; // Alternativa: Usar atributo data-* no formulário

// ... (Funções renderList existentes) ...
function renderList() {
    // ... (mesma função, mas agora os li's terão os botões Editar/Excluir) ...
    const clientes = manager.clientes;
    const listHtml = clientes
        .map(createClientHtml)
        .join(''); 
    clientListElement.innerHTML = listHtml || '<p>Nenhum cliente cadastrado ainda.</p>';
}


/**
 * Gerencia a submissão do formulário: Adicionar ou Editar.
 */
async function handleFormSubmit(event) {
    event.preventDefault(); 
    const { nome, email } = getFormData(clientForm);
    const editingId = clientForm.getAttribute('data-editing-id');

    if (!nome || !email || !isValidEmail(email)) {
        alert('Por favor, preencha nome e um e-mail válido.');
        return;
    }

    try {
        if (editingId) {
            // ** MODO EDIÇÃO **
            await manager.updateClient(editingId, nome, email);
            console.log(`Cliente ${editingId} atualizado com sucesso.`);
        } else {
            // ** MODO CRIAÇÃO **
            await manager.addClient(nome, email);
            console.log("Cliente criado com sucesso.");
        }
        
        // Ações pós-sucesso
        renderList(); 
        resetForm(clientForm); 
        
    } catch (e) {
        console.error("Falha na operação:", e);
        alert(`Falha ao ${editingId ? 'atualizar' : 'salvar'} o cliente.`);
    }
}

/**
 * Prepara o formulário para editar um cliente.
 */
function enterEditMode(id) {
    const cliente = manager.findClient(id);

    if (!cliente) return;

    // 1. Preenche o formulário com dados do cliente
    nomeInput.value = cliente.nome;
    emailInput.value = cliente.email;

    // 2. Altera o estado do formulário para "edição"
    clientForm.setAttribute('data-editing-id', id);
    clientForm.querySelector('button[type="submit"]').textContent = 'Salvar Alterações';
    
    // Opcional: Rola para o formulário
    clientForm.scrollIntoView({ behavior: 'smooth' });
}


/**
 * Gerencia os cliques na lista de clientes (Exclusão e Edição).
 */
async function handleListClick(event) {
    const target = event.target;
    const id = target.dataset.id;
    
    if (target.classList.contains('delete-btn')) {
        // ... (Lógica de exclusão existente) ...
        if (confirm(`Tem certeza que deseja excluir o cliente com ID: ${id}?`)) {
            try {
                await manager.removeClient(id);
                renderList();
            } catch (e) {
                console.error("Erro ao excluir:", e);
                alert("Falha ao excluir o cliente.");
            }
        }
        
    } else if (target.classList.contains('edit-btn')) {
        // ** Lógica de Edição **
        enterEditMode(id);
    }
}

/**
 * Inicializa a aplicação.
 */
async function init() {
    await manager.loadClients();
    renderList(); 

    clientForm.addEventListener('submit', handleFormSubmit);
    clientListElement.addEventListener('click', handleListClick);
    
    // Opcional: Adicionar um botão de "Cancelar Edição"
    // document.getElementById('cancelEditBtn').addEventListener('click', () => resetForm(clientForm));
}

// Inicia a aplicação
document.addEventListener('DOMContentLoaded', init);