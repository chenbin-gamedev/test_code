// 调试脚本 - 检查特定牌型的评估

function parseCard(cardStr) {
  const suit = cardStr[0];
  const value = parseInt(cardStr.slice(1));
  return { suit, value };
}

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

function getStraightHighCard(sortedValues) {
  // 轮子（A-2-3-4-5）的最高牌是5
  if (sortedValues[0] === 1 && sortedValues[1] === 2 && sortedValues[2] === 3 && 
      sortedValues[3] === 4 && sortedValues[4] === 13) {
    return 5;
  }
  // A高顺子（10-J-Q-K-A）的最高牌是A
  if (sortedValues[0] === 1 && sortedValues[1] === 10 && sortedValues[2] === 11 && 
      sortedValues[3] === 12 && sortedValues[4] === 13) {
    return 14; // 用14表示A高顺子的最高值，使其比其他顺子更强
  }
  return sortedValues[4];
}

function evaluateHand(cards) {
  const values = cards.map(c => c.value);
  const suits = cards.map(c => c.suit);
  
  // 排序值
  const sortedValues = values.slice().sort((a, b) => a - b);
  
  // 统计牌的个数
  const valueCounts = {};
  values.forEach(v => {
    valueCounts[v] = (valueCounts[v] || 0) + 1;
  });
  
  // 是否同花
  const isFlush = new Set(suits).size === 1;
  
  // 是否顺子
  const isStraight = checkStraight(sortedValues);
  
  // 获取计数等级
  const countEntries = Object.entries(valueCounts)
    .map(([value, count]) => [parseInt(value), count])
    .sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return b[0] - a[0];
    });
  
  let type, key;
  
  if (isFlush && isStraight) {
    type = 8; // 同花顺
    key = [getStraightHighCard(sortedValues)];
  } else if (countEntries[0][1] === 4) {
    type = 7; // 四条
    key = [countEntries[0][0], countEntries[1][0]];
  } else if (countEntries[0][1] === 3 && countEntries[1][1] === 2) {
    type = 6; // 葫芦
    key = [countEntries[0][0], countEntries[1][0]];
  } else if (isFlush) {
    type = 5; // 同花
    key = sortedValues.slice().reverse();
  } else if (isStraight) {
    type = 4; // 顺子
    key = [getStraightHighCard(sortedValues)];
  } else if (countEntries[0][1] === 3) {
    type = 3; // 三条
    const kickers = countEntries.slice(1).map(e => e[0]).sort((a, b) => b - a);
    key = [countEntries[0][0], ...kickers];
  } else if (countEntries[0][1] === 2 && countEntries[1][1] === 2) {
    type = 2; // 两对
    const pairs = [countEntries[0][0], countEntries[1][0]].sort((a, b) => b - a);
    const kicker = countEntries[2][0];
    key = [...pairs, kicker];
  } else if (countEntries[0][1] === 2) {
    type = 1; // 一对
    const kickers = countEntries.slice(1).map(e => e[0]).sort((a, b) => b - a);
    key = [countEntries[0][0], ...kickers];
  } else {
    type = 0; // 高牌
    key = sortedValues.slice().reverse();
  }
  
  return { type, key, values, suits, sortedValues, isFlush, isStraight };
}

// 测试用例
const testHands = [
  'h10 h11 h12 h13 h1',  // 应该是同花顺
  's2 s3 s4 s5 s6',       // 顺子
  'c7 c8 c9 c10 c11'      // 顺子
];

console.log('手牌评估调试\n');
testHands.forEach((handStr, idx) => {
  const cards = handStr.split(' ').map(parseCard);
  const eval = evaluateHand(cards);
  
  const typeNames = ['高牌', '一对', '两对', '三条', '顺子', '同花', '葫芦', '四条', '同花顺'];
  
  console.log(`手牌 ${idx + 1}: ${handStr}`);
  console.log(`  值: ${eval.values}`);
  console.log(`  花色: ${eval.suits}`);
  console.log(`  排序后的值: ${eval.sortedValues}`);
  console.log(`  是否同花: ${eval.isFlush}`);
  console.log(`  是否顺子: ${eval.isStraight}`);
  console.log(`  牌型: ${typeNames[eval.type]} (type=${eval.type})`);
  console.log(`  关键值: ${eval.key}`);
  console.log();
});
