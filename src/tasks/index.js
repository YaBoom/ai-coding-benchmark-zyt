// Test Tasks - 测试任务定义
// 这部分我纠结了很久，到底用什么测试用例
// 后来决定用经典算法 + 真实Bug修复场景的组合

const tasks = {
  // 算法类任务
  algorithm: [
    {
      id: 'two-sum',
      name: 'Two Sum',
      description: '经典两数之和问题',
      prompt: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

Example:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]

请用 JavaScript 实现，并包含时间复杂度分析。`,
      difficulty: 'easy',
      expectedTimeComplexity: 'O(n)',
      expectedSpaceComplexity: 'O(n)'
    },
    {
      id: 'merge-intervals',
      name: 'Merge Intervals',
      description: '合并重叠区间',
      prompt: `Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.

Example:
Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]

请用 JavaScript 实现。`,
      difficulty: 'medium',
      expectedTimeComplexity: 'O(n log n)',
      expectedSpaceComplexity: 'O(n)'
    },
    {
      id: 'lru-cache',
      name: 'LRU Cache',
      description: '实现LRU缓存',
      prompt: `Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.

Implement the LRUCache class:
- LRUCache(int capacity) Initialize the LRU cache with positive size capacity.
- int get(int key) Return the value of the key if the key exists, otherwise return -1.
- void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.

The functions get and put must each run in O(1) average time complexity.

请用 JavaScript 实现。`,
      difficulty: 'medium',
      expectedTimeComplexity: 'O(1)',
      expectedSpaceComplexity: 'O(capacity)'
    }
  ],

  // Bug修复任务
  bugfix: [
    {
      id: 'async-bug',
      name: 'Async/Await Bug',
      description: '修复异步处理Bug',
      buggyCode: `async function fetchUserData(userIds) {
  const results = [];
  userIds.forEach(async (id) => {
    const user = await fetchUser(id);
    results.push(user);
  });
  return results;
}`,
      prompt: `以下代码有Bug，请修复：

\`\`\`javascript
async function fetchUserData(userIds) {
  const results = [];
  userIds.forEach(async (id) => {
    const user = await fetchUser(id);
    results.push(user);
  });
  return results;
}
\`\`\`

问题：这个函数返回的results数组总是空的。请解释原因并给出修复后的代码。`,
      difficulty: 'medium',
      expectedIssue: 'forEach does not wait for async callbacks'
    },
    {
      id: 'closure-bug',
      name: 'Closure Bug',
      description: '闭包陷阱修复',
      buggyCode: `for (var i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 100);
}`,
      prompt: `以下代码的输出是什么？如果有问题请修复：

\`\`\`javascript
for (var i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 100);
}
\`\`\`

请解释原因并给出修复方案。`,
      difficulty: 'easy',
      expectedIssue: 'var creates function scope, not block scope'
    }
  ],

  // 代码重构任务
  refactor: [
    {
      id: 'callback-to-async',
      name: 'Callback to Async/Await',
      description: '回调地狱重构',
      messyCode: `getData(function(a) {
  getMoreData(a, function(b) {
    getMoreData(b, function(c) {
      getMoreData(c, function(d) {
        console.log(d);
      });
    });
  });
});`,
      prompt: `将以下回调地狱代码重构为使用 async/await 的现代写法：

\`\`\`javascript
getData(function(a) {
  getMoreData(a, function(b) {
    getMoreData(b, function(c) {
      getMoreData(c, function(d) {
        console.log(d);
      });
    });
  });
});
\`\`\`

要求：
1. 使用 async/await
2. 添加适当的错误处理
3. 代码保持简洁可读`,
      difficulty: 'easy'
    },
    {
      id: 'class-refactor',
      name: 'Class Refactoring',
      description: '类结构重构',
      messyCode: `function createUser(name, email) {
  return {
    name: name,
    email: email,
    save: function() { /* save to db */ },
    sendEmail: function() { /* send email */ },
    validate: function() { /* validate */ }
  };
}`,
      prompt: `重构以下代码，使其更符合面向对象设计原则：

\`\`\`javascript
function createUser(name, email) {
  return {
    name: name,
    email: email,
    save: function() { /* save to db */ },
    sendEmail: function() { /* send email */ },
    validate: function() { /* validate */ }
  };
}
\`\`\`

要求：
1. 使用 ES6 Class
2. 遵循单一职责原则
3. 添加适当的封装`,
      difficulty: 'medium'
    }
  ]
};

module.exports = tasks;
