/* Khách xem được toàn bộ trang, TRỪ nội dung Định cư của nước chưa duyệt.
   Duyệt nước nào thì thêm mã vào DUYET: uc, my, anh, phap, new-zealand, canada, duc, singapore.
   TATDC=true: nước chưa duyệt thì ẩn Định cư với MỌI người, kể cả xem bằng link quản trị.
   Đóng cả trang để bảo trì: đổi BAOTRI thành true.
   Xem tất cả: ?xemtruoc=1 ; xem như khách: ?xemtruoc=0 */
(function(){
  var TATHET=false; /* tắt cả trang với MỌI người, kể cả link quản trị; mở lại: đổi thành false */
  var BAOTRI=false;
  var TATDC=true;
  var NUOCMO=['uc','new-zealand','canada','anh','my','phap','duc','singapore']; /* nước đang hiển thị (mọi nội dung), với mọi người; mở thêm: thêm mã vào đây */
  window.TB_MO=NUOCMO;
  var TAMDONG=[]; /* trang tạm đóng với mọi người; mở lại: xóa tên khỏi danh sách */
  var DUYET=['uc','my','anh','phap','new-zealand','canada','duc','singapore'];
  var ALL=['uc','my','anh','phap','new-zealand','canada','duc','singapore'];
  var q=(location.search.match(/[?&]xemtruoc=([01])/)||[])[1], see=q==='1';
  try{
    if(q==='1') localStorage.setItem('tb-preview','1');
    if(q==='0') localStorage.removeItem('tb-preview');
    see=see||localStorage.getItem('tb-preview')==='1';
  }catch(e){}
  if(TATHET) see=false;
  var path=location.pathname.replace(/index\.html$/,'');
  var seg=path.split('/')[1]||'';
  var page=ALL.indexOf(seg)>=0?seg:'';
  var nuoc=page||(seg==='uc-chi-tiet'?'uc':(seg.match(/^(?:chi-tiet|tong-quan|visa|du-hoc|dinh-cu|kham-pha|du-lich)-(.+)$/)||[])[1]||'');
  var DUYETQT=['new-zealand','canada','anh','my','phap','duc','singapore']; /* Định cư chỉ quản trị xem; duyệt cho khách: chuyển mã sang DUYET */
  var dong=ALL.filter(function(c){return DUYET.indexOf(c)<0&&!(see&&DUYETQT.indexOf(c)>=0)});
  var chan=TATHET||(!see&&BAOTRI)||(seg==='dinh-cu-my'&&dong.indexOf('my')>=0&&(TATDC||!see));
  var an_dc=!see||TATDC;
  var tam=TAMDONG.indexOf(seg)>=0; if(tam||(nuoc&&NUOCMO.indexOf(nuoc)<0)) chan=true;
  var st=document.createElement('style'), bar='#mtbar{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#b45309;color:#fff;font:14px/1.4 system-ui,sans-serif;padding:8px 12px;text-align:center}#mtbar a{color:#fff}';
  if(chan){
    st.textContent='html,body{background:#0f1f33!important}body>*{display:none!important}body>#mt{display:flex!important;flex-direction:column;justify-content:center;align-items:center;min-height:100vh;box-sizing:border-box;padding:24px;text-align:center;color:#fff;font:17px/1.7 system-ui,sans-serif}#mt b{font-size:28px;letter-spacing:2px;margin-bottom:16px}#mt p{margin:4px 0}';
  }else if(an_dc){
    var sel=['.mt-an'];
    dong.forEach(function(c){
      if(c==='uc') sel.push('a[href$="uc-chi-tiet/#dinhcu"]');
      else sel.push('a[href$="'+c+'/#prep-s"]:not([href*="du-hoc"]):not([href*="visa"])');
      if(c==='my') sel.push('a[href$="dinh-cu-my/"]');
      sel.push('a[href$="chi-tiet-'+c+'/#settle"]');
    });
    if(nuoc&&dong.indexOf(nuoc)>=0){
      sel.push('a[href="#dinhcu"]','a[href="#settle"]');
      if(page&&page!=='uc') sel.push('#prep-s','a[href="#prep-s"]');
      if(page&&page!=='uc') sel.push('#news-s:has(.card):not(:has(.card:not(.mt-an)))','body:has(#news-s .card):not(:has(#news-s .card:not(.mt-an))) a[href="#news-s"]');
    }
    st.textContent=sel.join(',')+'{display:none!important}'+(see?bar:'');
  }else{
    st.textContent=bar;
  }
  if(!chan) st.textContent+=TAMDONG.map(function(t){return 'a[href$="'+t+'/"]'}).join(',')+(TAMDONG.length?'{display:none!important}':'');
  if(!chan){
    var an_nuoc=[];
    ALL.forEach(function(c){
      if(NUOCMO.indexOf(c)>=0) return;
      an_nuoc.push('a[href$="-'+c+'/"]','a[href*="-'+c+'/#"]','a[href^="'+c+'/"]','a[href^="../'+c+'/"]','a[href^="/'+c+'/"]');
    });
    if(an_nuoc.length) st.textContent+=an_nuoc.join(',')+'{display:none!important}';
  }
  document.head.appendChild(st);
  document.addEventListener('DOMContentLoaded',function(){
    if(see||chan){
      var d=document.createElement('div');
      d.id=chan?'mt':'mtbar';
      d.innerHTML=!chan
        ?(BAOTRI?'Đang xem bằng link quản trị. Khách đang thấy trang tạm đóng. ':TATDC?'Đang xem trước. Mục Định cư chỉ mở cho: '+DUYET.concat(DUYETQT).join(', ')+'. ':dong.length?'Đang xem toàn bộ. Khách chưa thấy mục Định cư của nước chưa duyệt. ':'Đang xem trước. Khách đang thấy toàn bộ trang. ')+'<a href="?xemtruoc=0">Xem như khách</a>'
        :'<b>TRUNG BANKER</b><p>Nội dung đang được cập nhật. Vui lòng quay lại sau.</p><p lang="en">We are updating this page. Please check back soon.</p><p lang="zh-CN">网页正在更新，请稍后再访问。</p><p lang="fr">Page en cours de mise à jour. Merci de revenir bientôt.</p>'+(TATHET?'':'<p style="margin-top:24px"><a href="/" style="display:inline-block;padding:12px 22px;border-radius:12px;background:#b8914a;color:#0a1f3d;font-weight:700;text-decoration:none">Về trang chủ</a></p>');
      document.body.appendChild(d);
    }
    if(chan||!an_dc||!nuoc||dong.indexOf(nuoc)<0) return;
    function an(e){e.classList.add('mt-an')}
    function each(s,f){Array.prototype.forEach.call(document.querySelectorAll(s),f)}
    each('h2#dinhcu,h2#settle',function(h){
      an(h);
      for(var e=h.nextElementSibling;e&&e.tagName!=='H2'&&!/^(nt|note)$/.test(e.className);e=e.nextElementSibling) an(e);
    });
    each('[data-dc]',an); each('a[href="#road"]',an);
    each('.tile',function(t){
      var h=t.querySelector('h3 .vi');
      var s=h?h.textContent.trim():'';
      if(s==='Định cư'||/189|186|858|Gia đình –|[Bb]ảng điểm/.test(s)||t.querySelector('a[href$="#dinhcu"]')) an(t);
    });
    var re=/[Đđ]ịnh cư|thường trú|quốc tịch|[Tt]hẻ xanh|Express Entry|[Bb]ảng điểm|[Tt]hẩm định tay nghề|189, 190|482, 186|NIV/;
    each('.tile dd',function(e){
      var v=e.querySelector('.vi')||e, k=e.previousElementSibling;
      if(re.test(v.textContent)){an(e); if(k&&k.tagName==='DT') an(k)}
    });
    each('#faq-s .card',function(e){if(/xin định cư|đường xin thẻ xanh/.test(e.textContent)) an(e)});
    each('#news-s .card,#news-s li,#faq-s details,details.vc',function(e){
      var h=e.querySelector('summary,b,h3'), v=h&&(h.querySelector('.vi')||h);
      if(v&&re.test(v.textContent)) an(e);
    });
    /* mục Tin mới không còn tin nào thì ẩn luôn tiêu đề và nút trên menu */
    each('h2#news,h2#moi',function(h){
      var con=0;
      for(var e=h.nextElementSibling;e&&e.tagName!=='H2'&&!/^(nt|note)$/.test(e.className);e=e.nextElementSibling) if(!e.classList.contains('mt-an')) con++;
      if(!con){an(h); each('a[href="#'+h.id+'"]',an)}
    });
  });
})();

;(function(){var s=document.createElement("script");s.src="/so.js";s.defer=true;document.head.appendChild(s)})();
