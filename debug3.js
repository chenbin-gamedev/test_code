const { execSync } = require('child_process');

// 测试高牌的具体比较

const testCases = [
  {
    name: '高牌尾部差异',
    hands: [
      'h1 h13 h12 h11 h9',   // A-K-Q-J-9
      's1 s13 s12 s11 d10',  // A-K-Q-J-10（应该最强）
      'c1 c13 c12 c11 h8'    // A-K-Q-J-8（应该最弱）
    ]
  },
  {
    name: '同花顺对比',
    hands: [
      'h2 h3 h4 h5 h6',      // 同花顺 2-3-4-5-6
      's7 s8 s9 s10 s11'     // 同花顺 7-8-9-10-J
    ]
  },
  {
    name: '一对 vs 高牌',
    hands: [
      'h5 s5 c2 d3 h4',      // 一对5 (高牌2-4-3)
      'c6 d7 s8 h9 c10'      // 高牌 10-9-8-7-6
    ]
  }
];

console.log('测试详细分析\n');

testCases.forEach((testCase, idx) => {
  console.log(`\n测试${idx+1}: ${testCase.name}`);
  console.log('─'.repeat(60));
  
  const input = `${testCase.hands.length}\n${testCase.hands.join('\n')}`;
  
  try {
    const output = execSync(`node poker.js`, {
      input: input,
      encoding: 'utf-8',
      cwd: 'c:\\Users\\chenqiwen\\Desktop\\新建文件夹'
    }).trim();
    
    const result = output.split(' ').map(Number);
    
    testCase.hands.forEach((hand, i) => {
      console.log(`  ${i+1}: ${hand}`);
    });
    
    console.log(`\n排序结果: ${output}`);
    console.log('解释:');
    result.forEach((rankValue, position) => {
      console.log(`  第${position+1}强: 第${rankValue}组牌`);
    });
  } catch (e) {
    console.error(`执行出错: ${e.message}`);
  }
});
