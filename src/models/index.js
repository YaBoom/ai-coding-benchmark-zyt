// AI Model Interface - 模型接口抽象层
// 说实话，一开始我想直接硬编码API调用，但后来觉得这样太蠢了
// 还是抽象一下，以后加新模型也方便

class AIModel {
  constructor(name, config) {
    this.name = name;
    this.config = config;
  }

  async generateCode(prompt, options = {}) {
    throw new Error('子类必须实现此方法');
  }
}

// GPT-5.3 Codex 接口
// 注意：这是基于OpenAI API的假设实现，实际可能需要调整
class GPT53Codex extends AIModel {
  constructor(apiKey) {
    super('GPT-5.3-Codex', {
      apiKey,
      baseURL: 'https://api.openai.com/v1',
      model: 'gpt-5.3-codex'
    });
  }

  async generateCode(prompt, options = {}) {
    const axios = require('axios');
    
    const startTime = Date.now();
    
    try {
      const response = await axios.post(
        `${this.config.baseURL}/chat/completions`,
        {
          model: this.config.model,
          messages: [
            { role: 'system', content: 'You are a helpful coding assistant. Generate clean, well-documented code.' },
            { role: 'user', content: prompt }
          ],
          temperature: options.temperature || 0.2,
          max_tokens: options.maxTokens || 2000
        },
        {
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const endTime = Date.now();
      
      return {
        success: true,
        code: response.data.choices[0].message.content,
        latency: endTime - startTime,
        tokens: response.data.usage?.total_tokens || 0
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        latency: Date.now() - startTime
      };
    }
  }
}

// Claude Opus 4.6 接口
class ClaudeOpus46 extends AIModel {
  constructor(apiKey) {
    super('Claude-Opus-4.6', {
      apiKey,
      baseURL: 'https://api.anthropic.com/v1',
      model: 'claude-opus-4-6'
    });
  }

  async generateCode(prompt, options = {}) {
    const axios = require('axios');
    
    const startTime = Date.now();
    
    try {
      const response = await axios.post(
        `${this.config.baseURL}/messages`,
        {
          model: this.config.model,
          max_tokens: options.maxTokens || 2000,
          messages: [
            { role: 'user', content: prompt }
          ],
          temperature: options.temperature || 0.2
        },
        {
          headers: {
            'x-api-key': this.config.apiKey,
            'Content-Type': 'application/json',
            'anthropic-version': '2023-06-01'
          }
        }
      );

      const endTime = Date.now();
      
      return {
        success: true,
        code: response.data.content[0].text,
        latency: endTime - startTime,
        tokens: response.data.usage?.input_tokens + response.data.usage?.output_tokens || 0
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        latency: Date.now() - startTime
      };
    }
  }
}

module.exports = { AIModel, GPT53Codex, ClaudeOpus46 };
