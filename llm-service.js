// LLM Service - Handles API calls to different LLM providers
class LLMService {
    constructor() {
        this.apiKeys = this.loadApiKeys();
        const savedModel = localStorage.getItem(LLM_CONFIG.storageKeys.selectedModel);
        // Drop legacy model ids saved in localStorage after catalog updates
        this.selectedModel =
            savedModel && LLM_CONFIG.models[savedModel]
                ? savedModel
                : LLM_CONFIG.defaultModel;
        if (savedModel && !LLM_CONFIG.models[savedModel]) {
            localStorage.setItem(LLM_CONFIG.storageKeys.selectedModel, this.selectedModel);
        }
        this.usageStats = {
            totalTokens: 0,
            totalCost: 0,
            requestCount: 0
        };
    }

    // Load API keys from localStorage
    loadApiKeys() {
        return {
            google: localStorage.getItem(LLM_CONFIG.storageKeys.googleApiKey) || '',
            openai: localStorage.getItem(LLM_CONFIG.storageKeys.openaiApiKey) || '',
            anthropic: localStorage.getItem(LLM_CONFIG.storageKeys.anthropicApiKey) || ''
        };
    }

    // Save API key
    saveApiKey(provider, key) {
        const storageKey = LLM_CONFIG.storageKeys[`${provider}ApiKey`];
        localStorage.setItem(storageKey, key);
        this.apiKeys[provider] = key;
    }

    // Get API key for provider
    getApiKey(provider) {
        return this.apiKeys[provider];
    }

    // Set selected model
    setModel(modelId) {
        this.selectedModel = modelId;
        localStorage.setItem(LLM_CONFIG.storageKeys.selectedModel, modelId);
    }

    // Get current model config (fallback if catalog changed)
    getModelConfig() {
        const config = LLM_CONFIG.models[this.selectedModel];
        if (config) return config;
        this.selectedModel = LLM_CONFIG.defaultModel;
        localStorage.setItem(LLM_CONFIG.storageKeys.selectedModel, this.selectedModel);
        return LLM_CONFIG.models[this.selectedModel];
    }

    // Validate API key exists for current model
    validateApiKey() {
        const config = this.getModelConfig();
        const apiKey = this.getApiKey(config.provider);
        
        if (!apiKey) {
            throw new Error(`API key for ${config.provider} is not set. Please configure it in settings.`);
        }
        
        return true;
    }

    // Generate content using selected model
    async generateContent(prompt, options = {}) {
        this.validateApiKey();
        
        const config = this.getModelConfig();
        const provider = config.provider;

        try {
            let response;
            
            switch (provider) {
                case 'google':
                    response = await this.callGoogleAPI(prompt, options);
                    break;
                case 'openai':
                    response = await this.callOpenAIAPI(prompt, options);
                    break;
                case 'anthropic':
                    response = await this.callAnthropicAPI(prompt, options);
                    break;
                default:
                    throw new Error(`Unknown provider: ${provider}`);
            }

            // Update usage stats
            this.updateUsageStats(response.usage);

            return response;
        } catch (error) {
            console.error('LLM API Error:', error);
            throw error;
        }
    }

