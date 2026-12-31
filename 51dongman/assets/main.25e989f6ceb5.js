
(function(){
  "use strict";
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    if(!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if(toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 2200);
  }

  /* 1. 移动端导航折叠 */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  if(navToggle && mainNav){
    navToggle.addEventListener('click', function(){
      var open = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.textContent = open ? '× 收起' : '☰ 导航';
    });
    mainNav.addEventListener('click', function(e){
      if(e.target.tagName === 'A' && window.innerWidth < 900){
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
        navToggle.textContent = '☰ 导航';
      }
    });
  }

  /* 2. 搜索 + 标签筛选 */
  var searchInput = document.getElementById('searchInput');
  var tagRow = document.getElementById('tagRow');
  var grid = document.getElementById('filterGrid');
  var emptyTip = document.getElementById('emptyTip');
  var cards = grid ? Array.prototype.slice.call(grid.querySelectorAll('.card')) : [];
  var activeTag = '全部';

  function applyFilter(){
    var q = (searchInput && searchInput.value ? searchInput.value : '').trim().toLowerCase();
    var visible = 0;
    cards.forEach(function(card){
      var tag = card.getAttribute('data-tag') || '';
      var key = (card.getAttribute('data-key') || '') + ' ' + card.textContent;
      var text = key.toLowerCase();
      var okTag = (activeTag === '全部') || (tag === activeTag);
      var okText = (!q) || text.indexOf(q) !== -1;
      var show = okTag && okText;
      card.style.display = show ? '' : 'none';
      if(show) visible++;
    });
    if(emptyTip) emptyTip.classList.toggle('show', visible === 0);
  }
  if(searchInput){
    searchInput.addEventListener('input', applyFilter);
  }
  if(tagRow){
    tagRow.addEventListener('click', function(e){
      var btn = e.target.closest('.tag');
      if(!btn) return;
      var tags = tagRow.querySelectorAll('.tag');
      tags.forEach(function(t){ t.classList.remove('active'); });
      btn.classList.add('active');
      activeTag = btn.getAttribute('data-tag') || '全部';
      applyFilter();
    });
  }
  applyFilter();

  /* 3. FAQ 展开折叠 */
  var faqList = document.getElementById('faqList');
  if(faqList){
    faqList.addEventListener('click', function(e){
      var btn = e.target.closest('.faq-q');
      if(!btn) return;
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  /* 4. 复制链接 */
  var copyBtn = document.getElementById('copyLink');
  if(copyBtn){
    copyBtn.addEventListener('click', function(){
      var url = window.location.href;
      function done(){ showToast('页面链接已复制'); }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(done).catch(function(){
          fallbackCopy(url, done);
        });
      } else {
        fallbackCopy(url, done);
      }
    });
  }
  function fallbackCopy(text, cb){
    try{
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly','');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      cb();
    }catch(err){
      showToast('复制失败，请手动复制地址栏链接');
    }
  }

  /* 5. 分享提示 */
  var shareBtn = document.getElementById('shareBtn');
  if(shareBtn){
    shareBtn.addEventListener('click', function(){
      if(navigator.share){
        navigator.share({
          title: document.title,
          text: '51动漫官网首页进入免费网站的使用说明与在线观看指南',
          url: window.location.href
        }).catch(function(){ showToast('可通过地址栏分享本页'); });
      } else {
        showToast('可复制地址栏链接分享给好友');
      }
    });
  }

  /* 6. 回到顶部 + 显示控制 */
  var toTop = document.getElementById('toTop');
  var ticking = false;
  function onScroll(){
    if(ticking) return;
    ticking = true;
    window.requestAnimationFrame(function(){
      if(toTop){
        toTop.classList.toggle('show', window.scrollY > 480);
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
  if(toTop){
    toTop.addEventListener('click', function(){
      window.scrollTo({top:0, behavior:'smooth'});
    });
  }
})();
