// LLM Configuration — model catalog (updated 2026-07-24)
// Sources: Google AI Gemini docs, OpenAI API models, Anthropic Claude models overview
const LLM_CONFIG = {
    models: {
        // ── Google Gemini ──────────────────────────────────────────
        'gemini-3.6-flash': {
            provider: 'google',
            name: 'Gemini 3.6 Flash',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent',
            contextWindow: 1048576,
            costPer1MTokens: { input: 1.5, output: 7.5 }, // Paid tier; Free tier available
            supportsStreaming: true,
            freeTierHint: true,
            icon: '🌟'
        },
        'gemini-3.5-flash': {
            provider: 'google',
            name: 'Gemini 3.5 Flash',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent',
            contextWindow: 1048576,
            costPer1MTokens: { input: 1.5, output: 9.0 },
            supportsStreaming: true,
            freeTierHint: true,
            icon: '⚡'
        },
        'gemini-3.5-flash-lite': {
            provider: 'google',
            name: 'Gemini 3.5 Flash-Lite',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
            contextWindow: 1048576,
            costPer1MTokens: { input: 0.3, output: 2.5 },
            supportsStreaming: true,
            freeTierHint: true,
            icon: '💨'
        },
        'gemini-3.1-pro-preview': {
            provider: 'google',
            name: 'Gemini 3.1 Pro (Preview)',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-pro-preview:generateContent',
            contextWindow: 1048576,
            // Paid only; rates for prompts ≤200k tokens
            costPer1MTokens: { input: 2.0, output: 12.0 },
            supportsStreaming: true,
            freeTierHint: false,
            icon: '💎'
        },
        'gemini-2.5-pro': {
            provider: 'google',
            name: 'Gemini 2.5 Pro',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent',
            contextWindow: 1048576,
            costPer1MTokens: { input: 1.25, output: 10.0 }, // ≤200k prompts
            supportsStreaming: true,
            freeTierHint: true,
            icon: '💎'
        },
        'gemini-2.5-flash': {
            provider: 'google',
            name: 'Gemini 2.5 Flash',
            endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
            contextWindow: 1048576,
            costPer1MTokens: { input: 0.3, output: 2.5 },
            supportsStreaming: true,
            freeTierHint: true,
            icon: '⚡'
        },

        // ── OpenAI ─────────────────────────────────────────────────
        'gpt-5.6-sol': {
            provider: 'openai',
            name: 'GPT-5.6 Sol',
            endpoint: 'https://api.openai.com/v1/chat/completions',
            model: 'gpt-5.6-sol',
            contextWindow: 1050000,
            costPer1MTokens: { input: 5.0, output: 30.0 },
            supportsStreaming: true,
            icon: '🤖'
        },
        'gpt-5.6-terra': {
            provider: 'openai',
            name: 'GPT-5.6 Terra',
            endpoint: 'https://api.openai.com/v1/chat/completions',
            model: 'gpt-5.6-terra',
            contextWindow: 1050000,
            costPer1MTokens: { input: 2.5, output: 15.0 },
            supportsStreaming: true,
            icon: '🤖'
        },
        'gpt-5.6-luna': {
            provider: 'openai',
            name: 'GPT-5.6 Luna',
            endpoint: 'https://api.openai.com/v1/chat/completions',
            model: 'gpt-5.6-luna',
            contextWindow: 1050000,
            costPer1MTokens: { input: 1.0, output: 6.0 },
            supportsStreaming: true,
            icon: '⚡'
        },

        // ── Anthropic Claude ───────────────────────────────────────
        'claude-sonnet-5': {
            provider: 'anthropic',
            name: 'Claude Sonnet 5',
            endpoint: 'https://api.anthropic.com/v1/messages',
            model: 'claude-sonnet-5',
            contextWindow: 1000000,
            // Standard pricing; intro $2/$10 through 2026-08-31 may apply
            costPer1MTokens: { input: 3.0, output: 15.0 },
            supportsStreaming: true,
            icon: '🎭'
        },
        'claude-haiku-4-5': {
            provider: 'anthropic',
            name: 'Claude Haiku 4.5',
            endpoint: 'https://api.anthropic.com/v1/messages',
            model: 'claude-haiku-4-5',
            contextWindow: 200000,
            costPer1MTokens: { input: 1.0, output: 5.0 },
            supportsStreaming: true,
            icon: '✨'
        },
        'claude-opus-4-8': {
            provider: 'anthropic',
            name: 'Claude Opus 4.8',
            endpoint: 'https://api.anthropic.com/v1/messages',
            model: 'claude-opus-4-8',
            contextWindow: 1000000,
            costPer1MTokens: { input: 5.0, output: 25.0 },
            supportsStreaming: true,
            icon: '👑'
        },
        'claude-fable-5': {
            provider: 'anthropic',
            name: 'Claude Fable 5',
            endpoint: 'https://api.anthropic.com/v1/messages',
            model: 'claude-fable-5',
            contextWindow: 1000000,
            costPer1MTokens: { input: 10.0, output: 50.0 },
            supportsStreaming: true,
            icon: '👑'
        }
    },

    // Fast, free-tier-friendly default for blogging
    defaultModel: 'gemini-3.6-flash',

    storageKeys: {
        googleApiKey: 'llm_google_api_key',
        openaiApiKey: 'llm_openai_api_key',
        anthropicApiKey: 'llm_anthropic_api_key',
        selectedModel: 'llm_selected_model',
        generationHistory: 'llm_generation_history'
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = LLM_CONFIG;
}
