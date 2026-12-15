// כלים משותפים לכל המשחק ולכל הנושאים
window.MG = window.MG || {};
MG.topics = [];
MG.registerTopic = function (topic) { MG.topics.push(topic); };

MG.util = {
  rand(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; },
  pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  // ביטוי מתמטי – תמיד משמאל לימין כדי שלא יתהפך בעברית
  m(s) { return `<span class="m" dir="ltr">${s}</span>`; },
  esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
  // שורה של "פס" (מודל פסים): label, מספר חלקים, ערך כל חלק
  bar(label, parts, value, color) {
    let boxes = '';
    for (let i = 0; i < parts; i++) {
      boxes += `<div class="bar-box ${color || 'c1'}">${value === undefined || value === null ? '' : value}</div>`;
    }
    return `<div class="bar-row"><span class="bar-label">${label}</span><div class="bar">${boxes}</div></div>`;
  },
  // קבוצות של אימוג'י – להמחשה
  groups(count, size, emoji) {
    let html = '<div class="groups">';
    for (let g = 0; g < count; g++) {
      html += '<div class="group">' + emoji.repeat(size) + '</div>';
    }
    return html + '</div>';
  },
  // מסיחים ייחודיים, חיוביים ושונים מהתשובה
  cleanDistractors(answer, list, n) {
    const out = [];
    for (const d of list) {
      if (Number.isInteger(d) && d > 0 && d !== answer && !out.includes(d)) out.push(d);
    }
    let k = 1;
    while (out.length < n) {
      const c = answer + (k % 2 ? k : -k) * (answer > 20 ? 2 : 1);
      if (c > 0 && c !== answer && !out.includes(c)) out.push(c);
      k++;
    }
    return MG.util.shuffle(out).slice(0, n);
  }
};
