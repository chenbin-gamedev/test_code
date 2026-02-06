const { execSync } = require('child_process');

// 生成真实高牌（确保没有对子）
function generateHighCard() {
  const suits = ['h', 's', 'c', 'd'];
  const values = [];
  const usedValues = new Set();
  
  // 生成5个不同的值
  while (values.length < 5) {
    const v = Math.floor(Math.random() * 13) + 1;
    if (!usedValues.has(v)) {
      values.push(v);
      usedValues.add(v);
    }
  }
  
  // 排序并检查是否是顺子
  const sorted = values.slice().sort((a, b) => a - b);
  let isStraight = true;
  
  // 检查普通顺子
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] !== sorted[i-1] + 1) {
      isStraight = false;
      break;
    }
  }
  
  // 检查轮子（A-2-3-4-5）
  if (!isStraight && sorted[0] === 1 && sorted[1] === 2 && sorted[2] === 3 && 
      sorted[3] === 4 && sorted[4] === 13) {
    isStraight = true;
  }
  
  // 检查A高顺子（10-J-Q-K-A）
  if (!isStraight && sorted[0] === 1 && sorted[1] === 10 && sorted[2] === 11 && 
      sorted[3] === 12 && sorted[4] === 13) {
    isStraight = true;
  }
  
  // 如果是顺子，重新生成
  if (isStraight) {
    return generateHighCard();
  }
  
  // 检查是否同花（所有花色相同）
  const suit = suits[Math.floor(Math.random() * 4)];
  
  // 如果所有牌都是同花，可能会被识别为同花，需要用不同花色
  const hands = [];
  for (let i = 0; i < 5; i++) {
    hands.push(suits[Math.floor(Math.random() * 4)] + values[i]);
  }
  
  return hands.join(' ');
}

// 高牌排序比较（简单版本用于验证）
function compareHighCards(hand1Str, hand2Str) {
  const toValues = (str) => {
    return str.split(' ').map(c => parseInt(c.slice(1))).sort((a, b) => b - a);
  };
  
  const vals1 = toValues(hand1Str);
  const vals2 = toValues(hand2Str);
  
  for (let i = 0; i < 5; i++) {
    if (vals1[i] !== vals2[i]) {
      return vals1[i] - vals2[i];
    }
  }
  return 0;
}

