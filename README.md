# AI Coding Benchmark Tool

一个用于对比测试 GPT-5.3 Codex 和 Claude Opus 4.6 编程能力的实验性工具。

> ⚠️ **实验代码警告**：这只是初步探索，代码结构简单，有很多待改进的地方。

## 项目背景

2026年2月初，OpenAI 和 Anthropic 同时发布了各自最强的编程模型：
- **GPT-5.3 Codex** (2月5日)
- **Claude Opus 4.6** (2月5日)

两大模型的对决引发社区热议，但真实体验如何？我决定自己动手测试一下。

## 项目目标

构建一个可以自动测试和对比不同AI编程模型的工具，包含：
- 标准化的代码生成任务
- 可量化的性能指标
- 真实的编程场景测试

## 当前状态

✅ 基础框架搭建完成
✅ 支持多种测试类型（代码生成、Bug修复、重构）
⚠️ 仅支持API调用方式（需要有效的API密钥）
⚠️ 测试结果存在随机性，仅供参考

## 快速开始

```bash
# 安装依赖
npm install

# 配置API密钥
cp .env.example .env
# 编辑 .env 填入你的 API 密钥

# 运行基准测试
npm run benchmark

# 运行特定任务对比
npm run compare:leetcode
```

## 测试任务类型

| 类型 | 描述 | 难度 |
|------|------|------|
| Algorithm | 算法题（LeetCode风格） | ⭐⭐⭐ |
| BugFix | Bug修复任务 | ⭐⭐ |
| Refactor | 代码重构 | ⭐⭐⭐⭐ |
| Architecture | 架构设计 | ⭐⭐⭐⭐⭐ |

## 项目结构

```
ai-coding-benchmark-zyt/
├── src/
│   ├── models/          # AI模型接口
│   ├── tasks/           # 测试任务定义
│   ├── evaluators/      # 结果评估器
│   └── benchmark.js     # 主程序
├── experiments/         # 实验记录
├── benchmarks/          # 测试用例
├── results/             # 测试结果
└── README.md
```

## 已知问题

1. API响应时间受网络影响较大
2. 结果评估依赖LLM，可能不稳定
3. 样本量较小，统计意义有限
4. 暂不支持本地模型

## TODO

- [ ] 增加更多测试场景
- [ ] 支持批量测试和统计分析
- [ ] 添加可视化报告
- [ ] 支持更多模型（Gemini、Llama等）
- [ ] 实现自动化回归测试

## 实验记录

查看 [experiments/](experiments/) 目录了解我的试错过程。

## 免责声明

这只是个人学习项目，结果不代表官方Benchmark。测试数据仅供参考，模型选择请结合实际需求。

## License

MIT

---

**相关文章**: [知乎技术探索笔记 - GPT-5.3 Codex vs Claude Opus 4.6 实战对比](https://zhuanlan.zhihu.com/xxx)