    // Call Google Gemini API
    async callGoogleAPI(prompt, options = {}) {
        const config = this.getModelConfig();
        const apiKey = this.getApiKey('google');
        
        const url = `${config.endpoint}?key=${apiKey}`;
        
        const requestBody = {
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: options.temperature || 0.7,
                maxOutputTokens: options.maxTokens || 8192,
                topP: options.topP || 0.95,
                topK: options.topK || 40
            }
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Google API Error: ${errorData.error?.message || response.statusText}`);
        }

        const data = await response.json();
        
        // Extract text from response
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        
        // Extract usage information
        const usage = {
            inputTokens: data.usageMetadata?.promptTokenCount || 0,
            outputTokens: data.usageMetadata?.candidatesTokenCount || 0,
            totalTokens: data.usageMetadata?.totalTokenCount || 0
        };

        return {
            text,
            usage,
            model: this.selectedModel,
            provider: 'google'
        };
    }

    // Call OpenAI API
    async callOpenAIAPI(prompt, options = {}) {
        const config = this.getModelConfig();
        const apiKey = this.getApiKey('openai');
        
        const requestBody = {
            model: config.model,
            messages: [{
                role: 'user',
                content: prompt
            }],
            temperature: options.temperature || 0.7,
            max_tokens: options.maxTokens || 4096,
            top_p: options.topP || 1.0
        };

        const response = await fetch(config.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`OpenAI API Error: ${errorData.error?.message || response.statusText}`);
        }

        const data = await response.json();
        
        const text = data.choices?.[0]?.message?.content || '';
        
        const usage = {
            inputTokens: data.usage?.prompt_tokens || 0,
            outputTokens: data.usage?.completion_tokens || 0,
            totalTokens: data.usage?.total_tokens || 0
        };

        return {
            text,
            usage,
            model: config.model,
            provider: 'openai'
        };
    }

    // Call Anthropic Claude API
    async callAnthropicAPI(prompt, options = {}) {
        const config = this.getModelConfig();
        const apiKey = this.getApiKey('anthropic');
        
        const requestBody = {
            model: config.model,
            messages: [{
                role: 'user',
                content: prompt
            }],
            max_tokens: options.maxTokens || 4096,
            temperature: options.temperature || 0.7,
            top_p: options.topP || 1.0
        };

        const response = await fetch(config.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Anthropic API Error: ${errorData.error?.message || response.statusText}`);
        }

        const data = await response.json();
        
        const text = data.content?.[0]?.text || '';
        
        const usage = {
            inputTokens: data.usage?.input_tokens || 0,
            outputTokens: data.usage?.output_tokens || 0,
            totalTokens: (data.usage?.input_tokens || 0) + (data.usage?.output_tokens || 0)
        };

        return {
            text,
            usage,
            model: config.model,
            provider: 'anthropic'
        };
    }

    // Update usage statistics
    updateUsageStats(usage) {
        const config = this.getModelConfig();
        
        const inputCost = (usage.inputTokens / 1000000) * config.costPer1MTokens.input;
        const outputCost = (usage.outputTokens / 1000000) * config.costPer1MTokens.output;
        const totalCost = inputCost + outputCost;

        this.usageStats.totalTokens += usage.totalTokens;
        this.usageStats.totalCost += totalCost;
        this.usageStats.requestCount += 1;
    }

    // Get usage statistics
    getUsageStats() {
        return { ...this.usageStats };
    }

    // Estimate cost for a prompt
    estimateCost(promptLength, estimatedOutputLength = 2000) {
        const config = this.getModelConfig();
        
        // Rough estimation: 1 char ≈ 0.4 tokens for English, 1 char ≈ 0.5 tokens for Korean
        const inputTokens = Math.ceil(promptLength * 0.5);
        const outputTokens = Math.ceil(estimatedOutputLength * 0.5);
        
        const inputCost = (inputTokens / 1000000) * config.costPer1MTokens.input;
        const outputCost = (outputTokens / 1000000) * config.costPer1MTokens.output;
        
        return {
            inputTokens,
            outputTokens,
            inputCost,
            outputCost,
            totalCost: inputCost + outputCost,
            currency: 'USD'
        };
    }

    // Save generation to history
    saveToHistory(prompt, result) {
        const history = this.getHistory();
        
        const entry = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            model: this.selectedModel,
            prompt: prompt.substring(0, 200) + (prompt.length > 200 ? '...' : ''),
            result: result.text.substring(0, 500) + (result.text.length > 500 ? '...' : ''),
            usage: result.usage,
            cost: this.calculateCost(result.usage)
        };

        history.unshift(entry);
        
        // Keep only last 50 entries
        const trimmedHistory = history.slice(0, 50);
        
        localStorage.setItem(LLM_CONFIG.storageKeys.generationHistory, JSON.stringify(trimmedHistory));
    }

    // Get generation history
    getHistory() {
        const historyJson = localStorage.getItem(LLM_CONFIG.storageKeys.generationHistory);
        return historyJson ? JSON.parse(historyJson) : [];
    }

    // Calculate cost from usage
    calculateCost(usage) {
        const config = this.getModelConfig();
        const inputCost = (usage.inputTokens / 1000000) * config.costPer1MTokens.input;
        const outputCost = (usage.outputTokens / 1000000) * config.costPer1MTokens.output;
        return inputCost + outputCost;
    }

    // Clear history
    clearHistory() {
        localStorage.removeItem(LLM_CONFIG.storageKeys.generationHistory);
    }

    // Test API key
    async testApiKey(provider, apiKey) {
        const testPrompt = "Hello! Please respond with 'OK' if you receive this message.";
        
        try {
            const tempApiKeys = { ...this.apiKeys };
            this.apiKeys[provider] = apiKey;
            
            // Find a model for this provider
            const testModel = Object.keys(LLM_CONFIG.models).find(
                key => LLM_CONFIG.models[key].provider === provider
            );
            
            if (!testModel) {
                throw new Error(`No model found for provider: ${provider}`);
            }
            
            const previousModel = this.selectedModel;
            this.selectedModel = testModel;
            
            const result = await this.generateContent(testPrompt, { maxTokens: 50 });
            
            // Restore previous state
            this.selectedModel = previousModel;
            this.apiKeys = tempApiKeys;
            
            return { success: true, message: 'API key is valid!' };
        } catch (error) {
            // Restore previous state
            this.apiKeys = { ...this.apiKeys };
            return { success: false, message: error.message };
        }
    }
}

// Export for global use
const llmService = new LLMService();
