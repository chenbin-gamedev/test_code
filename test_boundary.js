const { execSync } = require('child_process');

// 边界值详细测试（使用正确的数字表示）
function testDetailedBoundary() {
  console.log('\n========== 详细边界值测试 ==========\n');
  
  const testCases = [
    {
      name: '皇家同花顺 vs 普通顺子',
      hands: [
        'h10 h11 h12 h13 h1', // 同花顺 10-J-Q-K-A（最强）
        's2 s3 s4 s5 s6',       // 顺子 6（普通）
        'c7 c8 c9 c10 c11'      // 顺子 J
      ]
    },
    {
      name: '轮子同花顺 vs 普通顺子',
      hands: [
        'h1 h2 h3 h4 h5',      // 同花顺 A-2-3-4-5（轮子）
        's6 s7 s8 s9 s10',      // 顺子 10
        'd1 d2 d3 d4 d6'        // 不是顺子，高牌 A-6-4-3-2
      ]
    },
    {
      name: '四条 A vs 四条 2',
      hands: [
        'h1 s1 c1 d1 h2',      // 四条 A-2
        's2 h2 c2 d2 h13',     // 四条 2-K
        'c5 d5 s5 h5 c10'      // 四条 5-10（最强）
      ]
    },
    {
      name: '葫芦 K-K-K-A-A vs K-K-K-Q-Q vs Q-Q-Q-A-A',
      hands: [
        'h13 s13 c13 d1 h1',   // 葫芦 K-K-K-A-A
        's13 h13 c13 d12 h12', // 葫芦 K-K-K-Q-Q
        'c12 d12 s12 h1 c1'    // 葫芦 Q-Q-Q-A-A
      ]
    },
    {
      name: '三条比较：三条 K vs 三条 Q',
      hands: [
        'h13 s13 c13 d1 h2',   // 三条 K-A-2
        's12 h12 c12 d1 h3',   // 三条 Q-A-3
        'c11 d11 s11 h2 d3'    // 三条 J-3-2
      ]
    },
    {
      name: '同花比较：同花 A-K-Q-J-9 vs A-K-Q-J-8',
      hands: [
        'h1 hk hq hj h9',      // 同花 A-K-Q-J-9
        's1 sk sq sj s8',       // 同花 A-K-Q-J-8（更差）
        'c1 ck cq cj c10'       // 同花 A-K-Q-J-10（更强）
      ]
    },
    {
      name: '高牌：A-K-Q-J-10 vs A-K-Q-J-9',
      hands: [
        'h1 hk hq hj d10',     // 高牌 A-K-Q-J-10
        's1 sk sq sj d9',      // 高牌 A-K-Q-J-9（更差）
        'c2 cd cq cj c10'      // 高牌 Q-J-10-2
      ]
    },
    {
      name: '两对：K-K-Q-Q-A vs Q-Q-J-J-A',
      hands: [
        'h13 s13 c12 d12 h1',  // 两对 K-K-Q-Q-A
        's12 h12 c11 d11 h1',  // 两对 Q-Q-J-J-A
        'c13 d13 s11 h11 d1'   // 两对 K-K-J-J-A（应该最强）
      ]
    },
    {
      name: '一对：K-K vs Q-Q',
      hands: [
        'h13 s13 c1 d2 h3',    // 一对 K-A-3-2
        's12 h12 c1 d2 h4',    // 一对 Q-A-4-2
        'c13 d13 s1 h2 d3'     // 一对 K-A-3-2（相同，顺序随意）
      ]
    },
    {
      name: '顺子特殊情况：轮子 vs 最高顺子',
      hands: [
        'h1 h2 h3 h4 h5',      // 轮子（A-2-3-4-5）
        's9 h10 c11 d12 s13',  // 最高顺子（9-10-J-Q-K）
        'd1 s2 c3 h4 d5'       // 轮子（相同）
      ]
    }
  ];
  
  testCases.forEach((testCase, idx) => {
    console.log(`${idx + 1}. ${testCase.name}`);
    console.log('-'.repeat(50));
    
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
      console.log(`  排序: ${output.trim()}`);
    } catch (e) {
      console.error('  执行出错:', e.message);
    }
    console.log();
  });
}

console.log('德州扑克 - 详细边界值测试');
console.log('=============================');
testDetailedBoundary();
console.log('=============================');
console.log('所有边界值测试完成！');