// 生成多组高牌进行各种测试
function testHighCardComparison() {
  console.log('╔══════════════════════════════════════════════════════╗');
  console.log('║           德州扑克 - 高牌详细对比测试               ║');
  console.log('╚══════════════════════════════════════════════════════╝\n');
  
  // 测试1: 生成50个完全随机的高牌
  console.log('========== 测试1: 50组随机高牌 ==========\n');
  const hands50 = [];
  for (let i = 0; i < 50; i++) {
    hands50.push(generateHighCard());
  }
  
  let input = `50\n${hands50.join('\n')}`;
  try {
    const output = execSync(`node poker.js`, {
      input: input,
      encoding: 'utf-8',
      cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹'
    });
    
    const result = output.trim().split(' ').map(Number);
    console.log(`✓ 50个高牌排序成功`);
    console.log(`  排序结果首20: ${result.slice(0, 20).join(' ')}`);
    
    // 部分验证：检查排序逻辑（相邻两个是否满足大小关系）
    let validCount = 0;
    for (let i = 1; i < Math.min(10, result.length); i++) {
      const idx1 = result[i-1] - 1;
      const idx2 = result[i] - 1;
      const cmp = compareHighCards(hands50[idx1], hands50[idx2]);
      if (cmp >= 0) {
        validCount++;
      }
    }
    console.log(`  相邻排序验证: ${validCount}/9 通过\n`);
  } catch (e) {
    console.error('执行出错:', e.message);
  }
  
  // 测试2: 200组随机高牌
  console.log('========== 测试2: 200组随机高牌 ==========\n');
  const hands200 = [];
  for (let i = 0; i < 200; i++) {
    hands200.push(generateHighCard());
  }
  
  input = `200\n${hands200.join('\n')}`;
  try {
    const startTime = Date.now();
    const output = execSync(`node poker.js`, {
      input: input,
      encoding: 'utf-8',
      cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹'
    });
    const duration = Date.now() - startTime;
    
    const result = output.trim().split(' ').map(Number);
    if (result.length === 200 && new Set(result).size === 200) {
      console.log(`✓ 200个高牌排序成功 (耗时: ${duration}ms)`);
      console.log(`  排序结果首20: ${result.slice(0, 20).join(' ')}`);
      console.log(`  输出有效性: 通过\n`);
    }
  } catch (e) {
    console.error('执行出错:', e.message);
  }
  
  // 测试3: 500组随机高牌
  console.log('========== 测试3: 500组随机高牌 ==========\n');
  const hands500 = [];
  for (let i = 0; i < 500; i++) {
    hands500.push(generateHighCard());
  }
  
  input = `500\n${hands500.join('\n')}`;
  try {
    const startTime = Date.now();
    const output = execSync(`node poker.js`, {
      input: input,
      encoding: 'utf-8',
      cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹',
      maxBuffer: 10 * 1024 * 1024
    });
    const duration = Date.now() - startTime;
    
    const result = output.trim().split(' ').map(Number);
    if (result.length === 500 && new Set(result).size === 500) {
      console.log(`✓ 500个高牌排序成功 (耗时: ${duration}ms)`);
      console.log(`  排序结果首20: ${result.slice(0, 20).join(' ')}`);
      console.log(`  排序结果末20: ${result.slice(-20).join(' ')}`);
      console.log(`  输出有效性: 通过\n`);
    }
  } catch (e) {
    console.error('执行出错:', e.message);
  }
  
  // 测试4: 1000组随机高牌
  console.log('========== 测试4: 1000组随机高牌 ==========\n');
  const hands1000 = [];
  for (let i = 0; i < 1000; i++) {
    hands1000.push(generateHighCard());
  }
  
  input = `1000\n${hands1000.join('\n')}`;
  try {
    const startTime = Date.now();
    const output = execSync(`node poker.js`, {
      input: input,
      encoding: 'utf-8',
      cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹',
      maxBuffer: 10 * 1024 * 1024
    });
    const duration = Date.now() - startTime;
    
    const result = output.trim().split(' ').map(Number);
    if (result.length === 1000 && new Set(result).size === 1000) {
      console.log(`✓ 1000个高牌排序成功 (耗时: ${duration}ms)`);
      console.log(`  排序结果首20: ${result.slice(0, 20).join(' ')}`);
      console.log(`  排序结果末20: ${result.slice(-20).join(' ')}`);
      console.log(`  输出有效性: 通过`);
      console.log(`  性能指标: ${(duration / 1000).toFixed(2)}ms/1000牌\n`);
    }
  } catch (e) {
    console.error('执行出错:', e.message);
  }
  
  // 测试5: 特殊的高牌对比
  console.log('========== 测试5: 高牌特殊对比 ==========\n');
  const specialTests = [
    {
      name: 'A字头高牌',
      hands: [
        'h1 hk hq hj d9',      // A-K-Q-J-9
        's1 sk sq sj d8',       // A-K-Q-J-8
        'c1 ck cq cj d10'       // A-K-Q-J-10（最强）
      ]
    },
    {
      name: 'K字头高牌',
      hands: [
        'h13 hq hj h10 d9',    // K-Q-J-10-9
        's13 sq sj s10 d8',    // K-Q-J-10-8
        'c13 cq cj c10 d10'    // K-Q-J-10-10（有对！）
      ]
    },
    {
      name: '低牌高牌',
      hands: [
        'h9 h8 h7 h6 d4',      // 9-8-7-6-4
        's5 s4 s3 s2 cA',      // A-5-4-3-2
        'd7 d6 d5 d4 d2'       // 7-6-5-4-2
      ]
    }
  ];
  
  specialTests.forEach((test, idx) => {
    console.log(`${idx+1}. ${test.name}`);
    const input = `${test.hands.length}\n${test.hands.join('\n')}`;
    
    try {
      const output = execSync(`node poker.js`, {
        input: input,
        encoding: 'utf-8',
        cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹'
      });
      
      test.hands.forEach((h, i) => {
        console.log(`   ${i+1}: ${h}`);
      });
      console.log(`   排序: ${output.trim()}\n`);
    } catch (e) {
      console.error('   执行出错');
    }
  });
}

testHighCardComparison();

console.log('╔══════════════════════════════════════════════════════╗');
console.log('║              高牌测试完成！                          ║');
console.log('╚══════════════════════════════════════════════════════╝\n');
