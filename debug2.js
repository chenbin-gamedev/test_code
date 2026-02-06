const readline = require('readline');

// 解析牌
function parseCard(cardStr) {
  const suit = cardStr[0];
  const value = parseInt(cardStr.slice(1));
  return { suit, value };
}

// 检查是否顺子
function checkStraight(sortedValues) {
  // 特殊情况1：A-2-3-4-5（轮子）
  if (sortedValues[0] === 1 && sortedValues[1] === 2 && sortedValues[2] === 3 && 
      sortedValues[3] === 4 && sortedValues[4] === 13) {
    return true;
  }
  
  // 特殊情况2：10-J-Q-K-A（A作为最高）
  if (sortedValues[0] === 1 && sortedValues[1] === 10 && sortedValues[2] === 11 && 
      sortedValues[3] === 12 && sortedValues[4] === 13) {
    return true;
  }
  
  // 普通顺子
  for (let i = 1; i < sortedValues.length; i++) {
    if (sortedValues[i] !== sortedValues[i-1] + 1) {
      return false;
    }
  }
  return true;
}

// 调试特定手牌
const testHands = [
  'h2 h3 h4 h5 h6',      // 应该是同花顺
  's7 s8 s9 s10 s11',    // 顺子
  'h1 hk hq hj h9',      // 应该是A-K-Q-J-9高牌
  's1 sk sq sj d10'      // 应该是A-K-Q-J-10高牌
];

console.log('调试手牌评估：\n');
testHands.forEach((handStr, idx) => {
  const cards = handStr.split(' ').map(parseCard);
  const values = cards.map(c => c.value);
  const suits = cards.map(c => c.suit);
  const sortedValues = values.slice().sort((a, b) => a - b);
  const isFlush = new Set(suits).size === 1;
  const isStraight = checkStraight(sortedValues);
  
  console.log(`手牌${idx+1}: ${handStr}`);
  console.log(`  值: ${values}`);
  console.log(`  花色: ${suits}`);
  console.log(`  排序值: ${sortedValues}`);
  console.log(`  是否同花: ${isFlush}`);
  console.log(`  是否顺子: ${isStraight}`);
  console.log(`  理论应该: ${isFlush && isStraight ? '同花顺' : (isStraight ? '顺子' : (isFlush ? '同花' : '高牌'))}`);
  console.log();
});
