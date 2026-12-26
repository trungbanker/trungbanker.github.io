/* Chế độ bảo trì. Mở lại toàn bộ: đổi ON thành false.
   Mở dần từng mục: thêm đường dẫn vào MO; phần chưa mở trên trang đó khai ở AN. */
(function(){
  var ON=true;
  if(!ON) return;
  var MO=['/chuyen-tien/'];
  var AN={'/chuyen-tien/':'#study-s,#chips,#menu,#burger'};
  var path=location.pathname.replace(/index\.html$/,'');
  var q=(location.search.match(/[?&]xemtruoc=([01])/)||[])[1], see=q==='1';
  try{
    if(q==='1') localStorage.setItem('tb-preview','1');
    if(q==='0') localStorage.removeItem('tb-preview');
    see=see||localStorage.getItem('tb-preview')==='1';
  }catch(e){}
  var st=document.createElement('style');
  if(!see&&MO.indexOf(path)>=0){
    st.textContent=AN[path]+'{display:none!important}';
    document.head.appendChild(st);
    return;
  }
  st.textContent=see
    ?'#mtbar{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#b45309;color:#fff;font:14px/1.4 system-ui,sans-serif;padding:8px 12px;text-align:center}#mtbar a{color:#fff}'
    :'html,body{background:#0f1f33!important}body>*{display:none!important}body>#mt{display:flex!important;flex-direction:column;justify-content:center;align-items:center;min-height:100vh;box-sizing:border-box;padding:24px;text-align:center;color:#fff;font:17px/1.7 system-ui,sans-serif}#mt b{font-size:28px;letter-spacing:2px;margin-bottom:16px}#mt p{margin:4px 0}';
  document.head.appendChild(st);
  document.addEventListener('DOMContentLoaded',function(){
    var d=document.createElement('div');
    d.id=see?'mtbar':'mt';
    d.innerHTML=see
      ?'Đang xem trước. Khách đang thấy trang bảo trì. <a href="?xemtruoc=0">Xem như khách</a>'
      :'<b>TRUNG BANKER</b><p>Trang đang được cập nhật. Vui lòng quay lại sau.</p><p lang="en">We are updating this site. Please check back soon.</p><p lang="zh-CN">网站正在更新，请稍后再访问。</p><p lang="fr">Site en cours de mise à jour. Merci de revenir bientôt.</p><p style="margin-top:24px"><a href="/chuyen-tien/" style="display:inline-block;padding:12px 22px;border-radius:12px;background:#b8914a;color:#0a1f3d;font-weight:700;text-decoration:none">Xem Mục đích chuyển tiền</a></p><p><a href="/chuyen-tien/#funds-s" style="display:inline-block;padding:12px 22px;border-radius:12px;border:2px solid #b8914a;color:#fff;font-weight:700;text-decoration:none">Xem Nguồn tiền hợp pháp</a></p>';
    document.body.appendChild(d);
  });
})();

;(function(){var s=document.createElement("script");s.src="/so.js";s.defer=true;document.head.appendChild(s)})();
