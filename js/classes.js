// js/classes.js

// 1. Classe de Modelo de Dados
export class Cliente {
    constructor(nome, email, id = null) {
        this.nome = nome;
        this.email = email;
        // O ID é tipicamente gerado pela API, mas guardamos aqui.
        this.id = id; 
    }

    // Método para formatar a exibição
    get info() {
        return `${this.nome} (${this.email})`;
    }
}

// 2. Classe de Gerenciamento do Estado e Lógica
export class ClientAppManager {
    constructor(apiService) {
        this.apiService = apiService;
        this.clientes = []; // Estado da aplicação (clientes em memória)
    }

    /**
     * MÉTODO QUE ESTAVA FALTANDO OU INCORRETO.
     * Carrega o estado da API e popula o array 'this.clientes'.
     */
    async loadClients() {
        const data = await this.apiService.getClients();
        // Aplica Programação Funcional (map) para converter JSON em instâncias de Cliente
        this.clientes = data.map(c => 
            new Cliente(c.nome, c.email, c._id)
        );
        return this.clientes;
    }

    /**
     * Adiciona cliente na API e no estado local.
     */
    async addClient(nome, email) {
        const novoCliente = new Cliente(nome, email);
        const dataCriada = await this.apiService.createClient(novoCliente);
        
        // Adiciona a nova instância com o ID gerado pela API ao estado local
        this.clientes.push(new Cliente(dataCriada.nome, dataCriada.email, dataCriada._id));
    }
    
    /**
     * Remove cliente na API e no estado local.
     */
    async removeClient(id) {
        await this.apiService.deleteClient(id);
        
        // Aplica Programação Funcional (filter) para remover do estado local
        this.clientes = this.clientes.filter(cliente => cliente.id !== id);
    }
    
    /**
     * Atualiza um cliente na API e no estado local. (Seu trecho original)
     */
    async updateClient(id, novoNome, novoEmail) {
        const clienteIndex = this.clientes.findIndex(cliente => cliente.id === id);
        
        if (clienteIndex === -1) {
            throw new Error("Cliente não encontrado para atualização.");
        }
        
        const dadosAtualizados = { nome: novoNome, email: novoEmail };
        
        // 1. Atualiza na API
        await this.apiService.updateClient(id, dadosAtualizados);
        
        // 2. Atualiza o estado local (POO: muta a instância no array)
        this.clientes[clienteIndex].nome = novoNome;
        this.clientes[clienteIndex].email = novoEmail;
    }
    
    /**
     * Função Pura: Busca cliente pelo ID.
     */
    findClient(id) {
        // Aplica Programação Funcional (find)
        return this.clientes.find(cliente => cliente.id === id);
    }
}