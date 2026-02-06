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

// 测试随机牌型
function testRandomHands(count) {
  console.log(`\n========== 测试 ${count} 个随机牌型 ==========`);
  const hands = [];
  let input = `${count}\n`;
  
  for (let i = 0; i < count; i++) {
    hands.push(generateRandomHand());
  }
  input += hands.join('\n');
  
  try {
    const output = execSync(`node poker.js`, {
      input: input,
      encoding: 'utf-8',
      cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹'
    });
    
    console.log('输入牌型：');
    hands.forEach((hand, i) => {
      console.log(`${i + 1}: ${hand}`);
    });
    console.log('\n输出排序：');
    console.log(output.trim());
    
    // 验证输出是否有效
    const result = output.trim().split(' ').map(Number);
    if (result.length === count && new Set(result).size === count && 
        result.every(x => x >= 1 && x <= count)) {
      console.log('✓ 输出有效\n');
    } else {
      console.log('✗ 输出无效\n');
    }
  } catch (e) {
    console.error('执行出错:', e.message);
  }
}

// 边界值测试
function testBoundaryHands() {
  console.log('\n========== 边界值测试 ==========\n');
  
  const testCases = [
    {
      name: '皇家同花顺（最强）',
      hands: [
        'h10 hj hq hk h1', // 同花顺（10-J-Q-K-A）
        's2 s3 s4 s5 s6',
        'c7 c8 c9 c10 cj'
      ]
    },
    {
      name: '轮子同花顺（特殊）',
      hands: [
        'h1 h2 h3 h4 h5', // 同花顺（A-2-3-4-5，最低）
        's6 s7 s8 s9 s10',
        'd1 d2 d3 d4 d6'   // A-2-3-4-6，普通顺子
      ]
    },
    {
      name: '四条与葫芦',
      hands: [
        'h5 s5 c5 d5 h1',    // 四条 5
        'h6 s6 c6 d9 h9',    // 葫芦 6-6-6-9-9
        's1 h1 c1 d1 h2'     // 四条 A（更强）
      ]
    },
    {
      name: '同花与顺子',
      hands: [
        'h1 h3 h5 h7 h9',    // 同花 A-9-7-5-3
        's2 s3 s4 s5 s6',    // 顺子 6
        'c1 c2 c3 c4 c5'     // 同花顺 5（最强）
      ]
    },
    {
      name: '高牌比较',
      hands: [
        'h1 s2 c3 d4 h6',    // A-6-4-3-2
        'h1 s2 c3 d4 h5',    // A-5-4-3-2
        's1 h3 c5 d7 h9'     // A-9-7-5-3
      ]
    },
    {
      name: '两对与一对',
      hands: [
        'h5 s5 c6 d6 h1',    // 两对 6-5-A
        'h7 s7 c7 d2 h3',    // 三条 7
        's1 h1 c2 d3 h4'     // 一对 A-4-3-2
      ]
    },
    {
      name: '同一牌型不同大小',
      hands: [
        'h1 s2 c4 d3 h5',    // 顺子 5（轮子）
        'd1 h2 s3 c4 h5',    // 顺子 5（轮子，相同）
        's6 c7 d8 h9 s10'    // 顺子 10（更强）
      ]
    }
  ];
  
  testCases.forEach(testCase => {
    console.log(`\n--- ${testCase.name} ---`);
    
    const input = `${testCase.hands.length}\n${testCase.hands.join('\n')}`;
    
    try {
      const output = execSync(`node poker.js`, {
        input: input,
        encoding: 'utf-8',
        cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹'
      });
      
      testCase.hands.forEach((hand, i) => {
        console.log(`${i + 1}: ${hand}`);
      });
      console.log('排序结果:', output.trim());
    } catch (e) {
      console.error('执行出错:', e.message);
    }
  });
}

// 运行测试
console.log('德州扑克牌型比较 - 测试套件');
console.log('================================');

// 测试随机牌型（多次）
testRandomHands(10);
testRandomHands(20);
testRandomHands(50);
testRandomHands(100);

// 测试边界值
testBoundaryHands();

console.log('\n================================');
console.log('所有测试完成！');
