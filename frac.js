// 분수 공용 도우미 (fraction-study.html, fraction-practice.html)

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }
function lcm(a, b) { return a / gcd(a, b) * b; }

// 분수를 세로 모양 HTML로: F(3, 4) → 3/4
function F(n, d) { return `<span class="frac"><span>${n}</span><span>${d}</span></span>`; }

// 자연수 + 분수 (대분수) HTML. 분자가 0이면 자연수만, 자연수가 0이면 분수만.
function M(w, n, d) {
  if (!n) return String(w);
  if (!w) return F(n, d);
  return `<span class="mixed">${w}${F(n, d)}</span>`;
}

// 가분수 n/d 를 대분수 HTML로 (n >= d 일 때)
function toMixedHTML(n, d) { return M(Math.floor(n / d), n % d, d); }

// 분수 막대 그림: d칸 중 n칸 색칠. n > d 이면 막대 여러 개.
function bar(n, d, color = '#ff9f43', width = 240) {
  const bars = Math.max(1, Math.ceil(n / d));
  let html = '<div class="bars">';
  for (let b = 0; b < bars; b++) {
    html += `<div class="bar" style="width:${width}px; grid-template-columns:repeat(${d},1fr)">`;
    for (let i = 0; i < d; i++) {
      const filled = b * d + i < n;
      html += `<div style="background:${filled ? color : '#fff'}"></div>`;
    }
    html += '</div>';
  }
  return html + '</div>';
}
