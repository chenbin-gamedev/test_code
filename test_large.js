const { execSync } = require('child_process');

// 生成随机牌
function generateRandomCard() {
  const suits = ['h', 's', 'c', 'd'];
  const suit = suits[Math.floor(Math.random() * 4)];
  const value = Math.floor(Math.random() * 13) + 1;
  return suit + value;
}

// 生成随机牌型（5张牌，不重复）
function generateRandomHand() {
  const cards = new Set();
  while (cards.size < 5) {
    cards.add(generateRandomCard());
  }
  return Array.from(cards).join(' ');
}

// 测试N个随机牌型
function testRandomHands(count, testName) {
  console.log(`\n========== ${testName} (${count}个牌型) ==========`);
  const hands = [];
  let input = `${count}\n`;
  
  for (let i = 0; i < count; i++) {
    hands.push(generateRandomHand());
  }
  input += hands.join('\n');
  
  try {
    const startTime = Date.now();
    const output = execSync(`node poker.js`, {
      input: input,
      encoding: 'utf-8',
      cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹',
      maxBuffer: 10 * 1024 * 1024
    });
    const duration = Date.now() - startTime;
    
    // 验证输出是否有效
    const result = output.trim().split(' ').map(Number);
    if (result.length === count && new Set(result).size === count && 
        result.every(x => x >= 1 && x <= count)) {
      console.log(`✓ 输出有效 - 耗时: ${duration}ms`);
      console.log(`  输出首20个: ${result.slice(0, 20).join(' ')}`);
    } else {
      console.log(`✗ 输出无效`);
      console.log(`  输出: ${output.substring(0, 100)}`);
    }
  } catch (e) {
    console.error('执行出错:', e.message);
  }
}

// 高牌详细测试
function testHighCardDetailed() {
  console.log('\n========== 高牌详细测试 (高牌之间的细微差别) ==========\n');
  
  const testCases = [
    {
      name: '两张最强高牌（都是A-K开头）',
      hands: [
        'h1 hk hq hj d9',      // A-K-Q-J-9
        's1 sk sq sj d8',       // A-K-Q-J-8（更弱）
        'c1 ck cq cj d10'       // A-K-Q-J-10（更强）
      ]
    },
    {
      name: '最强vs最弱高牌',
      hands: [
        'h1 hk hq hj h10',     // A-K-Q-J-10（最强）
        's2 s3 s4 s5 s7',      // 7-5-4-3-2（最弱）
        'd6 d7 d8 d9 dj'       // J-9-8-7-6
      ]
    },
    {
      name: '高牌尾牌比较',
      hands: [
        'h1 hk hq hj h9',      // A-K-Q-J-9
        's1 hk sq sj h9',      // A-K-Q-J-9（花色不同，牌力相同）
        'c1 ck cq cj h8'       // A-K-Q-J-8（最弱）
      ]
    },
    {
      name: '第四张牌决定胜负',
      hands: [
        'h1 hk hq d10 hj',     // A-K-Q-J-10
        's1 sk sq d9 sj',      // A-K-Q-J-9（少1点）
        'c1 ck cq d9 cj'       // A-K-Q-J-9（相同）
      ]
    },
    {
      name: '第五张牌决定胜负',
      hands: [
        'h1 hk hq hj d9',      // A-K-Q-J-9
        's1 sk sq sj d8',      // A-K-Q-J-8
        'c1 ck cq cj d7'       // A-K-Q-J-7
      ]
    },
    {
      name: '中间牌差异',
      hands: [
        'h1 hk h10 hj h9',     // A-K-J-10-9
        's1 sk h9 sj s8',      // A-K-J-9-8
        'c1 ck h9 cj c8'       // A-K-J-9-8（相同）
      ]
    }
  ];
  
  testCases.forEach((testCase, idx) => {
    console.log(`${idx + 1}. ${testCase.name}`);
    console.log('-'.repeat(60));
    
    const input = `${testCase.hands.length}\n${testCase.hands.join('\n')}`;
    
    try {
      const output = execSync(`node poker.js`, {
        input: input,
        encoding: 'utf-8',
        cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹'
      });
      
      testCase.hands.forEach((hand, i) => {
        console.log(`  ${i + 1}: ${hand}`);
      });
      console.log(`  排序结果: ${output.trim()}`);
    } catch (e) {
      console.error('  执行出错:', e.message);
    }
    console.log();
  });
}

// 统计牌型分布
function analyzeHandDistribution(count) {
  console.log(`\n========== 牌型分布统计 (样本: ${count}个) ==========\n`);
  
  const hands = [];
  let input = `${count}\n`;
  
  for (let i = 0; i < count; i++) {
    hands.push(generateRandomHand());
  }
  input += hands.join('\n');
  
  // 运行poker程序同时分析
  const typeNames = ['高牌', '一对', '两对', '三条', '顺子', '同花', '葫芦', '四条', '同花顺'];
  const typeCount = new Array(9).fill(0);
  
  try {
    // 这里我们用一个简化的方式来分析
    // 实际上应该修改poker.js来输出牌型信息，但为了不改动主程序，我们这里只输出运行成功
    const output = execSync(`node poker.js`, {
      input: input,
      encoding: 'utf-8',
      cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹',
      maxBuffer: 10 * 1024 * 1024
    });
    
    const result = output.trim().split(' ').map(Number);
    if (result.length === count && new Set(result).size === count) {
      console.log(`✓ ${count}个随机牌型排序完成`);
      console.log(`  有效性验证: 通过`);
      console.log(`  输出范围: 1-${count}`);
      console.log(`  无重复项: 是`);
      console.log(`  \n  注: 具体牌型分布需要分析输入的牌组`);
    }
  } catch (e) {
    console.error('执行出错:', e.message);
  }
}

// 运行压力测试
function stressTest() {
  console.log('\n========== 压力测试 ==========');
  
  const testSizes = [100, 250, 500, 1000];
  
  testSizes.forEach((size, idx) => {
    testRandomHands(size, `测试${idx + 1}-${size}个牌型`);
  });
}

console.log('╔════════════════════════════════════════════════════╗');
console.log('║   德州扑克牌型比较 - 大规模测试与高牌分析          ║');
console.log('╚════════════════════════════════════════════════════╝');

// 运行压力测试
stressTest();

// 高牌详细测试
testHighCardDetailed();

// 牌型分布分析
analyzeHandDistribution(1000);

console.log('\n╔════════════════════════════════════════════════════╗');
console.log('║               所有测试完成！                        ║');
console.log('╚════════════════════════════════════════════════════╝\n');
