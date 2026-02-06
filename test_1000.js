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

console.log('╔════════════════════════════════════════════╗');
console.log('║     德州扑克 - 1000组牌型测试             ║');
console.log('╚════════════════════════════════════════════╝\n');

// 生成1000个随机牌型
const hands = [];
let input = '1000\n';

console.log('正在生成1000组随机牌型...');
for (let i = 0; i < 1000; i++) {
  hands.push(generateRandomHand());
}
input += hands.join('\n');

console.log('✓ 生成完成\n');

try {
  console.log('正在排序...');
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
  const isValidLength = result.length === 1000;
  const isNoDuplicate = new Set(result).size === 1000;
  const isValidRange = result.every(x => x >= 1 && x <= 1000);
  
  console.log(`\n✓ 排序完成 (耗时: ${duration}ms)\n`);
  
  console.log('验证结果：');
  console.log(`  • 输出数量: ${result.length}/1000 ${isValidLength ? '✓' : '✗'}`);
  console.log(`  • 无重复项: ${new Set(result).size}/1000 ${isNoDuplicate ? '✓' : '✗'}`);
  console.log(`  • 范围正确: ${isValidRange ? '✓' : '✗'}`);
  
  const allValid = isValidLength && isNoDuplicate && isValidRange;
  console.log(`\n总体结果: ${allValid ? '✅ 全部通过' : '❌ 检查失败'}\n`);
  
  console.log('排序结果首30:', result.slice(0, 30).join(' '));
  console.log('排序结果末30:', result.slice(-30).join(' '));
  
} catch (e) {
  console.error(`✗ 执行失败: ${e.message}`);
}

console.log('\n╔════════════════════════════════════════════╗');
console.log('║            测试完成！                      ║');
console.log('╚════════════════════════════════════════════╝');
