// js/services/apiService.js (COMPLETO E CORRIGIDO)

const END_POINT_DA_SUA_API = 'https://crudcrud.com/api/d7ffd404b5e241a6b53006412c935b95'; 
const RECURSO = 'clientes'; 
const API_URL = `${END_POINT_DA_SUA_API}/${RECURSO}`;

export const apiService = {
    
    async getClients() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error(`Erro ao buscar clientes: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Falha na API ao buscar clientes:', error);
            return [];
        }
    },

    async createClient(clientData) {
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(clientData)
            });
            if (!response.ok) {
                throw new Error(`Erro ao cadastrar cliente: ${response.status}`);
            }
            return response.json(); 
        } catch (error) {
            console.error("Erro no cadastro de cliente:", error);
            throw error;
        }
    },
    
    async deleteClient(id) {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        } catch (error) {
            console.error("Erro na exclusão de cliente:", error);
            throw error;
        }
    },
    
    async updateClient(id, clientData) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(clientData) 
            });
            if (!response.ok) {
                throw new Error(`Erro ao atualizar cliente: ${response.status}`);
            }
        } catch (error) {
            console.error("Erro na atualização de cliente:", error);
            throw error;
        }
    }
};