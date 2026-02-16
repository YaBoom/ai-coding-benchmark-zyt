#!/usr/bin/env node

/**
 * AI Coding Benchmark - 主程序
 * 
 * 说实话，这个版本还有很多粗糙的地方：
 * - 错误处理不够完善
 * - 没有持久化存储
 * - 结果评估依赖简单的字符串匹配
 * 
 * 但作为一个实验项目，够用了。
 */

const { GPT53Codex, ClaudeOpus46 } = require('./models');
const tasks = require('./tasks');
const fs = require('fs');
const path = require('path');

// 加载环境变量
require('dotenv').config();

class BenchmarkRunner {
  constructor() {
    this.results = [];
    this.models = [];
    
    // 初始化模型（如果配置了API密钥）
    if (process.env.OPENAI_API_KEY) {
      this.models.push(new GPT53Codex(process.env.OPENAI_API_KEY));
    } else {
      console.log('⚠️ 未配置 OPENAI_API_KEY，跳过 GPT-5.3 Codex 测试');
    }
    
    if (process.env.ANTHROPIC_API_KEY) {
      this.models.push(new ClaudeOpus46(process.env.ANTHROPIC_API_KEY));
    } else {
      console.log('⚠️ 未配置 ANTHROPIC_API_KEY，跳过 Claude Opus 4.6 测试');
    }

    if (this.models.length === 0) {
      console.log('\n❌ 错误：至少需要配置一个API密钥');
      console.log('请复制 .env.example 为 .env 并填入你的API密钥\n');
      process.exit(1);
    }
  }

  async runTask(model, task) {
    console.log(`  📝 测试: ${task.name}`);
    
    const startTime = Date.now();
    const result = await model.generateCode(task.prompt);
    const totalTime = Date.now() - startTime;
    
    if (result.success) {
      console.log(`    ✅ 成功 | 耗时: ${result.latency}ms | Token: ${result.tokens}`);
    } else {
      console.log(`    ❌ 失败 | 错误: ${result.error}`);
    }
    
    return {
      taskId: task.id,
      taskName: task.name,
      model: model.name,
      success: result.success,
      latency: result.latency,
      tokens: result.tokens,
      code: result.code || null,
      error: result.error || null,
      timestamp: new Date().toISOString()
    };
  }

  async runBenchmark(taskType = 'all') {
    console.log('\n🚀 开始 AI 编程模型基准测试\n');
    console.log(`测试模型: ${this.models.map(m => m.name).join(', ')}`);
    console.log(`测试类型: ${taskType}\n`);
    console.log('─'.repeat(60));

    const taskCategories = taskType === 'all' 
      ? Object.keys(tasks) 
      : [taskType];

    for (const category of taskCategories) {
      if (!tasks[category]) {
        console.log(`\n⚠️ 未知任务类型: ${category}`);
        continue;
      }

      console.log(`\n📂 任务类型: ${category.toUpperCase()}`);
      console.log('─'.repeat(60));

      for (const task of tasks[category]) {
        for (const model of this.models) {
          const result = await this.runTask(model, task);
          this.results.push(result);
        }
        console.log('');
      }
    }

    console.log('─'.repeat(60));
    this.generateReport();
  }

  generateReport() {
    console.log('\n📊 测试报告\n');
    
    // 按模型统计
    const modelStats = {};
    
    for (const result of this.results) {
      if (!modelStats[result.model]) {
        modelStats[result.model] = {
          total: 0,
          success: 0,
          totalLatency: 0,
          totalTokens: 0
        };
      }
      
      modelStats[result.model].total++;
      if (result.success) {
        modelStats[result.model].success++;
        modelStats[result.model].totalLatency += result.latency;
        modelStats[result.model].totalTokens += result.tokens || 0;
      }
    }

    // 输出统计
    console.log('模型性能对比:');
    console.log('─'.repeat(60));
    console.log(`| 模型 | 成功率 | 平均延迟 | 平均Token |`);
    console.log('─'.repeat(60));
    
    for (const [model, stats] of Object.entries(modelStats)) {
      const successRate = ((stats.success / stats.total) * 100).toFixed(1);
      const avgLatency = stats.success > 0 
        ? (stats.totalLatency / stats.success).toFixed(0) 
        : 'N/A';
      const avgTokens = stats.success > 0
        ? (stats.totalTokens / stats.success).toFixed(0)
        : 'N/A';
      
      console.log(`| ${model.padEnd(18)} | ${successRate.padStart(5)}% | ${avgLatency.padStart(7)}ms | ${avgTokens.padStart(8)} |`);
    }
    
    console.log('─'.repeat(60));
    
    // 保存详细结果
    this.saveResults();
  }

  saveResults() {
    const resultsDir = path.join(__dirname, '../../results');
    if (!fs.existsSync(resultsDir)) {
      fs.mkdirSync(resultsDir, { recursive: true });
    }
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const resultFile = path.join(resultsDir, `benchmark-${timestamp}.json`);
    
    fs.writeFileSync(resultFile, JSON.stringify({
      timestamp: new Date().toISOString(),
      models: this.models.map(m => m.name),
      results: this.results
    }, null, 2));
    
    console.log(`\n💾 详细结果已保存: ${resultFile}\n`);
  }
}

// 命令行参数处理
const args = process.argv.slice(2);
const taskArg = args.find(arg => arg.startsWith('--task='));
const taskType = taskArg ? taskArg.split('=')[1] : 'all';

// 运行测试
const runner = new BenchmarkRunner();
runner.runBenchmark(taskType).catch(console.error);
