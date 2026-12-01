/* MeltPet — 「Cite This Tool」复制按钮
 *
 * 只被 4 个计算器页引用（cat-calorie-calculator / toxic-food-checker /
 * cat-food-carb-calculator / dog-food-cost-calculator）。
 *
 * 为什么是外链而不是内联：
 *   _editor 的保存校验明确拒绝正文里出现 <script>（防止脚本被注入文章内容），
 *   内联写法会让这 4 页在编辑器里打不开、存不了。脚本必须待在编辑区之外。
 *
 * 复制内容取自元素的 innerText，压缩空白后写入剪贴板。
 * 失败时回退到 execCommand（老浏览器 / 非安全上下文）。
 */
(function () {
  'use strict';

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { legacy(text, done); });
    } else {
      legacy(text, done);
    }
  }

  function legacy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    // execCommand 失败时返回 false 而不抛异常 —— 不能无条件调 done()，
    // 否则按钮会显示 Copied 但剪贴板是空的（假成功）。
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (ok) done();
  }

  function bind() {
    var btns = document.querySelectorAll('.cite-copy');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var el = document.getElementById(this.getAttribute('data-target'));
        if (!el) return;
        var text = el.innerText.replace(/\s+/g, ' ').trim();
        var btn = this;
        var orig = btn.getAttribute('data-label') || btn.textContent;
        btn.setAttribute('data-label', orig);
        copyText(text, function () {
          btn.textContent = 'Copied';
          setTimeout(function () { btn.textContent = orig; }, 1500);
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
