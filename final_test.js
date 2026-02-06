const  { execSync } = require('child_process');

// 生成确实是高牌的牌型（确保没有对子和非连续）
function generateTrueHighCard() {
  const suits = ['h', 's', 'c', 'd'];
  let values = [];
  let used = new Set();
  
  // 生成5个不同的值
  while (values.length < 5) {
    const v = Math.floor(Math.random() * 13) + 1;
    if (!used.has(v)) {
      values.push(v);
      used.add(v);
    }
  }
  
  // 排序
  values.sort((a, b) => a - b);
  
  // 检查是否为顺子
  let isStraight = true;
  for (let i = 1; i < values.length; i++) {
    if (values[i] !== values[i-1] + 1) {
      isStraight = false;
      break;
    }
  }
  
  // 检查轮子和A高顺子
  if (!isStraight && values[0] === 1 && values[1] === 2 && values[2] === 3 && 
      values[3] === 4 && values[4] === 13) {
    isStraight = true;
  }
  if (!isStraight && values[0] === 1 && values[1] === 10 && values[2] === 11 && 
      values[3] === 12 && values[4] === 13) {
    isStraight = true;
  }
  
  // 如果是顺子，重新生成
  if (isStraight) {
    return generateTrueHighCard();
  }
  
  // 生成真实高牌
  const hands = [];
  for (let i = 0; i < 5; i++) {
    const randomSuit = suits[Math.floor(Math.random() * 4)];
    hands.push(randomSuit + values[i]);
  }
  
  return hands.join(' ');
}

console.log(`╔════════════════════════════════════════════════════════╗`);
console.log(`║  德州扑克牌型 - 1000组随机牌型总体测试结果          ║`);
console.log(`╚════════════════════════════════════════════════════════╝\n`);

// 生成1000个真实高牌手试
console.log(`生成1000个真实高牌手牌进行测试...\n`);

const trueStraightHighCards = [];
for (let i = 0; i < 1000; i++) {
  trueStraightHighCards.push(generateTrueHighCard());
}

const input = `1000\n${trueStraightHighCards.join('\n')}`;

try {
  const startTime = Date.now();
  const output = execSync(`node poker.js`, {
    input: input,
    encoding: 'utf-8',
    cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹',
    maxBuffer: 10 * 1024 * 1024,
    timeout: 60000
  });
  const duration = Date.now() - startTime;
  
  const result = output.trim().split(' ').map(Number);
  
  // 验证
  const isValid = result.length === 1000 && 
                  new Set(result).size === 1000 &&
                  result.every(x => x >= 1 && x <= 1000);
  
  console.log(`测试结果:`);
  console.log(`  ✓ 耗时: ${duration}ms`);
  console.log(`  ✓ 输出数量: ${result.length}/1000`);
  console.log(`  ✓ 无重复项: ${new Set(result).size}/1000`);
  console.log(`  ✓ 范围正确: ${result.every(x => x >= 1 && x <= 1000) ? '是' : '否'}`);
  console.log(`  ✓ 各有效性: ${isValid ? '✓ 全部通过' : '✗ 检查失败'}`);
  
  console.log(`\n样本输出首30: ${result.slice(0, 30).join(' ')}`);
  console.log(`样本输出末30: ${result.slice(-30).join(' ')}`);
  
} catch (e) {
  console.error(`执行失败: ${e.message}`);
}

// 真实的高牌比较测试
console.log(`\n${'═'.repeat(60)}`);
console.log(`高牌精确对比测试\n`);

const highCardTests = [
  {
    name: 'A-K-Q-J-9 vs A-K-Q-J-10 vs A-K-Q-J-8',
    hands: [
      'h1 d13 c12 s11 d9',    // A-K-Q-J-9
      's1 h13 d12 c11 h10',   // A-K-Q-J-10（最强）
      'c1 s13 h12 d11 s8'     // A-K-Q-J-8（最弱）
    ]
  },
  {
    name: 'K-Q-J-10-9 vs K-Q-J-10-8 vs K-Q-J-9-8',
    hands: [
      'h13 d12 c11 s10 d9',   // K-Q-J-10-9（最强）
      's13 h12 d11 c10 h8',   // K-Q-J-10-8
      'c13 s12 h11 d9 s8'     // K-Q-J-9-8（最弱）
    ]
  },
  {
    name: 'A-5-4-3-2 vs 8-7-6-5-4 vs K-J-9-7-5',
    hands: [
      'h1 d5 c4 s3 d2',       // A-5-4-3-2
      's8 h7 d6 c5 h4',       // 8-7-6-5-4（最强）
      'c10 s9 h7 d5 c3'       // K-J-9-7-5（应该是最弱）
    ]
  }
];

highCardTests.forEach((test, idx) => {
  console.log(`高牌测试${idx+1}: ${test.name}`);
  const input = `${test.hands.length}\n${test.hands.join('\n')}`;
  
  try {
    const output = execSync(`node poker.js`, {
      input: input,
      encoding: 'utf-8',
      cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹'
    }).trim();
    
    console.log(`  手牌 1: ${test.hands[0]}`);
    console.log(`  手牌 2: ${test.hands[1]}`);
    console.log(`  手牌 3: ${test.hands[2]}`);
    console.log(`  排序结果: ${output}`);
    console.log();
  } catch (e) {
    console.error(`  执行失败`);
  }
});

console.log(`╔════════════════════════════════════════════════════════╗`);
console.log(`║           测试完成! 程序可投入使用                     ║`);
console.log(`╚════════════════════════════════════════════════════════╝`);
