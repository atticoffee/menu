/* ↓↓↓ 把 Apps Script 部署後拿到的網址貼在引號裡（結尾是 /exec），只需要改這一行 ↓↓↓ */
const API = 'https://script.google.com/macros/s/AKfycby_gdlHi7kk6pUzBOt66d7jFFHo_0uBT99eXa-dGXyIFOqKcW6L7MvWruJvkl-VTTMw/exec';

/* 以下不用改。還沒貼網址時是「試用模式」：可以隨便玩，資料只留在自己的瀏覽器 */
const DEMO = API === '在這裡貼上網址';
const ready = !DEMO ? Promise.resolve() : new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = 'demo.js'; s.onload = ok; s.onerror = no; document.head.append(s);
  const b = document.createElement('div'); b.textContent = '試用模式：訂單不會真的送出';
  b.style.cssText = 'background:#1E1A17;color:#fff;text-align:center;padding:8px 12px;font-size:14px'; document.body.prepend(b);
});
async function call(a, x) {
  if (DEMO) { await new Promise(r => setTimeout(r, 150)); return JSON.parse(JSON.stringify(demo({ a, ...x }))); }
  const r = await fetch(API, { method: 'POST', body: JSON.stringify({ a, ...x }) });
  return r.json();
}
