// Serverless function para manejar la ruta raíz
module.exports = (req, res) => {
    // Solo permitir método GET
    if (req.method !== 'GET') {
        return res.status(405).json({
            error: 'Método no permitido',
            code: 'METHOD_NOT_ALLOWED'
        });
    }

    // Configurar CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Obtener claves API configuradas
    const apiKeys = [
        process.env.OPENROUTER_API_KEY_1,
        process.env.OPENROUTER_API_KEY_2,
        process.env.OPENROUTER_API_KEY_3
    ].filter(key => key);

    // Respuesta de información del servidor
    res.status(200).json({
        message: '🤖 Bienvenido al Servidor API de Orzion AI',
        description: 'Servidor de API con rotación de claves para modelos de IA',
        endpoints: {
            'POST /api/v1/chat/orzion-pro': 'Modelo Pro para análisis profundo',
            'POST /api/v1/chat/orzion-turbo': 'Modelo Turbo para respuestas rápidas',
            'POST /api/v1/chat/orzion-mini': 'Modelo Mini para respuestas concisas'
        },
        status: 'Activo',
        api_keys_configured: apiKeys.length,
        environment: 'Vercel Serverless'
    });
};