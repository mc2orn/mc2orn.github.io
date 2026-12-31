
(function(){
  "use strict";

  /* 1. 移动端导航折叠 */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  navToggle.addEventListener('click', function(){
    var open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.textContent = open ? '收起' : '菜单';
  });
  siteNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 900){
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
      navToggle.textContent = '菜单';
    }
  });

  /* 2. 搜索与标签筛选 */
  var searchInput = document.getElementById('searchInput');
  var searchBtn = document.getElementById('searchBtn');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#galleryGrid .card'));
  var emptyTip = document.getElementById('emptyTip');
  var currentTag = 'all';

  function applyFilter(){
    var q = searchInput.value.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function(card){
      var tags = card.getAttribute('data-tags') || '';
      var kw = card.getAttribute('data-keywords') || '';
      var text = (card.textContent + ' ' + kw).toLowerCase();
      var tagOk = (currentTag === 'all') || (tags.split(' ').indexOf(currentTag) > -1);
      var qOk = (!q) || text.indexOf(q) > -1;
      var ok = tagOk && qOk;
      card.style.display = ok ? '' : 'none';
      if(ok) visible++;
    });
    emptyTip.classList.toggle('show', visible === 0);
  }

  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.classList.remove('active'); });
      chip.classList.add('active');
      currentTag = chip.getAttribute('data-tag');
      applyFilter();
    });
  });
  searchInput.addEventListener('input', applyFilter);
  searchBtn.addEventListener('click', function(){
    applyFilter();
    if(searchInput.value.trim()){
      showToast('已按「' + searchInput.value.trim() + '」筛选');
    }else{
      showToast('请输入要搜索的关键词');
    }
  });
  searchInput.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){
      e.preventDefault();
      searchBtn.click();
    }
  });

  /* 3. Toast */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){
      toastEl.classList.remove('show');
    }, 2000);
  }

  /* 4. 点赞 / 收藏 / 分享 / 复制链接 */
  document.querySelectorAll('.like-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var base = parseInt(btn.getAttribute('data-count'), 10) || 0;
      var on = btn.getAttribute('data-on') === '1';
      var next = on ? base : base + 1;
      btn.setAttribute('data-on', on ? '0' : '1');
      btn.setAttribute('aria-pressed', on ? 'false' : 'true');
      btn.innerHTML = '♥ 点赞 <b>' + next + '</b>';
      btn.style.color = on ? '' : 'var(--brand)';
      showToast(on ? '已取消点赞' : '感谢点赞');
    });
  });

  document.querySelectorAll('.fav-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var on = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', on ? 'false' : 'true');
      btn.textContent = on ? '☆ 收藏' : '★ 已收藏';
      showToast(on ? '已取消收藏' : '已加入收藏');
    });
  });

  document.querySelectorAll('.share-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var url = window.location.href;
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(function(){
          showToast('链接已复制，可分享给朋友');
        }).catch(function(){
          showToast('分享提示：请手动复制地址栏链接');
        });
      }else{
        showToast('分享提示：请手动复制地址栏链接');
      }
    });
  });

  /* 5. FAQ 展开折叠 */
  document.querySelectorAll('.faq-item').forEach(function(item){
    var q = item.querySelector('.faq-q');
    q.addEventListener('click', function(){
      var open = item.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* 6. 投稿弹窗 */
  var modalMask = document.getElementById('modalMask');
  var modalClose = document.getElementById('modalClose');
  var openSubmit = document.getElementById('openSubmit');
  var submitSend = document.getElementById('submitSend');
  function openModal(){
    modalMask.classList.add('show');
    document.getElementById('submitTitle').focus();
  }
  function closeModal(){
    modalMask.classList.remove('show');
  }
  openSubmit.addEventListener('click', openModal);
  modalClose.addEventListener('click', closeModal);
  modalMask.addEventListener('click', function(e){
    if(e.target === modalMask) closeModal();
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modalMask.classList.contains('show')) closeModal();
  });
  submitSend.addEventListener('click', function(){
    var t = document.getElementById('submitTitle').value.trim();
    if(!t){
      showToast('请先填写投稿主题');
      document.getElementById('submitTitle').focus();
      return;
    }
    closeModal();
    showToast('投稿已提交，编辑部会尽快联系你');
    document.getElementById('submitTitle').value = '';
    document.getElementById('submitContent').value = '';
  });

  /* 7. 回到顶部 */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function(){
    if(window.scrollY > 320) toTop.classList.add('show');
    else toTop.classList.remove('show');
  }, {passive:true});
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });

})();
