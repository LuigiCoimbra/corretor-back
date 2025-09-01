const app = require('./app');
const sequelize = require('./config/database');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        // Testar conexão com o banco de dados
        await sequelize.authenticate();
        console.log('Conexão com o banco de dados estabelecida com sucesso.');

        // Sincronizar modelos com o banco de dados
        // Em produção, use migrations ao invés de sync
        if (process.env.NODE_ENV === 'development') {
            await sequelize.sync();
            console.log('Modelos sincronizados com o banco de dados.');
        }

        // Iniciar servidor
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    } catch (error) {
        console.error('Erro ao iniciar servidor:', error);
        process.exit(1);
    }
}

startServer();