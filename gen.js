// 사칙연산 문제 만들기 (index.html, study.html 공용)
const MAX_VALUE = 999; // 계산 중간값/정답의 최댓값

const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const PREC = { '+': 1, '-': 1, '×': 2, '÷': 2 };

class Fail extends Error {}
const leaf = v => ({ leaf: true, v });

function node(op, l, r) {
  let v;
  if (op === '+') v = l.v + r.v;
  if (op === '-') v = l.v - r.v;
  if (op === '×') v = l.v * r.v;
  if (op === '÷') {
    if (r.v === 0 || l.v % r.v !== 0) throw new Fail();
    v = l.v / r.v;
  }
  if (v < 0 || v > MAX_VALUE) throw new Fail();
  return { leaf: false, op, l, r, v };
}

// 연산자 n개짜리 식(트리)을 만든다. 나눗셈은 항상 나누어떨어지고, 음수는 나오지 않는다.
function gen(n) {
  if (n === 0) return leaf(rand(2, 30));
  const op = pick(['+', '-', '×', '÷']);
  const ln = rand(0, n - 1), rn = n - 1 - ln;

  if (op === '+') return node('+', gen(ln), gen(rn));

  if (op === '-') {
    let l = gen(ln), r = gen(rn);
    if (r.v > l.v) {
      if (r.leaf) r = leaf(rand(1, Math.max(1, l.v)));
      else if (l.leaf) l = leaf(r.v + rand(1, 30));
      else throw new Fail();
    }
    return node('-', l, r);
  }

  if (op === '×') {
    // 한쪽은 한 자리 수로 해서 너무 어렵지 않게
    if (rn === 0) return node('×', gen(ln), leaf(rand(2, 9)));
    if (ln === 0) return node('×', leaf(rand(2, 9)), gen(rn));
    throw new Fail();
  }

  // ÷
  const r = rn === 0 ? leaf(rand(2, 9)) : gen(rn);
  if (r.v < 2 || r.v > 12) throw new Fail();
  const l = ln === 0 ? leaf(r.v * rand(2, 12)) : gen(ln);
  return node('÷', l, r);
}

// 꼭 필요한 곳에만 괄호를 붙여 식을 글자로 만든다.
function needParens(parent, child, isRight) {
  if (child.leaf) return false;
  if (PREC[child.op] < PREC[parent.op]) return true;
  return isRight && PREC[child.op] === PREC[parent.op] && (parent.op === '-' || parent.op === '÷');
}

function render(t) {
  if (t.leaf) return { text: String(t.v), parens: false };
  const L = render(t.l), R = render(t.r);
  let ls = L.text, rs = R.text, parens = L.parens || R.parens;
  if (needParens(t, t.l, false)) { ls = `(${ls})`; parens = true; }
  if (needParens(t, t.r, true))  { rs = `(${rs})`; parens = true; }
  return { text: `${ls} ${t.op} ${rs}`, parens };
}

// 글자로 된 식("(3 + 4) × 2")을 트리로 바꾼다. 음수가 되거나 나누어떨어지지 않으면 Fail.
function parseExpr(str) {
  const tokens = str.replace(/\*/g, '×').replace(/\//g, '÷').replace(/x/gi, '×')
    .match(/\d+|[+\-×÷()]|\S/g) || [];
  let i = 0;
  const peek = () => tokens[i];
  function factor() {
    const tk = tokens[i++];
    if (tk === '(') { const e = expr(); if (tokens[i++] !== ')') throw new Fail(); return e; }
    if (/^\d+$/.test(tk || '')) return leaf(Number(tk));
    throw new Fail();
  }
  function term() {
    let l = factor();
    while (peek() === '×' || peek() === '÷') { const op = tokens[i++]; l = node(op, l, factor()); }
    return l;
  }
  function expr() {
    let l = term();
    while (peek() === '+' || peek() === '-') { const op = tokens[i++]; l = node(op, l, term()); }
    return l;
  }
  const t = expr();
  if (i !== tokens.length) throw new Fail();
  return t;
}

// 한 가지 연산 (큰 수)
function singleProblem() {
  const op = pick(['+', '-', '×', '÷']);
  let a, b;
  if (op === '+') { a = rand(100, 699); b = rand(100, 299); }
  if (op === '-') { a = rand(300, 999); b = rand(100, a - 1); }
  if (op === '×') { a = rand(12, 99);  b = rand(3, 9); }
  if (op === '÷') { b = rand(3, 9);    a = b * rand(12, 99); }
  const ans = op === '+' ? a + b : op === '-' ? a - b : op === '×' ? a * b : a / b;
  return { text: `${a} ${op} ${b}`, answer: ans };
}

// 혼합 계산 (괄호 있음/없음 지정)
function mixedProblem(wantParens) {
  for (let i = 0; i < 5000; i++) {
    try {
      const t = gen(rand(2, 3));
      const r = render(t);
      // 연산자가 모두 같은 종류인 식은 제외 (혼합 계산이 되도록)
      const ops = new Set(r.text.match(/[+\-×÷]/g));
      if (ops.size < 2) continue;
      if (r.parens !== wantParens) continue;
      // 아이가 실제로 읽는 순서(왼쪽부터)로 다시 계산해도 규칙(음수 없음, 나누어떨어짐, 999 이하)을 지키는지 확인
      const t2 = parseExpr(r.text);
      if (t2.v === t.v) return { text: r.text, answer: t2.v };
    } catch (e) { if (!(e instanceof Fail)) throw e; }
  }
  return { text: '(12 + 8) × 3', answer: 60 };
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(0, i); [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

