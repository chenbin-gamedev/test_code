// 解析牌
function parseCard(cardStr) {
  const suit = cardStr[0];
  const value = parseInt(cardStr.slice(1));
  return { suit, value };
}

// 评估牌型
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
      if (b[1] !== a[1]) return b[1] - a[1]; // 先按计数多少排序
      return b[0] - a[0]; // 相同计数按牌面值排序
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
  
  return { type, key };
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

// 获取顺子的最高牌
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

// 比较两手牌
function compareHands(hand1, hand2) {
  if (hand1.type !== hand2.type) {
    return hand2.type - hand1.type;
  }
  
  // 同一类型，比较关键值
  for (let i = 0; i < Math.max(hand1.key.length, hand2.key.length); i++) {
    const v1 = hand1.key[i] || 0;
    const v2 = hand2.key[i] || 0;
    if (v1 !== v2) {
      return v2 - v1;
    }
  }
  
  return 0;
}

// 主程序
const fs = require('fs');

const str = fs.readFileSync('./dev/stdin').toString('ascii').trim();
const lines = str.split('\n');

let n = parseInt(lines[0]);
let hands = [];

for (let i = 1; i <= n; i++) {
  const cardStrs = lines[i].split(' ');
  const cards = cardStrs.map(parseCard);
  const evaluation = evaluateHand(cards);
  hands.push(evaluation);
}

// 创建索引数组并排序
const indices = Array.from({length: n}, (_, i) => i);
indices.sort((i, j) => compareHands(hands[i], hands[j]));

// 输出结果（1-based index）
console.log(indices.map(i => i + 1).join(' '));
