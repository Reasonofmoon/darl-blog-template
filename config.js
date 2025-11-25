// LLM Configuration
const LLM_CONFIG = {
    models: {
        'gemini-2.0-flash-exp': {
            provider: 'google',
            name: 'Gemini 2.0 Flash (Experimental)',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent',
            contextWindow: 1000000,
            costPer1MTokens: { input: 0, output: 0 }, // Free tier
            supportsStreaming: true,
            icon: '🌟'
        },
        'gemini-exp-1206': {
            provider: 'google',
            name: 'Gemini Exp 1206',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-exp-1206:generateContent',
            contextWindow: 2000000,
            costPer1MTokens: { input: 0, output: 0 }, // Free tier
            supportsStreaming: true,
            icon: '🌟'
        },
        'gemini-2.5-pro': {
            provider: 'google',
            name: 'Gemini 2.5 Pro',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent',
            contextWindow: 2000000,
            costPer1MTokens: { input: 1.25, output: 5.0 },
            supportsStreaming: true,
            icon: '💎'
        },
        'gemini-1.5-pro': {
            provider: 'google',
            name: 'Gemini 1.5 Pro',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent',
            contextWindow: 2000000,
            costPer1MTokens: { input: 1.25, output: 5.0 },
            supportsStreaming: true,
            icon: '💎'
        },
        'gemini-1.5-flash': {
            provider: 'google',
            name: 'Gemini 1.5 Flash',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
            contextWindow: 1000000,
            costPer1MTokens: { input: 0.075, output: 0.3 },
            supportsStreaming: true,
            icon: '⚡'
        },
        'gpt-4-turbo': {
            provider: 'openai',
            name: 'GPT-4 Turbo',
            endpoint: 'https://api.openai.com/v1/chat/completions',
            model: 'gpt-4-turbo-preview',
            contextWindow: 128000,
            costPer1MTokens: { input: 10.0, output: 30.0 },
            supportsStreaming: true,
            icon: '🤖'
        },
        'gpt-4o': {
            provider: 'openai',
            name: 'GPT-4o',
            endpoint: 'https://api.openai.com/v1/chat/completions',
            model: 'gpt-4o',
            contextWindow: 128000,
            costPer1MTokens: { input: 5.0, output: 15.0 },
            supportsStreaming: true,
            icon: '🤖'
        },
        'gpt-4o-mini': {
            provider: 'openai',
            name: 'GPT-4o Mini',
            endpoint: 'https://api.openai.com/v1/chat/completions',
            model: 'gpt-4o-mini',
            contextWindow: 128000,
            costPer1MTokens: { input: 0.15, output: 0.6 },
            supportsStreaming: true,
            icon: '⚡'
        },
        'claude-3-5-sonnet': {
            provider: 'anthropic',
            name: 'Claude 3.5 Sonnet',
            endpoint: 'https://api.anthropic.com/v1/messages',
            model: 'claude-3-5-sonnet-20241022',
            contextWindow: 200000,
            costPer1MTokens: { input: 3.0, output: 15.0 },
            supportsStreaming: true,
            icon: '🎭'
        },
        'claude-3-5-haiku': {
            provider: 'anthropic',
            name: 'Claude 3.5 Haiku',
            endpoint: 'https://api.anthropic.com/v1/messages',
            model: 'claude-3-5-haiku-20241022',
            contextWindow: 200000,
            costPer1MTokens: { input: 0.8, output: 4.0 },
            supportsStreaming: true,
            icon: '✨'
        },
        'claude-3-opus': {
            provider: 'anthropic',
            name: 'Claude 3 Opus',
            endpoint: 'https://api.anthropic.com/v1/messages',
            model: 'claude-3-opus-20240229',
            contextWindow: 200000,
            costPer1MTokens: { input: 15.0, output: 75.0 },
            supportsStreaming: true,
            icon: '👑'
        }
    },
    
    defaultModel: 'gemini-2.0-flash-exp',
    
    // Storage keys
    storageKeys: {
        googleApiKey: 'llm_google_api_key',
        openaiApiKey: 'llm_openai_api_key',
        anthropicApiKey: 'llm_anthropic_api_key',
        selectedModel: 'llm_selected_model',
        generationHistory: 'llm_generation_history'
    }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LLM_CONFIG;
}
