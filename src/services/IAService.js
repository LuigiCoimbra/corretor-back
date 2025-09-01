const axios = require('axios');

class IAService {
    constructor() {
        this.axiosInstance = axios.create({
            baseURL: process.env.AI_API_ENDPOINT,
            timeout: parseInt(process.env.AI_TIMEOUT_MS) || 30000,
            headers: {
                'Authorization': `Bearer ${process.env.AI_API_KEY}`,
                'Content-Type': 'application/json'
            }
        });
    }

    async processarMensagemIA(mensagem, maxTentativas = 3) {
        let tentativa = 0;
        let ultimoErro = null;

        while (tentativa < maxTentativas) {
            try {
                const response = await this.axiosInstance.post('/processar', {
                    mensagem
                });

                return response.data.resposta;
            } catch (error) {
                console.error(`Tentativa ${tentativa + 1} falhou:`, error.message);
                ultimoErro = error;

                // Verificar se é um erro que vale a pena tentar novamente
                if (error.response?.status === 429 || // Rate limit
                    error.code === 'ECONNABORTED' || // Timeout
                    error.code === 'ECONNRESET') { // Conexão resetada
                    
                    // Esperar antes de tentar novamente (exponential backoff)
                    const tempoEspera = Math.min(1000 * Math.pow(2, tentativa), 10000);
                    await new Promise(resolve => setTimeout(resolve, tempoEspera));
                    
                    tentativa++;
                    continue;
                }

                // Para outros tipos de erro, não tentar novamente
                throw error;
            }
        }

        // Se chegou aqui, todas as tentativas falharam
        throw new Error(`Falha após ${maxTentativas} tentativas. Último erro: ${ultimoErro.message}`);
    }

    async processarImagemIA(imagemBuffer) {
        try {
            const formData = new FormData();
            formData.append('imagem', new Blob([imagemBuffer]));

            const response = await this.axiosInstance.post('/processar-imagem', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            return response.data;
        } catch (error) {
            console.error('Erro ao processar imagem com IA:', error);
            throw new Error('Falha ao processar imagem com IA');
        }
    }
}

module.exports = new IAService();