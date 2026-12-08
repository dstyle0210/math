// 약수·배수 공용 도우미 (frac.js 의 gcd, lcm 을 함께 사용)

function divisors(n) {
  const out = [];
  for (let i = 1; i <= n; i++) if (n % i === 0) out.push(i);
  return out;
}

// n 의 배수를 작은 것부터 k 개
function multiples(n, k) { return Array.from({ length: k }, (_, i) => n * (i + 1)); }

// 곱해서 n 이 되는 짝: 12 → [[1,12],[2,6],[3,4]]
function factorPairs(n) {
  const out = [];
  for (let i = 1; i * i <= n; i++) if (n % i === 0) out.push([i, n / i]);
  return out;
}

// 수 목록을 보여주되 강조할 수는 동그라미 표시
function chips(list, mark = []) {
  return list.map(x => `<span class="chip${mark.includes(x) ? ' on' : ''}">${x}</span>`).join('');
}

// 나눗셈 사다리: 두 수를 공약수(가장 작은 소수부터)로 계속 나눈다.
function ladder(a, b) {
  const rows = [];
  let x = a, y = b;
  for (;;) {
    let p = 0;
    for (let d = 2; d <= Math.min(x, y); d++) if (x % d === 0 && y % d === 0) { p = d; break; }
    if (!p) break;
    rows.push({ p, x, y });
    x /= p; y /= p;
  }
  return { rows, restX: x, restY: y };
}

function ladderHTML(a, b, show = 'both') {
  const L = ladder(a, b);
  let html = '<table class="ladder">';
  L.rows.forEach(r => { html += `<tr><td class="p">${r.p}</td><td class="v">${r.x}</td><td class="v">${r.y}</td></tr>`; });
  html += `<tr><td class="p"></td><td class="v last">${L.restX}</td><td class="v last">${L.restY}</td></tr></table>`;
  const ps = L.rows.map(r => r.p);
  const g = ps.reduce((s, p) => s * p, 1);
  const lines = [];
  if (!ps.length) lines.push(`두 수의 공약수가 1뿐이라서 더 나눌 수 없어요.`);
  if (show !== 'lcm') lines.push(`최대공약수 = 왼쪽 수를 모두 곱해요: ${ps.length ? ps.join(' × ') : '1'} = <b>${g}</b>`);
  if (show !== 'gcd') lines.push(`최소공배수 = 왼쪽 수와 맨 아래 수를 모두 곱해요: ${[...ps, L.restX, L.restY].join(' × ')} = <b>${g * L.restX * L.restY}</b>`);
  return `<div class="ladder-wrap">${html}<div class="ladder-desc">${lines.map(l => `<div>${l}</div>`).join('')}</div></div>`;
}
