/* 9:16 VFX layer only — no gameplay/value/save changes */
(function(){
 function sparks(color){
  var layer=document.getElementById('vfxLayer'); if(!layer)return;
  var colors=color?[color,'#fff',color,'#ffd76a']:['#7ae6ff','#ffd76a','#fff','#4be8ff'];
  for(var i=0;i<14;i++){
   var s=document.createElement('span'); s.className='vfx-spark';
   var c=colors[i%colors.length]; s.style.background=c; s.style.color=c;
   s.style.left=(38+Math.random()*24)+'%'; s.style.bottom=(30+Math.random()*18)+'%';
   s.style.setProperty('--dx',((Math.random()-.5)*36)+'cqw');
   s.style.setProperty('--dy',(-(6+Math.random()*20))+'cqw');
   layer.appendChild(s); setTimeout(function(n){n.remove();},650,s);
  }
  var stage=document.getElementById('battleStage');
  if(stage){stage.classList.remove('shake');void stage.offsetWidth;stage.classList.add('shake');}
  var av=document.getElementById('enemyAvatar');
  if(av){av.classList.remove('enemy-hit');void av.offsetWidth;av.classList.add('enemy-hit');}
 }
 document.addEventListener('click',function(ev){
  var card=ev.target.closest && ev.target.closest('.skill-card.playable');
  if(card){var m=card.dataset&&card.dataset.theme;
   var cmap={fire:'#ff7a3c',ice:'#4be8ff',water:'#4be8ff',wind:'#6dffa8',earth:'#ffb84d',light:'#ffe98a',dark:'#c07aff',neutral:'#ffd76a'};
   setTimeout(function(){sparks(cmap[m]);},30);}
 },true);
})();
/* round4: treasure/reward copy must match actual option count (display only) */
(function(){
 function fixArtifact(){
  var m=document.getElementById('artifactModal'); if(!m||!m.classList.contains('open'))return;
  var cards=m.querySelectorAll('#artifactChoiceGrid .artifact-choice-card');
  var n=cards.length; if(!n)return;
  var t=document.getElementById('artifactModalTitle'), s=document.getElementById('artifactModalSub');
  if(t){var want=n>1?(' — '+n+' 選 1'):' — 秘寶入手';
   if(!t.textContent.endsWith(want)){var base=t.textContent.replace(/\s*[—-]\s*\d+\s*選\s*1\s*$/,'').replace(/\s*\d+\s*選\s*1\s*$/,'').replace(/\s*[—-]\s*秘寶入手\s*$/,'').replace(/\s*秘寶入手\s*$/,'');
   t.textContent=base+want;}}
  if(s&&n<3&&!/寶物池/.test(s.textContent)){
   s.textContent=s.textContent.replace(/以下\s*\d+\s*件/,'以下 '+n+' 件')
     +'（寶物池只剩 '+n+' 件未收集，所以今次係 '+n+' 選 1，唔係 3 選 1。）';}
 }
 function fixReward(){
  var m=document.getElementById('rewardModal'); if(!m||!m.classList.contains('open'))return;
  var n=m.querySelectorAll('#rewardGrid .skill-card, .reward-grid .skill-card').length;
  var s=document.getElementById('rewardSub');
  if(s&&n&&n!==3&&!/實際/.test(s.textContent))s.innerHTML+='（今次實際有 <strong>'+n+' 張</strong>獎勵卡可揀。）';
 }
 var obs=new MutationObserver(function(){fixArtifact();fixReward();});
 document.addEventListener('DOMContentLoaded',function(){
  obs.observe(document.body,{subtree:true,attributes:true,attributeFilter:['class'],childList:true});
  fixArtifact();fixReward();});
 setInterval(function(){fixArtifact();fixReward();},600);
})();

/* round6: HUD player name display trim (display only) */
setInterval(function(){var n=document.getElementById('playerName');
 if(n&&/\(你\)\s*$/.test(n.textContent))n.textContent=n.textContent.replace(/\s*\(你\)\s*$/,'');},500);

/* round53: sound chip text label instead of emoji (display only) */
setInterval(function(){var b=document.getElementById('btnSound');
 if(b&&!/音效/.test(b.textContent))b.textContent=/靜音/.test(b.title||'')?'音效關':'音效開';},400);

/* round67: strip emoji from info/help copy (display only) */
setInterval(function(){var m=document.getElementById('infoModal');
 if(true){var t=document.getElementById('infoTitle'),b=document.getElementById('infoBody');
  ['enchantTitle','enchantSub'].forEach(function(id){var e=document.getElementById(id);if(e&&/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/u.test(e.textContent))e.textContent=e.textContent.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu,'').replace(/\s{2,}/g,' ').trim();});
  var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
  if(t&&re.test(t.textContent))t.textContent=t.textContent.replace(re,'').replace(/\s{2,}/g,' ').trim();
  if(b){var w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);var n;
   while(n=w.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,'').replace(/\s{2,}/g,' ');}}}},500);

/* round71: strip emoji from shop/talent copy (display only) */
setInterval(function(){var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
 ['viewShop','talentModal'].forEach(function(id){var root=document.getElementById(id);if(!root)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n;
  while(n=w.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,'').replace(/\s{2,}/g,' ');}});},600);

/* round72: strip emoji from codex/replace copy (display only) */
setInterval(function(){var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
 ['viewCodex','replaceModal'].forEach(function(id){var root=document.getElementById(id);if(!root)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n;
  while(n=w.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,'').replace(/\s{2,}/g,' ');}});},600);

/* round73: shop/camp avatar old SVG -> existing cat/fire art (display only) */
setInterval(function(){
 var s=document.getElementById('shopAvatar');
 if(s&&s.querySelector('svg'))s.innerHTML='<img class="nine-avatar-img" src="assets/cat-alchemist.png" alt="商店貓">';
 var c=document.getElementById('campAvatar');
 if(c&&c.querySelector('svg'))c.innerHTML='<img class="nine-avatar-img" src="assets/cut/art-fire.jpg" alt="營地聖火">';
},400);

/* round74: event avatar emoji -> existing art by event type + strip event/chest emoji (display only) */
setInterval(function(){
 var t=document.getElementById('eventTitle'),a=document.getElementById('eventAvatar');
 if(t&&a){var map=[[/賭場/,'assets/cut/art-dice.jpg','賭場骰'],[/融合/,'assets/cut/art-hammer.jpg','融合爐'],[/血祭壇/,'assets/cut/art-dark.jpg','血祭壇'],[/附魔祭壇/,'assets/cut/art-arcane.jpg','附魔祭壇']];
  for(var i=0;i<map.length;i++){if(map[i][0].test(t.textContent)){
   var img=a.querySelector('img');
   if(!img||img.getAttribute('src')!==map[i][1])a.innerHTML='<img class="nine-avatar-img" src="'+map[i][1]+'" alt="'+map[i][2]+'">';
   break;}}}
 var g=document.querySelector('#eventAltarBox .event-altar-glyph');
 if(g&&!g.querySelector('img'))g.innerHTML='<img src="assets/cut/art-arcane.jpg" alt="奧術結晶">';
 var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
 ['viewEvent','viewChest'].forEach(function(id){var root=document.getElementById(id);if(!root)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n;
  while(n=w.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,'').replace(/\s{2,}/g,' ');}});
},450);

/* round74b: casino element-order copy after emoji strip (display only) */
setInterval(function(){var root=document.getElementById('viewEvent');if(!root)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n;
 while(n=w.nextNode()){if(/同級比元素序/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/（同級比元素序[^）]*）/,'（同級比元素序）');}},500);

/* round76: settings/banner emoji strip, shop buy-card copy, inspect modal class (display only) */
setInterval(function(){var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
 ['settingsModal','battleBanner'].forEach(function(id){var root=document.getElementById(id);if(!root)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n;
  while(n=w.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,'').replace(/\s{2,}/g,' ');}});
 document.querySelectorAll('#shopCardsGrid button').forEach(function(b){
  if(/買入裝備/.test(b.textContent))b.textContent=b.textContent.replace('買入裝備','買入卡牌');});
 var m=document.getElementById('infoModal'),t=document.getElementById('infoTitle');
 if(m&&t)m.classList.toggle('nine-inspect',/^(敵方)?卡牌詳情/.test(t.textContent.trim()));
},450);

/* round77: shop leave button -> fixed footer outside scroll panel (display only) */
setInterval(function(){var v=document.getElementById('viewShop'),b=document.getElementById('btnLeaveShop');
 if(v&&b&&b.parentElement!==v)v.appendChild(b);},400);

/* round80: strip emoji from hand cards (enchant/curse copy, display only) */
setInterval(function(){var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
 var root=document.getElementById('handGrid');if(!root)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var n;
 while(n=w.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,'').replace(/\s{2,}/g,' ');}},450);

/* round82: strip emoji from reserve modal copy (display only) */
setInterval(function(){var root=document.getElementById('reserveModal');if(!root||!root.classList.contains('open'))return;
 var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;
 while(n=w.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,'').replace(/\s{2,}/g,' ');}},500);

/* round83: low-HP class + defeat modal class (display only) */
setInterval(function(){
 var t=document.getElementById('playerHpText'),low=false;
 if(t){var m=/(\d+)\s*\/\s*(\d+)/.exec(t.textContent);if(m&&+m[2]>0)low=(+m[1]/+m[2]<=0.25);}
 document.body.classList.toggle('nine-lowhp',low);
 var modal=document.getElementById('infoModal'),title=document.getElementById('infoTitle');
 if(modal&&title)modal.classList.toggle('nine-defeat',/挑戰失敗/.test(title.textContent));
},350);

/* round84: pick-modal class + plinko/speed emoji strip (display only) */
setInterval(function(){
 var m=document.getElementById('infoModal'),t=document.getElementById('infoTitle');
 if(m&&t)m.classList.toggle('nine-pick',/鍛造|淨化|驅魔|移除卡牌|永久強化/.test(t.textContent));
 var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
 ['plinkoOverlay','btnBattleSpeed','plinkoStatus','plinkoLegend','plinkoBallBar'].forEach(function(id){
  var root=document.getElementById(id);if(!root)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;
  while(n=w.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,'').replace(/\s{2,}/g,' ');}});
},450);

/* round85: talent orb emoji stripped -> existing art by node name; shop gold copy (display only) */
setInterval(function(){
 document.querySelectorAll('#talentModal .talent-star-orb').forEach(function(o){
  if(o.querySelector('img'))return;
  var card=o.closest('.talent-node-card'),name=card?card.textContent:'';
  var map=[[/生命|回復|治療/,'art-light'],[/護盾|防禦|甲/,'art-earth'],[/元素|共鳴|弱點/,'art-arcane'],[/寶盒|寶物|傳承/,'art-gold'],[/骰|重擲|幸運/,'art-dice'],[/火|爆|攻/,'art-fire'],[/水|冰|霜/,'art-water'],[/風|速|閃/,'art-wind'],[/暗|毒|影/,'art-dark'],[/鍛|錘|升級/,'art-hammer']];
  var art='art-arcane';
  for(var i=0;i<map.length;i++){if(map[i][0].test(name)){art=map[i][1];break;}}
  o.innerHTML='<img src="assets/cut/'+art+'.jpg" alt="">';
 });
 var g=document.getElementById('shopGoldText');
 if(g&&g.parentElement&&!/金幣/.test(g.parentElement.textContent)){
  g.insertAdjacentText('afterend',' 金幣');}
},450);

/* round86: player statuses were display:none (only shield shown) -> move row onto stage; shop-ball/plinko emoji strip (display only) */
setInterval(function(){
 var st=document.getElementById('playerStatuses'),stage=document.getElementById('battleStage');
 if(st&&stage&&st.parentElement!==stage)stage.appendChild(st);
 if(st){
  var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu,visible=0;
  st.querySelectorAll('.status-badge').forEach(function(b){
   if(re.test(b.textContent))b.textContent=b.textContent.replace(re,'').replace(/\s{2,}/g,' ').trim();
   var dup=/^護盾\s*\d+$/.test(b.textContent.trim());
   b.style.display=dup?'none':'';
   if(!dup)visible++;
  });
  st.querySelectorAll(':scope>span:not(.status-badge)').forEach(function(s){s.style.display='none';});
  st.classList.toggle('nine-has-status',visible>0);
 }
 var re2=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
 ['shopBallServiceCard','plinkoBallBar','plinkoStatus'].forEach(function(id){
  var root=document.getElementById(id);if(!root)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;
  while(n=w.nextNode()){if(re2.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re2,'').replace(/\s{2,}/g,' ');}});
},400);

/* round87: reward drop banner emoji/copy; enemy-card detail uses inspect layout (display only) */
setInterval(function(){
 var root=document.getElementById('rewardRelicArea');
 if(root){var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;
  while(n=w.nextNode()){
   if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,'').replace(/\s{2,}/g,' ');
   n.nodeValue=n.nodeValue.replace('已放入頂部貓草藥水欄','已放入藥水格')
     .replace('可於屋企地圖彈珠台自由切換使用','可於選門彈珠台自由切換使用');}}
 var shop=document.getElementById('viewShop');
 if(shop){var w2=document.createTreeWalker(shop,NodeFilter.SHOW_TEXT),n2;
  while(n2=w2.nextNode())n2.nodeValue=n2.nodeValue.replace(/頂部藥水格/g,'藥水格')
    .replace('可隨時於屋企地圖切換使用','可隨時於選門彈珠台切換使用');}
 var m=document.getElementById('infoModal'),t=document.getElementById('infoTitle');
 if(m&&t&&/敵方卡牌詳情/.test(t.textContent))m.classList.add('nine-inspect');
},400);

/* round88: rune orb emoji -> existing art by rune name; fusion banner when 2 picked (display only) */
setInterval(function(){
 document.querySelectorAll('#enchantRuneGrid .enchant-choice-orb').forEach(function(o){
  if(o.querySelector('img'))return;
  var card=o.closest('.enchant-choice-card'),name=card?card.textContent:'';
  var map=[[/聚財|金/,'art-gold'],[/輕盈|風|速/,'art-wind'],[/劇毒|毒|暗/,'art-dark'],[/火|燃|爆/,'art-fire'],[/冰|霜|水/,'art-water'],[/護盾|甲|土|石/,'art-earth'],[/光|聖|治/,'art-light'],[/骰|幸運/,'art-dice'],[/鍛|錘/,'art-hammer']];
  var art='art-arcane';
  for(var i=0;i<map.length;i++){if(map[i][0].test(name)){art=map[i][1];break;}}
  o.innerHTML='<img src="assets/cut/'+art+'.jpg" alt="">';
 });
 var f=document.getElementById('btnConfirmFusion'),bn=document.getElementById('eventResultBanner');
 if(f&&bn&&!f.disabled&&/點擊上方任意 2 張/.test(bn.textContent))
  bn.textContent='已揀滿 2 張素材，撳上方確認融合即可鍛造混種新卡。';
},400);

/* round89: short detail modals (relic/passive/potion) get compact layout (display only) */
setInterval(function(){
 var m=document.getElementById('infoModal'),t=document.getElementById('infoTitle');
 if(m&&t)m.classList.toggle('nine-detail',/貓咪寶物）|敵方被動|瓶$|藥劑$|煉金劑$|^已收集貓咪寶物 \(0\)/.test(t.textContent.trim()));
 var b=document.getElementById('infoBody');
 if(m&&t&&b&&/^已收集貓咪寶物 \(0\)/.test(t.textContent.trim())&&/\s(?=[\u4e00-\u9fff])/.test(b.textContent))b.textContent=b.textContent.replace(/\s{2,}/g,' ').replace(/ (?=[\u4e00-\u9fff])/g,'');
},350);

/* round91: stale copy (屋企地圖/貓草藥水欄) in potion detail/chest/reserve/victory/defeat (display only; keep achievement name 屋企守護者) */
setInterval(function(){
 var pairs=[['通關屋企地圖','通關三層冒險'],['21 步屋企地圖','21 步選門冒險'],
  ['通過屋企地圖節點','通過選門房間'],['屋企地圖深處','冒險深處'],
  ['返回屋企地圖','返回選門'],['屋企地圖選路前','選門前'],
  ['屋企地圖怪物節點','選門怪物預覽'],['屋企地圖奇遇','選門奇遇'],
  ['屋企地圖彈珠台','選門彈珠台'],['屋企地圖','選門冒險'],
  ['點擊貓草藥水欄','點擊藥水格'],['貓草藥水欄','藥水格'],['頂部藥水格','藥水格']];
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
 while(n=w.nextNode()){
  if(!/屋企地圖|貓草藥水欄|頂部藥水格/.test(n.nodeValue))continue;
  var v=n.nodeValue;
  for(var i=0;i<pairs.length;i++)v=v.split(pairs[i][0]).join(pairs[i][1]);
  n.nodeValue=v;
 }
 var hp=document.getElementById('hudPotions');
 if(hp&&/貓草藥水欄/.test(hp.title))hp.title=hp.title.replace('貓草藥水欄','藥水格');
},400);

/* round92: doors emoji (yarn/door/rainbow/preview dot) -> strip + preview icon art; talent cost unit (display only) */
setInterval(function(){
 var box=document.getElementById('mapNodePreview');
 if(box){
  var first=box.querySelector(':scope>div>span');
  if(first&&!first.querySelector('img')&&/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/u.test(first.textContent)){
   var t=box.textContent,art='art-arcane';
   if(/寶箱|商店/.test(t))art='art-gold';else if(/營地/.test(t))art='art-fire';
   else if(/Boss|魔王/.test(t))art='art-dark';
   first.innerHTML='<img class="nine-preview-img" src="assets/cut/'+art+'.jpg" alt="">';
  }
 }
 var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
 var root=document.getElementById('viewDoors');
 if(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;
  while(n=w.nextNode()){if(re.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(re,'').replace(/\s{2,}/g,' ').replace(/^ /,'').replace(/「 /g,'「');}}
 var tm=document.getElementById('talentModal');
 if(tm){var w2=document.createTreeWalker(tm,NodeFilter.SHOW_TEXT),n2;
  while(n2=w2.nextNode()){if(/點擊升級：消耗\s*\d+\s*$/.test(n2.nodeValue))n2.nodeValue=n2.nodeValue.replace(/\s*$/,' 貓掌碎片');}}
},400);

/* round93: sold-out shop stamp, help modal class, stray arrows (display only) */
setInterval(function(){
 document.querySelectorAll('#shopCardsGrid .shop-item-wrap,#shopArtifactsGrid .service-card').forEach(function(w){
  var b=w.querySelector('button');
  w.classList.toggle('nine-sold',!!(b&&/已售出/.test(b.textContent)));
 });
 var m=document.getElementById('infoModal'),t=document.getElementById('infoTitle');
 if(m&&t)m.classList.toggle('nine-help',/玩法規則/.test(t.textContent));
 var back=document.getElementById('btnCodexBack');
 if(back&&/[⬅➡⬆⬇]/.test(back.textContent))back.textContent=back.textContent.replace(/[⬅➡⬆⬇]\s*/g,'');
 var body=document.getElementById('infoBody');
 if(body&&m&&m.classList.contains('nine-help')){
  var w2=document.createTreeWalker(body,NodeFilter.SHOW_TEXT),n;
  while(n=w2.nextNode()){if(/⇄|Plinko/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/⇄\s*/g,'').replace(/Plinko\s*(?=毛線球)/g,'').replace(/Plinko\s*/g,'彈珠');}
 }
},400);

/* round94: casino broke hint duplicated in hint+banner; camp full-HP rest warning (display only) */
setInterval(function(){
 var hint=document.querySelector('#viewEvent .casino-hint'),bn=document.getElementById('eventResultBanner');
 if(bn)bn.classList.toggle('nine-hide-dup',!!(hint&&/金幣不足/.test(hint.textContent)&&/金幣不足押注/.test(bn.textContent)));
 var rest=document.getElementById('btnCampRest'),desc=document.getElementById('campRestDesc');
 if(rest&&desc){
  var m=desc.textContent.match(/目前\s*(\d+)\s*\/\s*(\d+)/);
  var full=!!(m&&m[1]===m[2]);
  rest.classList.toggle('nine-camp-full',full);
  if(full&&!/已滿血/.test(desc.textContent))desc.textContent=desc.textContent.replace(/。?\s*$/,'。')+'已滿血，揀呢項唔會回血。';
 }
},400);

/* round95: disabled options explain why (blood sacrifice maxHp<=13, camp all upgraded); blood leave full-HP warning (display only) */
setInterval(function(){
 function note(btn,text){
  if(!btn||btn.querySelector('.nine-why'))return;
  var d=document.createElement('div');d.className='nine-why';d.textContent=text;btn.appendChild(d);
 }
 var sac=document.getElementById('btnBloodOptRelic');
 if(sac&&sac.disabled)note(sac,'最大生命太低（需大於 13），唔可以獻祭。');
 var leave=document.getElementById('btnBloodOptLeave'),hud=document.getElementById('hudHp');
 if(leave&&hud){
  var m=hud.textContent.match(/(\d+)\s*\/\s*(\d+)/);
  if(m&&m[1]===m[2])note(leave,'已滿血，撤離唔會回血。');
 }
 var up=document.getElementById('btnCampUpgrade');
 if(up&&up.disabled)note(up,'出戰牌已全部升級，冇牌可強化。');
},400);

/* round96: shop broke / camp purge 1-card / fusion <2 materials explain why (display only) */
setInterval(function(){
 var goldEl=document.getElementById('shopGoldText'),panel=document.querySelector('#viewShop .enc-panel');
 if(goldEl&&panel){
  var gold=parseInt(goldEl.textContent,10),prices=[];
  document.querySelectorAll('#viewShop button[disabled]').forEach(function(b){
   var m=b.textContent.match(/^\s*(\d+)\s/);if(m)prices.push(+m[1]);});
  var broke=!isNaN(gold)&&prices.length&&Math.min.apply(null,prices)>gold;
  var note=panel.querySelector('.nine-shop-why');
  if(broke){
   if(!note){note=document.createElement('div');note.className='nine-why nine-shop-why';
    panel.insertBefore(note,panel.children[1]||null);}
   var txt='金幣不足：現有 '+gold+' 金幣，最平都要 '+Math.min.apply(null,prices)+' 金幣，撳掣唔會扣錢，可離開商店繼續。';
   if(note.textContent!==txt)note.textContent=txt;
  }else if(note)note.remove();
 }
 var purge=document.getElementById('btnCampPurge');
 if(purge&&purge.disabled&&!purge.querySelector('.nine-why')){
  var d=document.createElement('div');d.className='nine-why';
  d.textContent='牌庫只剩 1 張，唔可以再移除。';purge.appendChild(d);
 }
 var fuse=document.getElementById('btnConfirmFusion'),bn=document.getElementById('eventResultBanner');
 if(fuse&&bn){
  var cards=document.querySelectorAll('#viewEvent .skill-card').length;
  if(cards<2&&/任意 2 張/.test(bn.textContent))
   bn.textContent='素材不足：非詛咒卡只有 '+cards+' 張，唔夠 2 張融合，可略過離開。';
 }
},400);

/* round97: all-curse deck reasons (camp upgrade/enchant, shop enchant), blood curse-trade disabled, shop exorcise 1-card (display only) */
setInterval(function(){
 function deckAllCurse(){
  try{var s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save'));
   return s&&s.deck&&s.deck.length&&s.deck.every(function(c){return c.id==='void_shackles'||c.id==='corrosive_whispers';});
  }catch(e){return false;}
 }
 function note(btn,text){
  if(!btn)return;
  var d=btn.querySelector('.nine-why');
  if(!d){d=document.createElement('div');d.className='nine-why';btn.appendChild(d);}
  if(d.textContent!==text)d.textContent=text;
 }
 var allCurse=deckAllCurse();
 var up=document.getElementById('btnCampUpgrade');
 if(up&&up.disabled&&allCurse)note(up,'出戰牌全部係詛咒卡，冇牌可強化。');
 var ench=document.getElementById('btnCampEnchant');
 if(ench&&ench.disabled)note(ench,allCurse?'出戰牌全部係詛咒卡，冇牌可附魔。':'冇可附魔嘅出戰牌。');
 var curse=document.getElementById('btnBloodOptCurse');
 if(curse&&curse.disabled){curse.classList.add('nine-opt-disabled');
  note(curse,'出戰槽已滿詛咒卡，冇位塞入新詛咒，唔可以交易。');}
 var ex=document.getElementById('btnShopExorcise');
 if(ex&&ex.disabled&&/無法再精簡/.test(ex.textContent)){
  var card=ex.closest('.service-card')||ex.parentElement;
  if(card&&!card.querySelector('.nine-why')){
   var d=document.createElement('div');d.className='nine-why';
   d.textContent='牌庫只剩 1 張，唔可以再移除。';card.appendChild(d);}
 }
 var sench=document.getElementById('btnShopEnchant');
 if(sench&&sench.disabled&&allCurse){
  var scard=sench.closest('.service-card')||sench.parentElement;
  if(scard&&!scard.querySelector('.nine-why')){
   var d2=document.createElement('div');d2.className='nine-why';
   d2.textContent='出戰牌全部係詛咒卡，冇牌可附魔。';scard.appendChild(d2);}
 }
},400);

/* round98: shop upgrade all-upgraded reason; talent all-maxed note + shard unit + Plinko copy; achievement emoji -> art (display only) */
setInterval(function(){
 function noteIn(card,text){
  if(!card)return;
  var d=card.querySelector('.nine-why');
  if(!d){d=document.createElement('div');d.className='nine-why';card.appendChild(d);}
  if(d.textContent!==text)d.textContent=text;
 }
 var up=document.getElementById('btnShopUpgrade');
 if(up&&up.disabled&&!/已/.test(up.textContent)){
  var goldEl=document.getElementById('shopGoldText');
  var gold=goldEl?parseInt(goldEl.textContent,10):NaN;
  var pm=up.textContent.match(/(\d+)/),price=pm?+pm[1]:NaN;
  if(!isNaN(gold)&&!isNaN(price)&&gold>=price){
   var allCurse=false;
   try{var s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save'));
    allCurse=!!(s&&s.deck&&s.deck.length&&s.deck.every(function(c){return c.id==='void_shackles'||c.id==='corrosive_whispers';}));
   }catch(e){}
   noteIn(up.closest('.service-card')||up.parentElement,
    allCurse?'出戰牌全部係詛咒卡，冇牌可強化。':'出戰牌已全部升級，冇牌可強化。');
  }
 }
 var tm=document.getElementById('talentModal');
 if(tm&&tm.classList.contains('open')){
  var w=document.createTreeWalker(tm,NodeFilter.SHOW_TEXT),n;
  while(n=w.nextNode()){
   if(/Plinko/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/Plinko\s*彈珠台/g,'毛線球彈珠台').replace(/Plinko\s*/g,'毛線球彈珠台');
   if(/退還\s*\d+\s*\)/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/(退還\s*\d+)\s*\)/,'$1 貓掌碎片)');
  }
  var nodes=tm.querySelectorAll('.talent-node-card');
  var maxed=nodes.length&&[...nodes].every(function(c){return /已達滿級/.test(c.textContent);});
  var box=tm.querySelector('.modal-box')||tm;
  var banner=box.querySelector('.nine-talent-maxed');
  if(maxed&&!banner){
   banner=document.createElement('div');banner.className='nine-why nine-talent-maxed';
   banner.textContent='天賦樹已全部點滿，剩餘碎片可留待重置後再分配。';
   var grid=document.getElementById('talentTreeGrid');
   if(grid&&grid.parentElement)grid.parentElement.insertBefore(banner,grid);
  }else if(!maxed&&banner)banner.remove();
 }
 var am=document.getElementById('achievementModal');
 if(am&&am.classList.contains('open')){
  am.querySelectorAll('.achievement-icon').forEach(function(o){
   if(o.querySelector('img'))return;
   var card=o.closest('.achievement-card'),name=card?card.textContent:'';
   var map=[[/精英|抓/,'art-slash'],[/Boss|守關|城堡/,'art-dark'],[/通關|傳說|勇者/,'art-light'],[/冒險|好奇|江湖/,'art-wind'],[/卡牌|圖書館/,'art-arcane'],[/怪物|眼利|馴獸/,'art-poison'],[/寶物|尋寶/,'art-gold'],[/倒下|九命/,'art-water']];
   var art='art-arcane';
   for(var i=0;i<map.length;i++){if(map[i][0].test(name)){art=map[i][1];break;}}
   o.innerHTML='<img src="assets/cut/'+art+'.jpg" alt="">';
  });
  am.querySelectorAll('.achievement-reward').forEach(function(r){
   if(!/碎片/.test(r.textContent)&&/\+\s*\d+/.test(r.textContent))r.textContent=r.textContent.trim()+' 碎片';});
  var re=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
  var w2=document.createTreeWalker(am,NodeFilter.SHOW_TEXT),n2;
  while(n2=w2.nextNode()){
   if(re.test(n2.nodeValue))n2.nodeValue=n2.nodeValue.replace(re,'').replace(/\s{2,}/g,' ').replace(/^ /,'');
  }
 }
},400);

/* round99: restart button wiped the run save with no confirmation -> confirm first when a save exists (display only) */
(function(){
 var bypass=false;
 document.addEventListener('click',function(ev){
  var btn=ev.target.closest&&ev.target.closest('#btnRestart');
  if(!btn||bypass)return;
  var hasSave=false;
  try{hasSave=!!localStorage.getItem('dicey_elementalist_v2_save');}catch(e){}
  if(!hasSave)return;
  ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title">放棄今局，重新開始？</div>'
   +'<div class="nine-confirm-desc">今局進度會即時清除，返去揀職業。貓掌碎片、天賦同成就唔受影響。</div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel">繼續今局</button>'
   +'<button type="button" class="nine-confirm-ok">放棄重開</button>'
   +'</div></div>';
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass=true;btn.click();bypass=false;
  });
 },true);
})();

/* round99: codex collection rows at 100% get gold label (display only) */
setInterval(function(){
 var v=document.getElementById('viewCodex');
 if(!v||!v.classList.contains('active'))return;
 v.querySelectorAll('*').forEach(function(el){
  if(el.children.length===0&&/·\s*100%$/.test(el.textContent.trim()))
   el.classList.add('nine-codex-full');
 });
},500);

/* round100: end turn with lit cards / talent reset were one-click wasteful -> confirm first (display only) */
(function(){
 var bypass={};
 function showConfirm(key,btn,title,desc,cancelText,okText){
  if(document.querySelector('.nine-confirm'))return;
  var shell=(btn.closest&&btn.closest('.modal-backdrop,.modal'))||document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
  });
 }
 document.addEventListener('click',function(ev){
  var end=ev.target.closest&&ev.target.closest('#btnEndTurn');
  if(end&&!bypass.end&&!end.disabled&&!(window.__nineEndBypassUntil>Date.now())){
   var lit=[...document.querySelectorAll('#handGrid .skill-card.playable')];
   if(lit.length){
    ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
    var names=lit.map(function(c){var t=c.querySelector('.card-title,.skill-card-title');
     return t?t.textContent.trim():c.innerText.split('\n')[0];}).join('、');
    showConfirm('end',end,'仲有 '+lit.length+' 張亮牌未出',
     '亮牌：'+names+'。結束回合後未出嘅亮牌會浪費，敵人即刻行動。',
     '返去出牌','照結束回合');
    return;
   }
  }
  var reset=ev.target.closest&&ev.target.closest('#btnResetTalents');
  if(reset&&!bypass.reset&&!reset.disabled){
   ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
   var m=reset.textContent.match(/退還\s*(\d+)/);
   showConfirm('reset',reset,'重置全部天賦？',
    '所有天賦等級會清零'+(m?'，退還 '+m[1]+' 貓掌碎片':'，碎片全數退還')+'，之後要逐項重新分配。',
    '保留天賦','照重置');
  }
 },true);
 setInterval(function(){
  var end=document.getElementById('btnEndTurn');
  if(end)end.classList.toggle('nine-end-warn',
   !end.disabled&&!!document.querySelector('#handGrid .skill-card.playable'));
 },400);
})();

/* round101: skip reward / leave unused event were one-click forfeits -> confirm first (display only) */
(function(){
 var bypass={};
 function showConfirm(key,btn,title,desc,cancelText,okText){
  if(document.querySelector('.nine-confirm'))return;
  var shell=(btn.closest&&btn.closest('.modal-backdrop,.modal'))||document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
  });
 }
 document.addEventListener('click',function(ev){
  var skip=ev.target.closest&&ev.target.closest('#btnSkipReward');
  if(skip&&!bypass.skip&&!skip.disabled){
   ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
   var names=[...document.querySelectorAll('#rewardGrid .card-name')].map(function(e){return e.textContent.trim();}).join('、');
   var m=skip.textContent.match(/\+\s*(\d+)\s*金幣/);
   showConfirm('skip',skip,'放棄獎勵新卡？',
    (names?'可揀新卡：'+names+'。':'')+'放棄後只換取 '+(m?m[1]:'15')+' 金幣，呢次獎勵唔會再出現。',
    '返去揀卡','照放棄換金幣');
   return;
  }
  var leave=ev.target.closest&&ev.target.closest('#btnEventLeave');
  if(leave&&!bypass.leave&&!leave.disabled&&/略過此奇遇/.test(leave.textContent)){
   ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
   var t=document.getElementById('eventTitle');
   var name=t?t.textContent.trim():'呢個奇遇';
   var what=/附魔祭壇/.test(name)?'免費符文附魔機會':(/融合/.test(name)?'融合鍛造機會':(/賭場/.test(name)?'押注機會':'奇遇獎勵'));
   showConfirm('leave',leave,'略過呢個奇遇？',
    '「'+name+'」仲未使用，離開後'+what+'會消失，唔可以返轉頭。',
    '留低用奇遇','照略過離開');
  }
 },true);
})();

/* round102: potion tap consumed instantly / shop free refresh one-click rerolled stock -> confirm first (display only) */
(function(){
var bypass={};
function showConfirm(key,btn,title,desc,cancelText,okText){
if(document.querySelector('.nine-confirm'))return;
var shell=(btn.closest&&btn.closest('.modal-backdrop,.modal'))||document.getElementById('appShell')||document.body;
var wrap=document.createElement('div');wrap.className='nine-confirm';
wrap.innerHTML='<div class="nine-confirm-box">'
+'<div class="nine-confirm-title"></div>'
+'<div class="nine-confirm-desc"></div>'
+'<div class="nine-confirm-btns">'
+'<button type="button" class="nine-confirm-cancel"></button>'
+'<button type="button" class="nine-confirm-ok"></button>'
+'</div></div>';
wrap.querySelector('.nine-confirm-title').textContent=title;
wrap.querySelector('.nine-confirm-desc').textContent=desc;
wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
wrap.querySelector('.nine-confirm-ok').textContent=okText;
shell.appendChild(wrap);
wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
});
}
document.addEventListener('click',function(ev){
var pot=ev.target.closest&&ev.target.closest('#hudPotions .potion-slot-btn:not(.empty)');
if(pot&&!bypass.pot&&!pot.disabled){
var title=pot.title||'';
var name=title.split('：')[0]||'藥水';
var desc=title.replace(/^[^：]+：/,'').replace(/（點擊使用）$/,'').replace(/。$/,'');
var inBattle=document.getElementById('viewBattle').classList.contains('active');
var isHeal=/回復生命/.test(name);
if(!inBattle&&!isHeal)return; /* outside battle combat potions only open info */
var hpEl=document.getElementById('playerHpText');
var hpM=hpEl&&hpEl.textContent.match(/(\d+)\s*\/\s*(\d+)/);
if(isHeal&&hpM&&+hpM[1]>=+hpM[2])return; /* game blocks full-HP heal itself */
var end=document.getElementById('btnEndTurn');
if(inBattle&&!isHeal&&end&&end.disabled)return; /* enemy phase: game blocks combat potions */
var banner=document.getElementById('battleBanner');
if(/萬能星塵/.test(name)&&banner&&/請點擊欲轉化/.test(banner.textContent))return; /* already targeting */
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var extra='';
if(isHeal&&hpM){var miss=+hpM[2]-+hpM[1];
if(miss<22)extra='而家只差 '+miss+' HP，回復 22 會浪費 '+(22-miss)+' 點。';}
/* round114: debuff potions into enemy mirror reflected with no
   warning in the confirm text -> say so (display only) */
try{
var sv=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');
if(inBattle&&sv&&sv.enemy&&(sv.enemy.mirrorTurns||0)>0){
if(/爆裂煉金/.test(name))extra+='敵人「鏡像反彈」生效緊，灼燒會反彈返去你嘅手牌，敵人唔會著火；16 點傷害照計。'
+(((sv.relics||[]).indexOf('elemental_conductor')>=0&&(sv.conductorCountThisTurn||0)<2&&sv.enemy.weakness==='fire')
?'元素超導環克制觸發嘅 1 回合易傷亦會反彈返去你身上。':'');
if(/急凍凝膠/.test(name))extra+='敵人「鏡像反彈」生效緊，冰凍會反彈返去你嘅骰子，敵骰唔會凍；8 點護盾照計。';
}
/* round117: explosive potion into lethal thorns/obsidian reflect
   killed the player (or silently consumed phoenix) with no warning
   in the potion confirm text -> say so (display only). Immune
   first hit eats the potion damage, so no reflect then. Obsidian
   only reflects if the enemy survives the 16 pierce hit. */
if(inBattle&&sv&&sv.enemy&&sv.player&&/爆裂煉金/.test(name)
   &&!(sv.enemy.immuneFirstHitLeft>0)){
var th=sv.enemy.thorns||0;
var est=16; if(sv.player.weak>0)est=Math.round(est*0.75);
if(sv.enemy.vulnerable>0)est=Math.round(est*1.4);
if(sv.enemy.weakness==='fire')est=Math.round(est*1.5);
var ob=(sv.enemy.passiveId==='obsidian_spikes'&&(sv.enemy.block||0)>0
        &&sv.enemy.hp>est)?3:0;
var reflect=th+ob, pool=sv.player.hp+(sv.player.block||0);
if(reflect>0&&reflect>=pool){
var phoenix=(sv.relics||[]).indexOf('phoenix_feather')>=0&&!sv.phoenixUsed;
extra+='警告：你而家得 '+sv.player.hp+' HP'
 +((sv.player.block||0)>0?'＋'+sv.player.block+' 護甲':'')
 +'，投擲會觸發 '+(th>0?th+' 點荊棘反傷（打死敵人都照反彈）':'')
 +(th>0&&ob>0?'加埋 ':'')+(ob>0?'黑曜尖刺 3 點反傷':'')
 +'，合共 '+reflect+' 點反傷，'
 +(phoenix?'會打死你並消耗「不死鳥之羽」重生（每場冒險限 1 次）。'
          :'足以打死你，今局會即刻結束。')
 +'先加護甲／回血通常更著數。';
}
}
}catch(e){}

/* round126: frost potion freeze triggers absolute_zero_core /
   glacial_sanctuary extra hits into thorns/obsidian reflect --
   the potion confirm said nothing and the player died (or
   phoenix was silently consumed) -> warn in the confirm text.
   Mirror already warned above (freeze reflected, no trigger). */
if(inBattle&&sv&&sv.enemy&&sv.player&&/急凍凝膠/.test(name)
   &&!((sv.enemy.mirrorTurns||0)>0)){
var abs=(sv.relics||[]).indexOf('absolute_zero_core')>=0;
var glac=(sv.playerHand||[]).filter(function(c){return c&&c.id==='glacial_sanctuary'&&c.domainActive;})[0];
if(abs||glac){
var cand=(sv.enemy.dice||[]).filter(function(d){return d&&!d.frozenNext;}).length;
var applied=Math.min(2,cand);
if(applied>0){
var th2=sv.enemy.thorns||0;
var pool2=sv.player.hp+(sv.player.block||0)+8; /* potion block first */
var eHp2=sv.enemy.hp,eBlk2=sv.enemy.block||0,imm2=sv.enemy.immuneFirstHitLeft||0;
var tot2=0,seg2=0;
var hit2=function(dmg){
 if(pool2<=0||eHp2<=0)return;
 if(imm2>0){imm2--;return;}
 var had=eBlk2>0;var d=dmg;
 if(eBlk2>0){var bl=Math.min(eBlk2,d);eBlk2-=bl;d-=bl;}
 if(d>0)eHp2=Math.max(0,eHp2-d);
 var rf=th2+((sv.enemy.passiveId==='obsidian_spikes'&&had&&eHp2>0)?3:0);
 if(rf>0){tot2+=rf;seg2++;pool2-=rf;}
};
if(abs){pool2+=4;hit2(4);}
if(glac){for(var gi=0;gi<applied;gi++){if(pool2<=0||eHp2<=0)break;pool2+=glac.upgraded?8:5;hit2(glac.upgraded?6:4);}}
if(pool2<=0&&seg2>0){
var ph2=(sv.relics||[]).indexOf('phoenix_feather')>=0&&!sv.phoenixUsed;
extra+='警告：冰凍會觸發'+(abs?'「極寒核心」':'')+(abs&&glac?'加埋':'')+(glac?'「極寒結界」':'')
 +'嘅額外傷害，合共 '+seg2+' 段打中敵人觸發反傷（藥水 8 點護盾同觸發護甲已經計埋），合共最多 '+tot2+' 點反傷，'
 +(ph2?'會打死你並消耗「不死鳥之羽」重生（每場冒險限 1 次）。'
      :'足以打死你，今局會即刻結束。')
 +'先加護甲／回血通常更著數。';
}
}
}
}
showConfirm('pot',pot,'使用【'+name+'】？',
(desc?desc+'。':'')+'使用後藥水會即時消耗，唔可以攞返。'+extra,
'唔用住','照使用');
return;
}
var ref=ev.target.closest&&ev.target.closest('#btnShopRefresh');
if(ref&&!bypass.ref&&!ref.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var names=[...document.querySelectorAll('#shopCardsGrid .card-name')].map(function(e){return e.textContent.trim();}).join('、');
showConfirm('ref',ref,'用免費刷新換貨架？',
(names?'而家貨架：'+names+'。':'')+'刷新後呢批卡同寶物專櫃會即時換走，免費刷新亦會用晒，唔可以攞返。',
'留住貨架','照刷新');
}
},true);
})();

/* round103: shop buy card/relic deducted gold instantly, camp rest left instantly -> confirm first (display only) */
(function(){
var bypass={};
function showConfirm(key,btn,title,desc,cancelText,okText){
if(document.querySelector('.nine-confirm'))return;
var shell=(btn.closest&&btn.closest('.modal-backdrop,.modal'))||document.getElementById('appShell')||document.body;
var wrap=document.createElement('div');wrap.className='nine-confirm';
wrap.innerHTML='<div class="nine-confirm-box">'
+'<div class="nine-confirm-title"></div>'
+'<div class="nine-confirm-desc"></div>'
+'<div class="nine-confirm-btns">'
+'<button type="button" class="nine-confirm-cancel"></button>'
+'<button type="button" class="nine-confirm-ok"></button>'
+'</div></div>';
wrap.querySelector('.nine-confirm-title').textContent=title;
wrap.querySelector('.nine-confirm-desc').textContent=desc;
wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
wrap.querySelector('.nine-confirm-ok').textContent=okText;
shell.appendChild(wrap);
wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
});
}
function goldNow(){
var g=document.getElementById('shopGoldText');
var m=g&&g.textContent.match(/(\d+)/);
return m?+m[1]:null;
}
document.addEventListener('click',function(ev){
var buy=ev.target.closest&&ev.target.closest('#shopCardsGrid button.btn-gold');
if(buy&&!bypass.buy&&!buy.disabled&&/買入/.test(buy.textContent)){
/* deck full opens replace modal with its own cancel, only auto-equip is instant */
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var wrap=buy.closest('.shop-item-wrap');
var nameEl=wrap&&wrap.querySelector('.card-name');
var name=nameEl?nameEl.textContent.trim():'呢張卡';
var pm=buy.textContent.match(/(\d+)/);
var price=pm?+pm[1]:0;
var gold=goldNow();
showConfirm('buy',buy,'買入「'+name+'」？',
'即時扣 '+price+' 金幣'+(gold!==null?'（現有 '+gold+'，買完剩 '+(gold-price)+'）':'')+'，張卡會直接入出戰牌組，唔可以退貨。',
'唔買住','照買入');
return;
}
var rel=ev.target.closest&&ev.target.closest('#shopArtifactsGrid button.btn-gold');
if(rel&&!bypass.rel&&!rel.disabled&&/購買貓咪寶物/.test(rel.textContent)){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var box=rel.closest('.service-card');
var strong=box&&box.querySelector('strong');
var rname=strong?strong.textContent.trim():'呢件寶物';
var rm=rel.textContent.match(/(\d+)/);
var rprice=rm?+rm[1]:0;
var rgold=goldNow();
showConfirm('rel',rel,'購買「'+rname+'」？',
'即時扣 '+rprice+' 金幣'+(rgold!==null?'（現有 '+rgold+'，買完剩 '+(rgold-rprice)+'）':'')+'，寶物即時生效，唔可以退貨。',
'唔買住','照購買');
return;
}
var rest=ev.target.closest&&ev.target.closest('#btnCampRest');
if(rest&&!bypass.rest&&!rest.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var descEl=document.getElementById('campRestDesc');
var desc=descEl?descEl.textContent.trim():'';
showConfirm('rest',rest,'喺營地休整？',
(desc?desc+' ':'')+'休整後即時離開營地，升級／附魔／淨化三個免費選項會一齊消失，唔可以返轉頭。',
'諗清楚先','照休整離開');
}
},true);
})();

/* round104: shop potion/ball services and casino bets deducted gold instantly -> confirm first (display only) */
(function(){
var bypass={};
function showConfirm(key,btn,title,desc,cancelText,okText){
if(document.querySelector('.nine-confirm'))return;
var shell=(btn.closest&&btn.closest('.modal-backdrop,.modal'))||document.getElementById('appShell')||document.body;
var wrap=document.createElement('div');wrap.className='nine-confirm';
wrap.innerHTML='<div class="nine-confirm-box">'
+'<div class="nine-confirm-title"></div>'
+'<div class="nine-confirm-desc"></div>'
+'<div class="nine-confirm-btns">'
+'<button type="button" class="nine-confirm-cancel"></button>'
+'<button type="button" class="nine-confirm-ok"></button>'
+'</div></div>';
wrap.querySelector('.nine-confirm-title').textContent=title;
wrap.querySelector('.nine-confirm-desc').textContent=desc;
wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
wrap.querySelector('.nine-confirm-ok').textContent=okText;
shell.appendChild(wrap);
wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
});
}
function goldNow(){
var g=document.getElementById('shopGoldText');
var m=g&&g.textContent.match(/(\d+)/);
return m?+m[1]:null;
}
function svcName(btn){
var card=btn.closest('.service-card');
var head=card&&card.children[0]&&card.children[0].children[0];
return head?head.textContent.trim():'呢項服務';
}
document.addEventListener('click',function(ev){
var svc=ev.target.closest&&ev.target.closest('#btnShopHeal,#btnShopWildPotion,#btnShopBall');
if(svc&&!bypass.svc&&!svc.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var name=svcName(svc);
var pm=svc.textContent.match(/(\d+)/);
var price=pm?+pm[1]:0;
var gold=goldNow();
var what=/彈珠/.test(name)?'解鎖後本局彈珠選路即時可用':'支藥水會即時存入藥水格';
showConfirm('svc',svc,'購買「'+name+'」？',
'即時扣 '+price+' 金幣'+(gold!==null?'（現有 '+gold+'，買完剩 '+(gold-price)+'）':'')+'，'+what+'，唔可以退貨。',
'唔買住','照購買');
return;
}
var bet=ev.target.closest&&ev.target.closest('#btnCasinoBet20,#btnCasinoBet50');
if(bet&&!bypass.bet&&!bet.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var bm=bet.textContent.match(/押注\s*(\d+)/);
var amt=bm?+bm[1]:0;
var extra=amt>=50?'贏咗有 30% 機會額外得貓咪寶物。':'';
showConfirm('bet',bet,'押注 '+amt+' 金幣擲骰？',
'即時扣 '+amt+' 金幣同紙箱怪比大小：贏淨賺 '+amt+'、平手原數退回、輸晒就冇咗 '+amt+'。'+extra+'押咗唔可以攞返。',
'唔押住','照押注');
}
},true);
})();

/* round105: blood altar options applied instantly (permanent maxHp loss / curse / leave) -> confirm first (display only) */
(function(){
var bypass={};
function showConfirm(key,btn,title,desc,cancelText,okText){
if(document.querySelector('.nine-confirm'))return;
var shell=(btn.closest&&btn.closest('.modal-backdrop,.modal'))||document.getElementById('appShell')||document.body;
var wrap=document.createElement('div');wrap.className='nine-confirm';
wrap.innerHTML='<div class="nine-confirm-box">'
+'<div class="nine-confirm-title"></div>'
+'<div class="nine-confirm-desc"></div>'
+'<div class="nine-confirm-btns">'
+'<button type="button" class="nine-confirm-cancel"></button>'
+'<button type="button" class="nine-confirm-ok"></button>'
+'</div></div>';
wrap.querySelector('.nine-confirm-title').textContent=title;
wrap.querySelector('.nine-confirm-desc').textContent=desc;
wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
wrap.querySelector('.nine-confirm-ok').textContent=okText;
shell.appendChild(wrap);
wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
});
}
document.addEventListener('click',function(ev){
var relic=ev.target.closest&&ev.target.closest('#btnBloodOptRelic');
if(relic&&!bypass.relic&&!relic.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var m=relic.textContent.match(/當前\s*(\d+)/);
var cur=m?+m[1]:null;
showConfirm('relic',relic,'血肉獻祭，永久扣最大生命？',
'即時永久獻祭 12 點最大生命'+(cur!==null?'（'+cur+' → '+(cur-12)+'）':'')+'，換傳說貓咪寶物三選一。最大生命扣咗唔可以攞返，惡魔交易同謹慎撤離亦會一齊消失。',
'唔獻祭住','照獻祭');
return;
}
var curse=ev.target.closest&&ev.target.closest('#btnBloodOptCurse');
if(curse&&!bypass.curse&&!curse.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
showConfirm('curse',curse,'惡魔交易，塞入隨機詛咒卡？',
'即時獲 +100 金幣同 1 張史詩／傳說卡，但會強制塞入 1 張隨機詛咒卡入出戰槽（出戰滿時會頂走一張非詛咒卡去備用卡包）。詛咒卡之後要靠淨化／驅魔先移除到，血肉獻祭同謹慎撤離亦會一齊消失。',
'唔交易住','照交易');
return;
}
var leave=ev.target.closest&&ev.target.closest('#btnBloodOptLeave');
if(leave&&!bypass.leave&&!leave.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
showConfirm('leave',leave,'謹慎撤離，離開血祭壇？',
'即時回復 6 點生命並離開，血肉獻祭換傳說寶物同惡魔交易 +100 金幣兩個機會會一齊消失，唔可以返轉頭。',
'諗清楚先','照撤離');
}
},true);
})();

/* round106: purge/upgrade card picks applied instantly (permanent remove / upgrade + leave camp / gold) -> confirm first (display only) */
(function(){
var bypass={};
function showConfirm(key,btn,title,desc,cancelText,okText){
if(document.querySelector('.nine-confirm'))return;
var shell=(btn.closest&&btn.closest('.modal-backdrop,.modal'))||document.getElementById('appShell')||document.body;
var wrap=document.createElement('div');wrap.className='nine-confirm';
wrap.innerHTML='<div class="nine-confirm-box">'
+'<div class="nine-confirm-title"></div>'
+'<div class="nine-confirm-desc"></div>'
+'<div class="nine-confirm-btns">'
+'<button type="button" class="nine-confirm-cancel"></button>'
+'<button type="button" class="nine-confirm-ok"></button>'
+'</div></div>';
wrap.querySelector('.nine-confirm-title').textContent=title;
wrap.querySelector('.nine-confirm-desc').textContent=desc;
wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
wrap.querySelector('.nine-confirm-ok').textContent=okText;
shell.appendChild(wrap);
wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
});
}
function cardName(btn){
var n=btn.querySelector('.card-name');
return n?n.textContent.trim():'呢張卡';
}
function modalTitle(){
var t=document.querySelector('#infoModal .modal-title,#infoModal h2,#infoModal h3');
return t?t.textContent:'';
}
document.addEventListener('click',function(ev){
var purge=ev.target.closest&&ev.target.closest('#purgeSelectGrid .skill-card');
if(purge&&!bypass.purge){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var costM=purge.textContent.match(/(\d+)\s*移除/);
var cost=costM?+costM[1]:0;
var inCamp=/淨化篝火/.test(modalTitle());
showConfirm('purge',purge,'永久移除「'+cardName(purge)+'」？',
'張卡會即時永久移除，唔可以攞返。'+(cost>0?'同時扣 '+cost+' 金幣。':'')+(inCamp?'移除後即時離開營地，休整／升級／附魔三個免費選項會一齊消失。':''),
'唔移除住','照移除');
return;
}
var up=ev.target.closest&&ev.target.closest('[data-up-uid]');
if(up&&!bypass.up){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var camp=document.getElementById('viewCamp');
var inCamp2=!!(camp&&camp.classList.contains('active'));
showConfirm('up',up,'永久強化「'+cardName(up)+'」？',
'張卡會即時永久強化（名稱加 +、數值提升），唔可以還原。'+(inCamp2?'強化後即時離開營地，休整／附魔／淨化三個免費選項會一齊消失。':'商店強化費會即時扣除。'),
'諗清楚先','照強化');
}
},true);
})();

/* round107: enchant rune pick / fusion confirm / talent node spend applied instantly -> confirm first (display only) */
(function(){
var bypass={};
function showConfirm(key,btn,title,desc,cancelText,okText){
if(document.querySelector('.nine-confirm'))return;
var shell=(btn.closest&&btn.closest('.modal-backdrop,.modal'))||document.getElementById('appShell')||document.body;
var wrap=document.createElement('div');wrap.className='nine-confirm';
wrap.innerHTML='<div class="nine-confirm-box">'
+'<div class="nine-confirm-title"></div>'
+'<div class="nine-confirm-desc"></div>'
+'<div class="nine-confirm-btns">'
+'<button type="button" class="nine-confirm-cancel"></button>'
+'<button type="button" class="nine-confirm-ok"></button>'
+'</div></div>';
wrap.querySelector('.nine-confirm-title').textContent=title;
wrap.querySelector('.nine-confirm-desc').textContent=desc;
wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
wrap.querySelector('.nine-confirm-ok').textContent=okText;
shell.appendChild(wrap);
wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
});
}
document.addEventListener('click',function(ev){
var rune=ev.target.closest&&ev.target.closest('#enchantRuneGrid .enchant-choice-card');
if(rune&&!bypass.rune&&!rune.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var sub=document.getElementById('enchantSub');
var tm=sub&&sub.textContent.match(/已鎖定【([^】]+)】/);
var target=tm?tm[1]:'呢張卡';
var head=rune.querySelector('.enchant-choice-head div div');
var rname=head?head.textContent.trim():'呢個符文';
var cm=rune.textContent.match(/消耗\D*(\d+)/);
var cost=cm?+cm[1]:0;
var well=document.querySelector('#enchantTargetCardBox .card-enchant-well');
var old=well?well.textContent.trim():'';
var camp=document.getElementById('viewCamp');
var inCamp=!!(camp&&camp.classList.contains('active'));
var evt=document.getElementById('viewEvent');
var inEvent=!!(evt&&evt.classList.contains('active'));
showConfirm('rune',rune,'鑲嵌「'+rname+'」去「'+target+'」？',
'符文即時永久鑲嵌'+(old?'，會覆蓋舊詞條「'+old+'」，舊詞條唔可以攞返':'，之後再附魔先可以覆蓋')+'。'
+(cost>0?'同時扣 '+cost+' 金幣。':'')
+(inCamp?'鑲嵌後即時離開營地，休整／升級／淨化三個免費選項會一齊消失。':'')
+(inEvent?'鑲嵌後祭壇免費附魔機會即時用晒。':''),
'諗清楚先','照鑲嵌');
return;
}
var fuse=ev.target.closest&&ev.target.closest('#btnConfirmFusion');
if(fuse&&!bypass.fuse&&!fuse.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var names=[...document.querySelectorAll('.fusion-slot-pill.filled>span:first-child')]
.map(function(e){return e.textContent.trim();}).join('」＋「');
showConfirm('fuse',fuse,'融合消耗兩張素材？',
'「'+(names||'兩張素材卡')+'」會即時永久消耗，合成 1 張混種新卡（數值 85% 合併雙效＋較低門檻）。兩張素材唔可以攞返，今次融合機會亦會用晒。',
'唔融合住','照融合');
return;
}
var node=ev.target.closest&&ev.target.closest('#talentTreeGrid .talent-node-card.can-buy');
if(node&&!bypass.node&&!node.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var nhead=node.querySelector('.talent-node-top div div');
var nname=nhead?nhead.textContent.trim():'呢個天賦';
var ncm=node.textContent.match(/消耗\D*(\d+)/);
var ncost=ncm?+ncm[1]:0;
var shards=null;
try{var t=JSON.parse(localStorage.getItem('dicey_meta_talents_v1'));if(t)shards=t.shards;}catch(e){}
showConfirm('node',node,'升級天賦「'+nname+'」？',
'即時扣 '+ncost+' 貓掌碎片'+(shards!==null?'（現有 '+shards+'，升級後剩 '+(shards-ncost)+'）':'')+'。之後可用免費重置天賦全數退還再重新分配。',
'唔升級住','照升級');
}
},true);
})();

/* round108: reward/artifact picks, full-deck replace/deposit, and leaving a stocked shop applied instantly -> confirm first (display only) */
(function(){
var bypass={};
function showConfirm(key,btn,title,desc,cancelText,okText){
if(document.querySelector('.nine-confirm'))return;
var shell=(btn.closest&&btn.closest('.modal-backdrop,.modal'))||document.getElementById('appShell')||document.body;
var wrap=document.createElement('div');wrap.className='nine-confirm';
wrap.innerHTML='<div class="nine-confirm-box">'
+'<div class="nine-confirm-title"></div>'
+'<div class="nine-confirm-desc"></div>'
+'<div class="nine-confirm-btns">'
+'<button type="button" class="nine-confirm-cancel"></button>'
+'<button type="button" class="nine-confirm-ok"></button>'
+'</div></div>';
wrap.querySelector('.nine-confirm-title').textContent=title;
wrap.querySelector('.nine-confirm-desc').textContent=desc;
wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
wrap.querySelector('.nine-confirm-ok').textContent=okText;
shell.appendChild(wrap);
wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
});
}
function cardName(el){
var n=el&&el.querySelector('.card-name');
return n?n.textContent.trim():'呢張卡';
}
function firstLine(el){
return el?el.innerText.split('\n').map(function(s){return s.trim();}).filter(Boolean)[0]||'呢件寶物':'呢件寶物';
}
function goldNow(){
var g=document.getElementById('shopGoldText');
var m=g&&g.textContent.match(/(\d+)/);
return m?+m[1]:null;
}
function shopPriceFor(name){
var wraps=[...document.querySelectorAll('#shopCardsGrid .shop-item-wrap')];
for(var i=0;i<wraps.length;i++){
var n=wraps[i].querySelector('.card-name');
var btn=wraps[i].querySelector('button.btn-gold');
if(n&&btn&&n.textContent.trim()===name&&!btn.disabled){
var m=btn.textContent.match(/(\d+)/);
return m?+m[1]:null;
}
}
return null;
}
function replaceContext(){
var cancel=document.getElementById('btnCancelReplace');
var text=cancel?cancel.textContent:'';
var gain=text.match(/\+\s*(\d+)\s*金幣/);
return {isShop:!gain,gain:gain?+gain[1]:0};
}
document.addEventListener('click',function(ev){
if(ev.target.closest&&ev.target.closest('[data-inspect-card]'))return;
var reward=ev.target.closest&&ev.target.closest('#rewardGrid .skill-card');
if(reward&&!bypass.reward&&!reward.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var chosen=cardName(reward);
var others=[...document.querySelectorAll('#rewardGrid .skill-card')]
.filter(function(c){return c!==reward;}).map(cardName);
var sub=document.getElementById('rewardSub');
var dm=sub&&sub.textContent.match(/出戰牌陣為\s*(\d+)\/6/);
var deckCount=dm?+dm[1]:null;
var skip=document.getElementById('btnSkipReward');
var sm=skip&&skip.textContent.match(/\+\s*(\d+)\s*金幣/);
var dest=deckCount!==null&&deckCount<6
?'張卡會即時自動裝備入出戰牌組，跟住前往下一關。'
:'出戰牌組已滿，下一步要揀舊卡替換或者將新卡存入備用卡包；揀咗就唔可以返去改揀其他獎勵卡。';
showConfirm('reward',reward,'揀「'+chosen+'」做獎勵？',
dest+(others.length?'另外嘅「'+others.join('」、「')+'」':'')
+(sm?'同放棄換 +'+sm[1]+' 金幣嘅機會':'')+'會一齊消失。',
'返去揀卡','照揀呢張');
return;
}
var artifact=ev.target.closest&&ev.target.closest('#artifactChoiceGrid .artifact-choice-card');
if(artifact&&!bypass.artifact&&!artifact.disabled){
var allArtifacts=[...document.querySelectorAll('#artifactChoiceGrid .artifact-choice-card')];
if(allArtifacts.length>1){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var aname=firstLine(artifact);
var aothers=allArtifacts.filter(function(c){return c!==artifact;}).map(firstLine);
showConfirm('artifact',artifact,'揀「'+aname+'」？',
'件寶物會即時納入收藏並生效，另外嘅「'+aothers.join('」、「')+'」會消失，之後唔可以交換。',
'返去揀寶物','照揀呢件');
return;
}
}
var oldCard=ev.target.closest&&ev.target.closest('#replaceDeckGrid .skill-card');
if(oldCard&&!bypass.replace&&!oldCard.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var newBox=document.getElementById('replaceNewCardBox');
var newName=cardName(newBox);
var oldName=cardName(oldCard);
var ctx=replaceContext();
var price=ctx.isShop?shopPriceFor(newName):null;
var gold=goldNow();
showConfirm('replace',oldCard,'用「'+newName+'」替換「'+oldName+'」？',
'「'+oldName+'」會去備用卡包，「'+newName+'」即時入出戰牌組。'
+(ctx.isShop?'同時扣 '+(price!==null?price:'商店標價')+' 金幣'
+(price!==null&&gold!==null?'（現有 '+gold+'，買完剩 '+(gold-price)+'）':'')
+'，唔可以退貨。':'替換後即時前往下一關，唔可以返去改揀其他獎勵卡。'),
'諗清楚先','照替換');
return;
}
var deposit=ev.target.closest&&ev.target.closest('#btnCancelReplace');
if(deposit&&!bypass.deposit&&!deposit.disabled){
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var dBox=document.getElementById('replaceNewCardBox');
var dName=cardName(dBox);
var dctx=replaceContext();
var dprice=dctx.isShop?shopPriceFor(dName):null;
var dgold=goldNow();
showConfirm('deposit',deposit,'將「'+dName+'」存入備用卡包？',
'出戰牌組唔變，「'+dName+'」會即時存入備用卡包。'
+(dctx.isShop?'同時扣 '+(dprice!==null?dprice:'商店標價')+' 金幣'
+(dprice!==null&&dgold!==null?'（現有 '+dgold+'，買完剩 '+(dgold-dprice)+'）':'')
+'，唔可以退貨。':'同時獲得 +'+dctx.gain+' 金幣並前往下一關，唔可以返去改揀其他獎勵卡。'),
'諗清楚先','照存入');
return;
}
var leave=ev.target.closest&&ev.target.closest('#btnLeaveShop');
if(leave&&!bypass.leaveShop&&!leave.disabled){
var itemNames=[];
document.querySelectorAll('#shopCardsGrid .shop-item-wrap').forEach(function(w){
var btn=w.querySelector('button.btn-gold');
if(btn&&!btn.disabled)itemNames.push(cardName(w));
});
document.querySelectorAll('#shopArtifactsGrid .service-card').forEach(function(w){
var btn=w.querySelector('button.btn-gold');
var strong=w.querySelector('strong');
if(btn&&!btn.disabled&&strong)itemNames.push(strong.textContent.trim());
});
var serviceIds=['btnShopUpgrade','btnShopEnchant','btnShopHeal','btnShopWildPotion','btnShopExorcise','btnShopBall','btnShopRefresh'];
var services=serviceIds.map(function(id){return document.getElementById(id);})
.filter(function(btn){return btn&&!btn.disabled&&getComputedStyle(btn).display!=='none';});
if(!itemNames.length&&!services.length)return;
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var lgold=goldNow();
showConfirm('leaveShop',leave,'離開商店，唔再返嚟？',
'商店仲有 '+(itemNames.length?itemNames.length+' 件可買貨品（'+itemNames.join('、')+'）':'')
+(itemNames.length&&services.length?'同 ':'')
+(services.length?services.length+' 項可用服務／刷新':'')
+'。離開後即時前往下一關，呢間商店嘅貨品同服務會消失，唔可以返轉頭'
+(lgold!==null?'；現有 '+lgold+' 金幣會保留去之後使用。':'。'),
'留低買嘢','照離開');
}
},true);
})();

/* round123: berserk_hourglass -2 HP at first turn start of a battle --
   entering any battle door (or launching plinko towards one) at HP<=2
   dies / consumes phoenix before the player can act, with no warning
   (round109/110 low-HP door confirms never mentioned the hourglass,
   and a lone monster door / monster-only plinko had no confirm at
   all) -> confirm first, mentioning safer doors / heal potion when
   present. Plinko-mode door taps are preview only, safe doors and
   HP>=3 / no-hourglass entry are not guarded. Display only. */
(function(){
 var bypass=false;
 function showConfirm(btn,title,desc,cancelText,okText){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass=true;
   window.__nineDoorBypassUntil=Date.now()+1500;
   btn.click();bypass=false;
  });
 }
 function doorLabel(d){
  var s=d.querySelector('.door-sign');var n=d.querySelector('.door-name');
  return (s?s.textContent.trim():'')+(n?'「'+n.textContent.trim()+'」':'');
 }
 document.addEventListener('click',function(ev){
  if(bypass||(window.__nineDoorBypassUntil>Date.now()))return;
  var door=ev.target.closest&&ev.target.closest(
   '.room-door.door-type-monster,.room-door.door-type-elite,.room-door.door-type-boss,#btnDirectBossEnter');
  var launch=ev.target.closest&&ev.target.closest('#btnLaunchPlinko');
  var btn=door||launch;
  if(!btn||btn.disabled)return;
  var s;
  try{s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');}
  catch(e){return;}
  if(!s||s.phase!=='doors'||!s.player)return;
  if((s.relics||[]).indexOf('berserk_hourglass')<0)return;
  if(s.player.hp>2)return;
  var doors=[...document.querySelectorAll('.room-door')];
  var battleDoors=doors.filter(function(d){
   return /door-type-(monster|elite|boss)/.test(d.className);});
  var safer=doors.filter(function(d){
   return /door-type-(camp|shop|chest|event)/.test(d.className);});
  if(door){
   var toggle=document.getElementById('btnToggleNavMode');
   var plinkoMode=toggle&&toggle.getAttribute('aria-pressed')==='true';
   if(plinkoMode&&doors.length>1&&door.id!=='btnDirectBossEnter')return;
  }else if(!battleDoors.length)return;
  var phoenixAvail=(s.relics||[]).indexOf('phoenix_feather')>=0&&!s.phoenixUsed;
  var hasHeal=(s.potions||[]).indexOf('heal_potion_m')>=0;
  var desc='你而家得 '+s.player.hp+' / '+s.player.maxHp+' HP，仲帶住「狂暴沙漏」：'
   +'戰鬥第一回合開始固定扣 2 HP（護甲擋唔到），未出到牌就會'
   +(phoenixAvail?'打死你，消耗「不死鳥之羽」重生（每場冒險限 1 次）。'
     :'打死你，今局即刻結束。');
  if(launch){
   desc+='今次選路有 '+battleDoors.map(doorLabel).join('、')
    +(safer.length?'，毛線球有機會跌入戰鬥門，唔可以返轉頭；亦可以返直接選路揀安全啲嘅門。'
      :'，毛線球一定跌入戰鬥門，唔可以返轉頭。')
    +'除非中途食到治癒釘回血，否則入戰鬥即刻觸發上面後果。';
  }else{
   var others=doors.filter(function(d){
    return d!==door&&!(door.id==='btnDirectBossEnter'
     &&d.classList.contains('door-type-boss'));});
   if(others.length)desc+='另外嘅 '+others.map(doorLabel).join('、')
    +' 會消失，唔可以返轉頭。';
  }
  desc+=hasHeal?'你有回血藥水，先飲咗回血先入通常更著數。'
   :(safer.length?'先去安全啲嘅門回血／補給通常更著數。'
     :'可以先檢查牌組／飲回血藥水。');
  ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
  showConfirm(btn,
   phoenixAvail?'入戰鬥即刻扣血，會消耗不死鳥，照入？'
    :'入戰鬥即刻扣血足以打死你，照入？',
   desc,'諗清楚先',launch?'照發射':'照入戰鬥');
 },true);
})();

/* round109: low-HP elite/boss door, reroll with lit cards, plinko canvas tap launched instantly -> guard first (display only) */
(function(){
var bypass={};
function showConfirm(key,btn,title,desc,cancelText,okText){
if(document.querySelector('.nine-confirm'))return;
var shell=(btn.closest&&btn.closest('.modal-backdrop,.modal'))||document.getElementById('appShell')||document.body;
var wrap=document.createElement('div');wrap.className='nine-confirm';
wrap.innerHTML='<div class="nine-confirm-box">'
+'<div class="nine-confirm-title"></div>'
+'<div class="nine-confirm-desc"></div>'
+'<div class="nine-confirm-btns">'
+'<button type="button" class="nine-confirm-cancel"></button>'
+'<button type="button" class="nine-confirm-ok"></button>'
+'</div></div>';
wrap.querySelector('.nine-confirm-title').textContent=title;
wrap.querySelector('.nine-confirm-desc').textContent=desc;
wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
wrap.querySelector('.nine-confirm-ok').textContent=okText;
shell.appendChild(wrap);
wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
});
}
function hpNow(){
var el=document.getElementById('hudHp');
var m=el&&el.textContent.match(/(\d+)\s*\/\s*(\d+)/);
return m?{hp:+m[1],max:+m[2]}:null;
}
function lowHp(){
var h=hpNow();
return h&&h.max>0&&h.hp/h.max<=0.25?h:null;
}
document.addEventListener('click',function(ev){
var door=ev.target.closest&&ev.target.closest('.room-door.door-type-elite,.room-door.door-type-boss,#btnDirectBossEnter');
if(door&&!bypass.door&&!door.disabled&&!(window.__nineDoorBypassUntil>Date.now())){
var doors=[...document.querySelectorAll('.room-door')];
var toggle=document.getElementById('btnToggleNavMode');
var plinkoMode=toggle&&toggle.getAttribute('aria-pressed')==='true';
if(plinkoMode&&doors.length>1&&door.id!=='btnDirectBossEnter')return;
var h=lowHp();
if(!h)return;
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var isBoss=door.id==='btnDirectBossEnter'||door.classList.contains('door-type-boss');
var nameEl=door.querySelector&&door.querySelector('.door-name');
var subEl=door.querySelector&&door.querySelector('.door-sub');
var name=nameEl?nameEl.textContent.trim():'守關 Boss';
var sub=subEl?subEl.textContent.trim():'';
var others=doors.filter(function(d){return d!==door;}).map(function(d){
var s=d.querySelector('.door-sign');var n=d.querySelector('.door-name');
return (s?s.textContent.trim():'')+(n?'「'+n.textContent.trim()+'」':'');
}).filter(Boolean);
showConfirm('door',door,'血量低，照入'+(isBoss?'Boss 大門':'精英房')+'？',
'而家得 '+h.hp+' / '+h.max+' HP（25% 或以下）。入去即刻打「'+name+'」'+(sub?'（'+sub+'）':'')
+(others.length?'，另外嘅 '+others.join('、')+' 會消失，唔可以返轉頭。':'，入咗就唔可以返轉頭；可以先檢查牌組／飲回血藥水。'),
others.length?'返去揀其他門':'諗清楚先',isBoss?'照迎戰 Boss':'照入精英房');
return;
}
var reroll=ev.target.closest&&ev.target.closest('#btnReroll');
if(reroll&&!bypass.reroll&&!reroll.disabled){
var lit=[...document.querySelectorAll('#handGrid .skill-card.playable')];
if(!lit.length)return;
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var names=lit.map(function(c){var n=c.querySelector('.card-name');return n?n.textContent.trim():'亮牌';}).join('、');
var rc=document.getElementById('rerollCount');
showConfirm('reroll',reroll,'仲有 '+lit.length+' 張亮牌未出，照重擲？',
'亮牌：'+names+'。出咗亮牌先重擲通常更著數；而家重擲會用 1 次重擲'+(rc?'（剩 '+rc.textContent.trim()+' 次）':'')+'，未鎖定嘅骰會變，亮牌可能熄返。',
'返去出牌','照重擲');
}
},true);
/* plinko canvas is for aiming only; the launch button is the deliberate launch */
function guardCanvas(ev){
var canvas=ev.target.closest&&ev.target.closest('#plinkoCanvas');
if(!canvas)return;
var launch=document.getElementById('btnLaunchPlinko');
if(!launch||launch.disabled)return;
ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
var status=document.getElementById('plinkoStatus');
if(status)status.textContent='已瞄準。撳下面「發射」掣先會發射毛線球，撳畫布唔會誤發。';
}
document.addEventListener('click',guardCanvas,true);
document.addEventListener('touchend',guardCanvas,true);
setInterval(function(){
var status=document.getElementById('plinkoStatus');
if(status&&/點擊即可發射/.test(status.textContent)){
status.textContent=status.textContent.replace(/點擊即可發射[^！]*！/,'撳發射掣先會發射毛線球選路！');
}
},500);
})();

/* round110: low-HP normal door with safer door present / low-HP plinko launch
   into elite-or-boss choices / end turn wasting rerolls with no lit cards
   were one-click wasteful -> confirm first (display only) */
(function(){
 var bypass={};
 function showConfirm(key,btn,title,desc,cancelText,okText){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
  });
 }
 function hpNow(){
  var el=document.getElementById('hudHp');
  var m=el&&el.textContent.match(/(\d+)\s*\/\s*(\d+)/);
  return m?{hp:+m[1],max:+m[2]}:null;
 }
 function lowHp(){
  var h=hpNow();
  return h&&h.max>0&&h.hp/h.max<=0.25?h:null;
 }
 function doorLabel(d){
  var s=d.querySelector('.door-sign');var n=d.querySelector('.door-name');
  return (s?s.textContent.trim():'')+(n?'「'+n.textContent.trim()+'」':'');
 }
 document.addEventListener('click',function(ev){
  var door=ev.target.closest&&ev.target.closest('.room-door.door-type-monster');
  if(door&&!bypass.door&&!door.disabled&&!(window.__nineDoorBypassUntil>Date.now())){
   var doors=[...document.querySelectorAll('.room-door')];
   var toggle=document.getElementById('btnToggleNavMode');
   var plinkoMode=toggle&&toggle.getAttribute('aria-pressed')==='true';
   if(plinkoMode&&doors.length>1)return;
   var safer=doors.filter(function(d){
    return d!==door&&/door-type-(camp|shop|chest|event)/.test(d.className);
   });
   var h=lowHp();
   if(!h||!safer.length)return;
   ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
   var nameEl=door.querySelector('.door-name');
   var subEl=door.querySelector('.door-sub');
   showConfirm('door',door,'血量低，照入怪房？',
    '而家得 '+h.hp+' / '+h.max+' HP（25% 或以下）。入去即刻打「'
    +(nameEl?nameEl.textContent.trim():'怪房')+'」'
    +(subEl?'（'+subEl.textContent.trim()+'）':'')
    +'，另外嘅 '+safer.map(doorLabel).join('、')
    +' 會消失，唔可以返轉頭。',
    '返去揀安全啲嘅門','照入怪房');
   return;
  }
  var launch=ev.target.closest&&ev.target.closest('#btnLaunchPlinko');
  if(launch&&!bypass.launch&&!launch.disabled&&!(window.__nineDoorBypassUntil>Date.now())){
   var risky=[...document.querySelectorAll('.room-door.door-type-elite,.room-door.door-type-boss')];
   var h2=lowHp();
   if(!h2||!risky.length)return;
   ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
   showConfirm('launch',launch,'血量低，照發射彈珠？',
    '而家得 '+h2.hp+' / '+h2.max+' HP（25% 或以下）。今次選路有 '
    +risky.map(doorLabel).join('、')
    +'，毛線球有機會跌入去要即刻開打，唔可以返轉頭；亦可以返直接選路自己揀門。',
    '諗清楚先','照發射');
   return;
  }
  var end=ev.target.closest&&ev.target.closest('#btnEndTurn');
  if(end&&!bypass.end&&!end.disabled&&!(window.__nineEndBypassUntil>Date.now())){
   var lit=document.querySelectorAll('#handGrid .skill-card.playable').length;
   if(lit)return;
   var rc=document.getElementById('rerollCount');
   var left=rc?parseInt(rc.textContent,10):0;
   var usable=document.querySelectorAll('#diceTray .die-btn:not(.locked):not(.frozen)').length;
   if(!left||left<=0||!usable)return;
   ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
   showConfirm('end',end,'仲有 '+left+' 次重擲未用，照結束回合？',
    '而家冇亮牌出到，但重擲未鎖定嘅骰有機會湊到亮牌。結束回合後重擲機會會浪費，敵人即刻行動。',
    '返去重擲','照結束回合');
  }
 },true);
})();

/* round111: next-card buff skills (charge/forte) wasted CD when buff already
   active or no lit cards + no rerolls (buff clears next turn); align/tune
   wasted CD when every die already same element -> confirm first (display only) */
(function(){
 var bypass={};
 function showConfirm(key,btn,title,desc,cancelText,okText){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
  });
 }
 function saveNow(){
  try{return JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');}
  catch(e){return null;}
 }
 document.addEventListener('click',function(ev){
  var btn=ev.target.closest&&ev.target.closest('#playerSkillsRow .skill-btn[data-skill-id]');
  if(!btn||btn.disabled||bypass.skill)return;
  var id=btn.dataset.skillId;
  var top=btn.querySelector('.skill-btn-top span');
  var name=top?top.textContent.trim():'技能';
  var s=saveNow(); if(!s||!s.player)return;
  if(id==='charge'||id==='forte_resonance'){
   var active=id==='charge'?!!s.player.doubleNextAtk:!!s.player.echoNextCard;
   var lit=document.querySelectorAll('#handGrid .skill-card.playable').length;
   var rc=document.getElementById('rerollCount');
   var left=typeof s.rerollsLeft==='number'?s.rerollsLeft:(rc?parseInt(rc.textContent,10):0);
   if(active){
    ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
    showConfirm('skill',btn,'「'+name+'」效果已經生效緊',
     '下一張牌嘅加倍效果已經準備好，再發動只會重複同一個效果，技能照樣進入冷卻。',
     '留返技能','照發動');
   }else if(!lit&&!(left>0)){
    ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
    showConfirm('skill',btn,'冇亮牌又冇重擲，照發動「'+name+'」？',
     '而家冇亮牌出到，重擲亦用晒；加倍效果只維持今回合，下回合開始就會消失，技能照樣進入冷卻。',
     '留返技能','照發動');
   }
   return;
  }
  if(id==='align_dice'||id==='pitch_tune'){
   var dice=(s.playerDice||[]).filter(function(d){return d&&!d.frozen&&d.element!=='wild';});
   var els={}; dice.forEach(function(d){els[d.element]=true;});
   if(Object.keys(els).length<=1){
    ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
    showConfirm('skill',btn,'全部骰已經同元素，照發動「'+name+'」？',
     '場上普通骰已經全部係同一元素，冇骰可以再轉，技能照樣進入冷卻。',
     '留返技能','照發動');
   }
  }
 },true);
})();

/* round111b: reroll count label was stale (2) after reload-continue with
   rerollsLeft 0 -> sync label from save during battle (display only) */
setInterval(function(){
 var v=document.getElementById('viewBattle');
 if(!v||!v.classList.contains('active'))return;
 var rc=document.getElementById('rerollCount'); if(!rc)return;
 try{
  var s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');
  if(s&&s.phase==='player'&&typeof s.rerollsLeft==='number'
     &&rc.textContent!==String(s.rerollsLeft))rc.textContent=String(s.rerollsLeft);
 }catch(e){}
},400);

/* round112: debuff skills into enemy mirror reflected onto player;
   hex_seal fully no-op; +1 reroll skills while every die frozen
   were one-click wasteful -> confirm first (display only) */
(function(){
 var bypass={};
 function showConfirm(key,btn,title,desc,cancelText,okText){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass[key]=true;btn.click();bypass[key]=false;
  });
 }
 function saveNow(){
  try{return JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');}
  catch(e){return null;}
 }
 var mirrorDesc={
  bash:'敵人「鏡像反彈」生效緊，猛擊嘅 2 回合易傷會反彈返去你身上（受傷害 +40%），敵人唔會中易傷；得 6 點傷害照計。',
  acid_flask:'敵人「鏡像反彈」生效緊，腐蝕藥瓶嘅灼燒同 2 層中毒會反彈返去你身上同你嘅手牌，敵人唔會中毒；得 4 點傷害照計。',
  hex_seal:'敵人「鏡像反彈」生效緊，煉金封鎖嘅沉默同冰凍會反彈返去你嘅手牌同骰子，敵人唔受影響。',
  alchemy_catalyst:'敵人「鏡像反彈」生效緊，敵人未中毒時催化劑施加嘅 3 層中毒會反彈返去你身上。'
 };
 document.addEventListener('click',function(ev){
  var btn=ev.target.closest&&ev.target.closest('#playerSkillsRow .skill-btn[data-skill-id]');
  if(!btn||btn.disabled||bypass.skill)return;
  var id=btn.dataset.skillId;
  var top=btn.querySelector('.skill-btn-top span');
  var name=top?top.textContent.trim():'技能';
  var s=saveNow(); if(!s||!s.player||!s.enemy)return;
  if(mirrorDesc[id]&&(s.enemy.mirrorTurns||0)>0
     &&!(id==='alchemy_catalyst'&&(s.enemy.poison||0)>0)){
   ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
   showConfirm('skill',btn,'敵人鏡像反彈緊，照發動「'+name+'」？',
    mirrorDesc[id]+'技能照樣進入冷卻；等鏡像完咗先用通常更著數。',
    '留返技能','照發動');
   return;
  }
  if(id==='hex_seal'){
   var hand=s.enemy.hand||[];
   var handDown=hand.length>0&&hand.every(function(c){return c.silenced||c.used;});
   var dice=s.enemy.dice||[];
   var diceFrozen=dice.length>0&&dice.every(function(d){return d.frozen||d.frozenNext;});
   if(handDown&&diceFrozen){
    ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
    showConfirm('skill',btn,'敵牌同敵骰已經封晒，照發動「'+name+'」？',
     '敵人手牌已經全部沉默／用咗，骰子亦全部冰凍，煉金封鎖冇嘢可以再封，技能照樣進入冷卻。',
     '留返技能','照發動');
   }
   return;
  }
  if(id==='shadow_step'||id==='precision_calibrate'){
   var pd=s.playerDice||[];
   if(pd.length&&pd.every(function(d){return d.frozen;})){
    ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
    showConfirm('skill',btn,'全部骰冰凍緊，照發動「'+name+'」？',
     '而家全部骰都冰凍，冇骰可以重擲，技能加嘅 1 次重擲今回合用唔到'
     +(id==='shadow_step'?'（+2 連擊照計）':'（4 點護甲照計）')
     +'，技能照樣進入冷卻。',
     '留返技能','照發動');
   }
  }
 },true);
})();

/* round113: debuff cards (and venom/ember/frost enchantments) played
   into enemy mirror reflected onto player with no warning -> confirm
   first (display only; damage/block/heal still apply, only the
   debuff part bounces back) */
(function(){
 var bypass=false;
 function showConfirm(btn,title,desc){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel">留返張牌</button>'
   +'<button type="button" class="nine-confirm-ok">照出牌</button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass=true;btn.click();bypass=false;
  });
 }
 /* card id -> reflected debuff wording (checked against data.js
    execute bodies: applyVulnerable/Weak/Poison/Freeze/Silence/
    BurnCards/silenceHighestDamageCard on ctx.foe) */
 var debuff={
  fire_strike:'灼燒手牌',fire_spark:'灼燒手牌',blaze_pair:'灼燒手牌',
  thunder_cataclysm:'灼燒手牌',cinder_guard:'灼燒手牌',
  flame_barrage:'灼燒手牌',pyro_overdrive:'灼燒手牌',
  phoenix_flare:'灼燒手牌',solar_supernova:'灼燒手牌',
  magma_carapace:'灼燒手牌',
  ice_chip:'冰凍骰子',glacier_wall:'冰凍骰子',
  full_house_nova:'冰凍骰子',time_stop:'冰凍骰子',
  frost_shield:'冰凍骰子',permafrost_spikes:'冰凍骰子',
  hail_tempest:'冰凍骰子',aurora_zero:'冰凍骰子',
  luminous_prism:'冰凍骰子',
  dark_curse:'沉默手牌',forced_seal:'沉默手牌',
  void_annihilation:'沉默手牌',
  poison_dart:'中毒',blight_sip:'中毒',venom_explosion:'中毒',
  venom_sting:'中毒同虛弱',armor_breaker:'易傷',
  overload_thunder:'易傷',radiant_judgement:'易傷',
  blood_feast:'虛弱',titan_aegis:'虛弱',shadow_needle:'虛弱',
  two_pair_barrage:'灼燒同沉默手牌',
  abyss_shackle:'沉默、冰凍同虛弱'
 };
 var enchantDebuff={venom:'劇毒附魔嘅中毒',ember:'餘燼附魔嘅灼燒',
  frost:'寒霜附魔嘅冰凍（50% 機率）'};
 /* round114: elemental_conductor weakness crit applies 1 vulnerable
    via applyVulnerable, so even a safe damage card bounces it back
    off enemy mirror. card ids grouped by attackElements (damage
    cards only, checked against data.js execute bodies) */
 var atkByWeakness={
  fire:' fire_strike fire_spark blaze_pair vampire_claw two_pair_barrage flame_detonate blood_ritual overload_thunder thunder_cataclysm five_same_cataclysm arcane_forge berserker_rage elemental_convergence frostfire_twins ember_bolt flame_barrage pyro_overdrive phoenix_flare solar_supernova magma_carapace chromatic_flare infinity_crown ',
  wind:' wind_jab gale_combo gale_storm four_diff_harmony elemental_resonance five_same_cataclysm thunder_pulse overload_resonance elemental_convergence tempest_quake hail_tempest breeze_step zephyr_twin cyclone_shift tempest_slash sky_typhoon astral_zephyr infinity_crown ',
  earth:' pair_hit shield_slam armor_breaker triple_crush five_same_cataclysm armor_to_gold tempest_slash stone_toss quake_stomp magma_carapace cataclysm_quake quick_knuckle coin_toss_strike gambler_combo infinity_crown ',
  ice:' ice_chip full_house_nova five_same_cataclysm frostfire_twins icicle_lance hail_tempest cryo_shatter aurora_zero abyss_shackle infinity_crown ',
  dark:' dark_curse poison_dart vampire_fang_card greed_hand vampire_claw venom_sting two_pair_barrage shadow_execute blood_ritual blood_feast thunder_cataclysm five_same_cataclysm void_time_bomb soul_harvest elemental_convergence eclipse_cycle shadow_needle venom_explosion abyss_shackle nightmare_scythe void_annihilation infinity_crown ',
  light:' dice_shift overload_thunder four_diff_harmony elemental_resonance five_same_cataclysm thunder_pulse adversity_purify overload_resonance dawn_spark radiant_judgement seraph_decree chromatic_flare infinity_crown '
 };
 document.addEventListener('click',function(ev){
  if(bypass)return;
  if(ev.target.closest&&ev.target.closest('[data-inspect-card]'))return;
  var btn=ev.target.closest&&ev.target.closest('#handGrid .skill-card.playable');
  if(!btn)return;
  var s;
  try{s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');}
  catch(e){return;}
  if(!s||s.phase!=='player'||!s.enemy||(s.enemy.mirrorTurns||0)<=0)return;
  var uid=btn.dataset.handUid;
  var slot=(s.playerHand||[]).filter(function(c){
   return c&&String(c.uid)===String(uid);})[0];
  if(!slot)return;
  var parts=[];
  if(debuff[slot.id])parts.push(debuff[slot.id]);
  /* double-sided cards only debuff on the back face */
  if(slot.id==='frostfire_twins'&&slot.transformed)
   parts.push('冰凍骰子（機率）');
  if(slot.id==='eclipse_cycle'&&slot.transformed)parts.push('易傷');
  if(slot.enchantment&&enchantDebuff[slot.enchantment])
   parts.push(enchantDebuff[slot.enchantment]);
  /* round127: fused cards execute both source cards (front faces)
     plus recipe.extraEnchantment, none of which the id lists above
     can see -- resolve sources from save customCards (recursive
     for nested fusions) */
  var fusedSources=[];
  (function collect(id,depth){
   var rec=depth<4&&s.customCards&&s.customCards[id];
   if(!rec)return;
   [rec.sourceIdA,rec.sourceIdB].forEach(function(src){
    if(!src)return;
    if(s.customCards[src])collect(src,depth+1);
    else fusedSources.push(src);
   });
   if(depth===0&&rec.extraEnchantment&&rec.extraEnchantment!==slot.enchantment
      &&enchantDebuff[rec.extraEnchantment])
    parts.push('融合額外'+enchantDebuff[rec.extraEnchantment]);
  })(slot.id,0);
  fusedSources.forEach(function(src){
   if(debuff[src])parts.push(debuff[src]);
  });
  if((s.relics||[]).indexOf('elemental_conductor')>=0
     &&(s.conductorCountThisTurn||0)<2
     &&atkByWeakness[s.enemy.weakness]
     &&(atkByWeakness[s.enemy.weakness].indexOf(' '+slot.id+' ')>=0
        ||fusedSources.some(function(src){
          return atkByWeakness[s.enemy.weakness]
           .indexOf(' '+src+' ')>=0;})))
   parts.push('元素超導環克制觸發嘅 1 回合易傷');
  if(!parts.length)return;
  var nameEl=btn.querySelector('.card-name');
  var name=nameEl?nameEl.textContent.trim():'呢張牌';
  ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
  showConfirm(btn,'敵人鏡像反彈緊，照出「'+name+'」？',
   '敵人「鏡像反彈」生效緊，呢張牌嘅'+parts.join('、')
   +'會反彈返去你身上／你嘅手牌同骰子，敵人唔會中招；'
   +'傷害、護甲同回血照計。等鏡像完咗先出通常更著數。');
 },true);
})();

/* round115: sleight_steal randomly copies an enemy hand card and
   casts it at once; into enemy mirror a copied debuff card (or a
   conductor weakness crit from a copied damage/domain card)
   reflected onto the player with no warning -> confirm first.
   Pool mirrors game.js: enemy hand minus curse cards, transform
   cards cast their front face. No card names/counts are shown, so
   the hidden enemy hand is not revealed (display only) */
(function(){
 var bypass=false;
 function showConfirm(btn,title,desc){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel">留返技能</button>'
   +'<button type="button" class="nine-confirm-ok">照發動</button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass=true;btn.click();bypass=false;
  });
 }
 var debuffIds=' fire_strike fire_spark blaze_pair thunder_cataclysm cinder_guard flame_barrage pyro_overdrive phoenix_flare solar_supernova magma_carapace ice_chip glacier_wall full_house_nova time_stop frost_shield permafrost_spikes hail_tempest aurora_zero luminous_prism dark_curse forced_seal void_annihilation poison_dart blight_sip venom_explosion venom_sting armor_breaker overload_thunder radiant_judgement blood_feast titan_aegis shadow_needle two_pair_barrage abyss_shackle ';
 var curseIds=' void_shackles corrosive_whispers ';
 var atkByWeakness={
  fire:' fire_strike fire_spark blaze_pair vampire_claw two_pair_barrage flame_detonate blood_ritual overload_thunder thunder_cataclysm five_same_cataclysm arcane_forge berserker_rage elemental_convergence frostfire_twins ember_bolt flame_barrage pyro_overdrive phoenix_flare solar_supernova magma_carapace chromatic_flare infinity_crown inferno_domain ',
  wind:' wind_jab gale_combo gale_storm four_diff_harmony elemental_resonance five_same_cataclysm thunder_pulse overload_resonance elemental_convergence tempest_quake hail_tempest breeze_step zephyr_twin cyclone_shift tempest_slash sky_typhoon astral_zephyr infinity_crown ',
  earth:' pair_hit shield_slam armor_breaker triple_crush five_same_cataclysm armor_to_gold tempest_slash stone_toss quake_stomp magma_carapace cataclysm_quake quick_knuckle coin_toss_strike gambler_combo infinity_crown ',
  ice:' ice_chip full_house_nova five_same_cataclysm icicle_lance hail_tempest cryo_shatter aurora_zero abyss_shackle infinity_crown glacial_sanctuary ',
  dark:' dark_curse poison_dart vampire_fang_card greed_hand vampire_claw venom_sting two_pair_barrage shadow_execute blood_ritual blood_feast thunder_cataclysm five_same_cataclysm void_time_bomb soul_harvest elemental_convergence shadow_needle venom_explosion abyss_shackle nightmare_scythe void_annihilation infinity_crown ',
  light:' dice_shift overload_thunder four_diff_harmony elemental_resonance five_same_cataclysm thunder_pulse adversity_purify overload_resonance dawn_spark radiant_judgement seraph_decree chromatic_flare infinity_crown astral_domain '
 };
 document.addEventListener('click',function(ev){
  if(bypass)return;
  var btn=ev.target.closest&&ev.target.closest('#playerSkillsRow .skill-btn[data-skill-id="sleight_steal"]');
  if(!btn||btn.disabled)return;
  var s;
  try{s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');}
  catch(e){return;}
  if(!s||s.phase!=='player'||!s.enemy||(s.enemy.mirrorTurns||0)<=0)return;
  var pool=(s.enemy.hand||[]).filter(function(c){
   return c&&c.id&&curseIds.indexOf(' '+c.id+' ')<0;});
  if(!pool.length)return;
  var risky=pool.some(function(c){
   return debuffIds.indexOf(' '+c.id+' ')>=0;});
  var conductorRisk=!risky&&(s.relics||[]).indexOf('elemental_conductor')>=0
   &&(s.conductorCountThisTurn||0)<2
   &&atkByWeakness[s.enemy.weakness]
   &&pool.some(function(c){
     return atkByWeakness[s.enemy.weakness].indexOf(' '+c.id+' ')>=0;});
  if(!risky&&!conductorRisk)return;
  ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
  showConfirm(btn,'敵人鏡像反彈緊，照發動「巧手竊取」？',
   risky
    ? '敵人「鏡像反彈」生效緊，巧手竊取會隨機複製敵人場上 1 張牌即時發動；有機會抽中帶減益嘅牌，減益會反彈返去你身上／你嘅手牌同骰子，敵人唔會中招，技能照樣進入冷卻。等鏡像完咗先用通常更著數。'
    : '敵人「鏡像反彈」生效緊，巧手竊取會隨機複製敵人場上 1 張牌即時發動；有機會抽中克制敵人弱點嘅傷害牌，元素超導環觸發嘅 1 回合易傷會反彈返去你身上，技能照樣進入冷卻。等鏡像完咗先用通常更著數。');
 },true);
})();

/* round116: lethal thorns / obsidian-spikes reflect. Playing a
   damage card (or bash/acid/steal) when enemy thorns (+3 obsidian
   spikes if it has block) >= player hp+block kills the player on
   the reflect -- thorns retaliate even on the killing blow -- with
   no warning; with phoenix feather it silently consumes the revive.
   Confirm first (display only). No guard when the reflect is not
   lethal, the card deals no damage, or immune-first-hit eats the
   hit (no thorns then). */
(function(){
 var bypass=false;
 function showConfirm(btn,title,desc,cancelText,okText){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass=true;btn.click();bypass=false;
  });
 }
 /* damage card ids (checked against data.js execute dealDamage) */
 var dmgIds=' fire_strike wind_jab pair_hit ice_chip dark_curse poison_dart fire_spark vampire_fang_card blaze_pair gale_combo shield_slam armor_breaker dice_shift greed_hand vampire_claw venom_sting two_pair_barrage flame_detonate shadow_execute blood_ritual triple_crush gale_storm overload_thunder four_diff_harmony elemental_resonance blood_feast full_house_nova thunder_cataclysm five_same_cataclysm arcane_forge void_time_bomb armor_to_gold thunder_pulse adversity_purify berserker_rage soul_harvest overload_resonance elemental_convergence myriad_stars frostfire_twins eclipse_cycle tempest_quake ember_bolt flame_barrage pyro_overdrive phoenix_flare solar_supernova icicle_lance hail_tempest cryo_shatter aurora_zero breeze_step zephyr_twin cyclone_shift tempest_slash sky_typhoon astral_zephyr stone_toss quake_stomp magma_carapace cataclysm_quake dawn_spark radiant_judgement seraph_decree shadow_needle venom_explosion abyss_shackle nightmare_scythe void_annihilation quick_knuckle coin_toss_strike gambler_combo chromatic_flare infinity_crown inferno_domain glacial_sanctuary astral_domain ';
 var curseIds=' void_shackles corrosive_whispers ';
 document.addEventListener('click',function(ev){
  if(bypass)return;
  if(ev.target.closest&&ev.target.closest('[data-inspect-card]'))return;
  var cardBtn=ev.target.closest&&ev.target.closest('#handGrid .skill-card.playable');
  var skillBtn=ev.target.closest&&ev.target.closest('#playerSkillsRow .skill-btn');
  var btn=cardBtn||skillBtn;
  if(!btn||btn.disabled)return;
  var s;
  try{s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');}
  catch(e){return;}
  if(!s||s.phase!=='player'||!s.enemy||!s.player)return;
  if((s.enemy.immuneFirstHitLeft||0)>0)return;
  var thorns=s.enemy.thorns||0;
  var obsidian=(s.enemy.passiveId==='obsidian_spikes'&&(s.enemy.block||0)>0)?3:0;
  var reflect=thorns+obsidian;
  if(reflect<=0)return;
  var pool=s.player.hp+(s.player.block||0);
  if(reflect<pool)return;
  var name='',kind='';
  if(cardBtn){
   var slot=(s.playerHand||[]).filter(function(c){
    return c&&String(c.uid)===String(cardBtn.dataset.handUid);})[0];
   if(!slot||dmgIds.indexOf(' '+slot.id+' ')<0)return;
   /* round119: domain cards deal no damage when played, and the
      safe face of a double-sided card deals none either -- the
      prismatic-prism extra hit is judged by the round118 guard */
   if(slot.id==='inferno_domain'||slot.id==='glacial_sanctuary'
      ||slot.id==='astral_domain')return;
   if((slot.id==='frostfire_twins'&&slot.transformed)
      ||(slot.id==='eclipse_cycle'&&!slot.transformed)
      ||(slot.id==='tempest_quake'&&slot.transformed))return;
   /* round120: burning card self-damage is judged by the
      round118 guard below, which knows the burn order */
   if(slot.burning)return;
   /* round125: blood_ritual self-damage shrinks the pool
      before reflect -- judged by the round118 guard below */
   if(slot.id==='blood_ritual')return;
   var nameEl=cardBtn.querySelector('.card-name');
   name=nameEl?nameEl.textContent.trim():'呢張牌';kind='card';
  }else{
   var id=skillBtn.dataset.skillId;
   if(id==='bash'||id==='acid_flask'){kind='skill';}
   else if(id==='sleight_steal'){
    var epool=(s.enemy.hand||[]).filter(function(c){
     return c&&c.id&&curseIds.indexOf(' '+c.id+' ')<0;});
    /* empty pool deals 5 damage; otherwise only risky if a
       damage card can be copied (names/counts not shown) */
    if(epool.length&&!epool.some(function(c){
      return dmgIds.indexOf(' '+c.id+' ')>=0;}))return;
    /* round125: copied blood_ritual self-damage judged below */
    if(epool.some(function(c){return c.id==='blood_ritual';}))return;
    kind='steal';
   }else return;
   var sNameEl=skillBtn.querySelector('.skill-name')||skillBtn;
   name=(sNameEl.textContent||'呢個技能').trim().split(/\s/)[0].replace(/(可用|冷卻.*|CD.*)$/,'');
  }
  var phoenix=(s.relics||[]).indexOf('phoenix_feather')>=0&&!s.phoenixUsed;
  var parts=[];
  if(thorns>0)parts.push('敵人 '+thorns+' 點荊棘反傷（打死敵人都照反彈）');
  if(obsidian>0)parts.push('黑曜尖刺 3 點反傷（敵人有護甲時被擊觸發，敵人未死先計）');
  ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
  showConfirm(btn,
   phoenix?'反傷會觸發不死鳥重生，照'+(kind==='card'?'出「'+name+'」':'發動「'+name+'」')+'？'
          :'反傷足以打死你，照'+(kind==='card'?'出「'+name+'」':'發動「'+name+'」')+'？',
   '你而家得 '+s.player.hp+' HP'+((s.player.block||0)>0?'＋'+s.player.block+' 護甲':'')
   +'，'+parts.join('加埋')+'，合共 '+reflect+' 點反傷'
   +(kind==='steal'?'（巧手竊取隨機複製敵牌，抽中傷害牌先會觸發）':'')
   +(phoenix?'，會打死你並消耗「不死鳥之羽」重生（每場冒險限 1 次）。'
            :'，足以打死你，今局會即刻結束。')
   +'先加護甲／回血，或者用唔打傷敵人嘅牌通常更著數。',
   kind==='card'?'留返張牌':'留返技能',
   kind==='card'?'照出牌':'照發動');
 },true);
})();

/* round117: core_overload manually fires the slot-1 magitech card,
   and ending the turn auto-fires it (forgemaster) plus the inferno
   domain tick -- a damage card there into lethal thorns/obsidian
   reflect killed the player (or silently consumed phoenix) with
   no warning -> confirm first (display only). No guard when the
   slot-1 card deals no damage, the reflect is not lethal, or
   immune-first-hit eats every damage source. */
(function(){
 var bypass=false;
 function showConfirm(btn,title,desc,cancelText,okText,isEnd){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass=true;
   if(isEnd)window.__nineEndBypassUntil=Date.now()+1500;
   btn.click();bypass=false;
  });
 }
 /* damage card ids (same list as round116, checked vs data.js) */
 var dmgIds=' fire_strike wind_jab pair_hit ice_chip dark_curse poison_dart fire_spark vampire_fang_card blaze_pair gale_combo shield_slam armor_breaker dice_shift greed_hand vampire_claw venom_sting two_pair_barrage flame_detonate shadow_execute blood_ritual triple_crush gale_storm overload_thunder four_diff_harmony elemental_resonance blood_feast full_house_nova thunder_cataclysm five_same_cataclysm arcane_forge void_time_bomb armor_to_gold thunder_pulse adversity_purify berserker_rage soul_harvest overload_resonance elemental_convergence myriad_stars frostfire_twins eclipse_cycle tempest_quake ember_bolt flame_barrage pyro_overdrive phoenix_flare solar_supernova icicle_lance hail_tempest cryo_shatter aurora_zero breeze_step zephyr_twin cyclone_shift tempest_slash sky_typhoon astral_zephyr stone_toss quake_stomp magma_carapace cataclysm_quake dawn_spark radiant_judgement seraph_decree shadow_needle venom_explosion abyss_shackle nightmare_scythe void_annihilation quick_knuckle coin_toss_strike gambler_combo chromatic_flare infinity_crown ';
 var curseIds=' void_shackles corrosive_whispers ';
 function slotDealsDamage(slot){
  if(!slot||curseIds.indexOf(' '+slot.id+' ')>=0)return false;
  if(slot.id==='inferno_domain'||slot.id==='glacial_sanctuary')
   return !!slot.domainActive; /* inactive domain only activates */
  if(slot.id==='astral_domain')return false;
  return dmgIds.indexOf(' '+slot.id+' ')>=0;
 }
 document.addEventListener('click',function(ev){
  if(bypass)return;
  var coreBtn=ev.target.closest&&ev.target.closest('#playerSkillsRow .skill-btn[data-skill-id="core_overload"]');
  var endBtn=ev.target.closest&&ev.target.closest('#btnEndTurn');
  var btn=coreBtn||endBtn;
  if(!btn||btn.disabled)return;
  var s;
  try{s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');}
  catch(e){return;}
  if(!s||s.phase!=='player'||!s.enemy||!s.player)return;
  var thorns=s.enemy.thorns||0;
  var obsidian=(s.enemy.passiveId==='obsidian_spikes'&&(s.enemy.block||0)>0)?3:0;
  var reflect=thorns+obsidian;
  if(reflect<=0)return;
  var sources=[],slot=(s.playerHand||[])[0];
  /* round125: slot-1 blood_ritual self-damage judged below */
  if(slot&&slot.id==='blood_ritual')return;
  if(coreBtn){
   if(!slotDealsDamage(slot))return;
   sources.push('核心過載會即時觸發 1 號魔導槽嘅傷害牌');
  }else{
   if(s.classId==='forgemaster'&&slotDealsDamage(slot))
    sources.push('結束回合會自動觸發 1 號魔導槽嘅傷害牌');
   var inferno=(s.playerHand||[]).some(function(c){
    return c&&c.id==='inferno_domain'&&c.domainActive;});
   var burning=(s.enemy.hand||[]).some(function(c){return c&&c.burning;});
   if(inferno&&burning)
    sources.push('烈焰領域會喺回合末燒傷敵人');
   if(!sources.length)return;
  }
  /* immune-first-hit eats the first damage source, no reflect */
  var hits=sources.length-((s.enemy.immuneFirstHitLeft||0)>0?1:0);
  if(hits<=0)return;
  var pool=s.player.hp+(s.player.block||0);
  if(reflect*hits<pool)return;
  var phoenix=(s.relics||[]).indexOf('phoenix_feather')>=0&&!s.phoenixUsed;
  var parts=[];
  if(thorns>0)parts.push('敵人 '+thorns+' 點荊棘反傷（打死敵人都照反彈）');
  if(obsidian>0)parts.push('黑曜尖刺 3 點反傷（敵人有護甲時被擊觸發，敵人未死先計）');
  ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
  showConfirm(btn,
   phoenix?'反傷會觸發不死鳥重生，照'+(coreBtn?'發動「核心過載」':'結束回合')+'？'
          :'反傷足以打死你，照'+(coreBtn?'發動「核心過載」':'結束回合')+'？',
   sources.join('，')+'。你而家得 '+s.player.hp+' HP'
   +((s.player.block||0)>0?'＋'+s.player.block+' 護甲':'')
   +'，'+parts.join('加埋')
   +(hits>1?'，兩次傷害合共最多 '+reflect*hits+' 點反傷':'，合共 '+reflect+' 點反傷')
   +(phoenix?'，會打死你並消耗「不死鳥之羽」重生（每場冒險限 1 次）。'
            :'，足以打死你，今局會即刻結束。')
   +'先加護甲／回血，或者換走 1 號槽張牌通常更著數。',
   coreBtn?'留返技能':'唔結束住',
   coreBtn?'照發動':'照結束回合',!!endBtn);
 },true);
})();

/* round118: cumulative reflect from multi-segment actions. Each
   dealDamage segment triggers thorns (even on the killing blow)
   and obsidian spikes (only while the enemy survives with block
   before the hit), so a 3-hit card / thunder_pulse second hit /
   echo repeat / rogue combo bonus hit can kill the player in
   total even when one segment's reflect is not lethal -- with no
   warning (or silently consuming phoenix). Simulate the segment
   sequence (immune-first-hit eats one segment, enemy death stops
   multi-hit loops, obsidian stops once enemy block is gone) and
   confirm first when the cumulative reflect is lethal. Display
   only; single-segment lethal cases are already handled by the
   round116/117 guards registered earlier.
   round119: prismatic_prism extra hit (8 all-element damage when
   the played card is the 3rd distinct element this turn, once
   per turn, only while both sides are alive) is one more segment
   after rogue/gale -- even a safe card can kill the player via
   that hit alone. Card theme tracked like game.js (face theme,
   neutral falls back to attackElements[0], double-sided uses the
   current face); domain cards and safe faces deal no damage
   themselves, and printed heal counts towards the pool.
   round125: blood_ritual selfDamage (4, upgraded 3; block
   cannot absorb it, hp floors at 1) shrinks the pool before
   its hit's reflect -- hp6 vs thorns3 looked safe (3<6) but
   self -4 then reflect -3 killed the player with no warning
   (or silently consumed phoenix), likewise echo repeat,
   steal copying it, and core/automagi triggering it in
   slot 1. Simulate hp/block separately so the floor and
   block absorption stay exact; earlier single-hit guards
   defer blood_ritual to this guard.
   round120: a burning hand card self-damages 3 HP before it
   executes (block does not absorb it; detonate_burn passive
   adds another 3 if the player survives the first) -- that
   alone could kill the player (or silently consume phoenix)
   even on a safe card with no thorns, and it shrinks the pool
   before any reflect. Judge burn first, then reflect. */
(function(){
 var bypass=false;
 function showConfirm(btn,title,desc,cancelText,okText,isEnd){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass=true;
   if(isEnd)window.__nineEndBypassUntil=Date.now()+1500;
   btn.click();bypass=false;
  });
 }
 /* multi-hit cards: [segments, dmg, upgraded dmg, elements] */
 var SEG={
  gale_combo:[3,4,6,'wind'],flame_barrage:[3,4,6,'fire'],
  icicle_lance:[2,3,5,'ice'],hail_tempest:[3,4,6,'ice,wind'],
  zephyr_twin:[2,3,4,'wind'],tempest_slash:[5,3,4,'wind,earth'],
  quick_knuckle:[2,4,6,'earth']};
 var dmgIds=' fire_strike wind_jab pair_hit ice_chip dark_curse poison_dart fire_spark vampire_fang_card blaze_pair gale_combo shield_slam armor_breaker dice_shift greed_hand vampire_claw venom_sting two_pair_barrage flame_detonate shadow_execute blood_ritual triple_crush gale_storm overload_thunder four_diff_harmony elemental_resonance blood_feast full_house_nova thunder_cataclysm five_same_cataclysm arcane_forge void_time_bomb armor_to_gold thunder_pulse adversity_purify berserker_rage soul_harvest overload_resonance elemental_convergence myriad_stars frostfire_twins eclipse_cycle tempest_quake ember_bolt flame_barrage pyro_overdrive phoenix_flare solar_supernova icicle_lance hail_tempest cryo_shatter aurora_zero breeze_step zephyr_twin cyclone_shift tempest_slash sky_typhoon astral_zephyr stone_toss quake_stomp magma_carapace cataclysm_quake dawn_spark radiant_judgement seraph_decree shadow_needle venom_explosion abyss_shackle nightmare_scythe void_annihilation quick_knuckle coin_toss_strike gambler_combo chromatic_flare infinity_crown ';
 var grantsEchoIds=' arcane_echo astral_zephyr sanctuary_hymn infinity_crown ';
 var curseIds=' void_shackles corrosive_whispers ';
 /* card theme by id (checked against data.js); neutral cards
    track attackElements[0] instead, null when they have none */
 var themeIds={
  fire:' fire_strike fire_spark blaze_pair two_pair_barrage flame_detonate blood_ritual thunder_cataclysm arcane_forge berserker_rage inferno_domain frostfire_twins ember_bolt cinder_guard flame_barrage pyro_overdrive phoenix_flare solar_supernova ',
  earth:' earth_wall thorn_shield shield_slam armor_breaker triple_crush armor_to_gold stone_toss iron_bastion quake_stomp magma_carapace titan_aegis cataclysm_quake ',
  wind:' wind_jab fortune_wheel gale_combo gale_storm elemental_resonance thunder_pulse overload_resonance tempest_quake element_reversal breeze_step zephyr_twin cyclone_shift tempest_slash sky_typhoon astral_zephyr ',
  ice:' ice_chip glacier_wall full_house_nova time_stop glacial_sanctuary frost_shield icicle_lance permafrost_spikes hail_tempest cryo_shatter aurora_zero ',
  light:' light_grace divine_purify dice_shift element_transmute overload_thunder four_diff_harmony arcane_echo mirror_barrier adversity_purify all_as_one prism_prayer astral_domain eclipse_cycle dawn_spark holy_barrier radiant_judgement luminous_prism sanctuary_hymn seraph_decree ',
  dark:' dark_curse poison_dart vampire_fang_card vampire_claw venom_sting venom_catalyst shadow_execute blood_feast void_time_bomb soul_harvest forced_seal void_shackles corrosive_whispers shadow_needle blight_sip venom_explosion abyss_shackle nightmare_scythe void_annihilation '};
 var neutralTrack={pair_hit:'earth',greed_hand:'dark',
  five_same_cataclysm:'fire',elemental_convergence:'fire',
  quick_knuckle:'earth',coin_toss_strike:'earth',
  gambler_combo:'earth',chromatic_flare:'fire',
  infinity_crown:'fire'};
 function trackElement(slot){
  if(slot.id==='frostfire_twins')return slot.transformed?'ice':'fire';
  if(slot.id==='eclipse_cycle')return slot.transformed?'dark':'light';
  if(slot.id==='tempest_quake')return slot.transformed?'earth':'wind';
  for(var el in themeIds)
   if(themeIds[el].indexOf(' '+slot.id+' ')>=0)return el;
  return neutralTrack[slot.id]||null;
 }
 function safeFace(slot){
  return slot.id==='inferno_domain'||slot.id==='glacial_sanctuary'
   ||slot.id==='astral_domain'
   ||(slot.id==='frostfire_twins'&&slot.transformed)
   ||(slot.id==='eclipse_cycle'&&!slot.transformed)
   ||(slot.id==='tempest_quake'&&slot.transformed);
 }
 /* printed block + heal gain (heal capped at missing hp) */
 function gainFromText(txt,s,hpNow){
  var bm=txt.match(/(\d+)\s*(?:點)?(?:能量)?(?:護盾|護甲)/)
   ||txt.match(/獲(?:得)?\s*(\d+)\s*(?:點)?(?:能量)?甲/);
  var hm=txt.match(/回(?:復)?\s*(\d+)\s*血/);
  var gain=bm?+bm[1]:0;
  if(hm)gain+=Math.min(+hm[1],
   Math.max(0,(s.player.maxHp||s.player.hp)-(hpNow==null?s.player.hp:hpNow)));
  return gain;
 }
 function enemyDebuffed(s){
  var e=s.enemy;
  return (e.poison>0)||(e.weak>0)||(e.vulnerable>0)
   ||(Array.isArray(e.timeBombs)&&e.timeBombs.length>0)
   ||(e.dice||[]).some(function(d){return d.frozen||d.frozenNext;})
   ||(e.hand||[]).some(function(c){return c&&(c.burning||c.silenced);});
 }
 /* one execute() of a card as a hit sequence; null if it cannot
    deal repeated damage (single hit handled by caller if needed) */
 function cardSequence(id,upgraded,s){
  if(SEG[id]){
   var seg=SEG[id],hits=[];
   for(var i=0;i<seg[0];i++)
    hits.push({dmg:upgraded?seg[2]:seg[1],els:seg[3],pierce:false,stop:true});
   return {hits:hits,gainAfter:id==='zephyr_twin'?(upgraded?8:4):0,
    label:seg[0]+' 段傷害'};
  }
  if(id==='thunder_pulse'&&enemyDebuffed(s)){
   return {hits:[
     {dmg:upgraded?17:12,els:'wind,light',pierce:false,stop:false},
     {dmg:upgraded?10:6,els:'light',pierce:true,stop:false}],
    gainAfter:0,label:'兩段傷害（第二段貫穿）'};
  }
  return null;
 }
 function estDmg(base,els,s,first){
  var dmg=base;
  if(first&&s.player.doubleNextAtk)dmg*=2;
  if((s.relics||[]).indexOf('shadow_pendant')>=0
     &&(s.enemy.vulnerable>0||s.enemy.weak>0))dmg=Math.round(dmg*1.25);
  if(s.enemy.vulnerable>0)dmg=Math.round(dmg*1.4);
  if(s.player.weak>0)dmg=Math.round(dmg*0.75);
  if(els&&(','+els+',').indexOf(','+s.enemy.weakness+',')>=0)
   dmg=Math.round(dmg*1.5);
  return Math.max(0,dmg);
 }
 /* simulate sequences; returns {lethal,totalReflect,segments} */
 function simulate(s,sequences,poolOverride,hpOverride,blockOverride){
  var eHp=s.enemy.hp,eBlock=s.enemy.block||0;
  var immune=s.enemy.immuneFirstHitLeft||0;
  var thorns=s.enemy.thorns||0;
  var obsidianPassive=s.enemy.passiveId==='obsidian_spikes';
  var pool=poolOverride==null?s.player.hp+(s.player.block||0):poolOverride;
  var pHp=hpOverride==null?s.player.hp:hpOverride;
  var pBlock=blockOverride==null?(s.player.block||0):blockOverride;
  var total=0,segments=0,first=true,selfLost=0;
  for(var q=0;q<sequences.length;q++){
   var seq=sequences[q];
   if(q>0&&seq.onlyIfEnemyAlive&&eHp<=0)break;
   if(seq.gainBefore){pool+=seq.gainBefore;pBlock+=seq.gainBefore;}
   /* round125: blood_ritual selfDamage before its hit --
      block cannot absorb it, hp floors at 1 */
   if(seq.selfBefore&&pool>0){
    var lost=Math.min(Math.max(0,pHp-1),seq.selfBefore);
    pHp-=lost;pool-=lost;selfLost+=lost;
   }
   for(var i=0;i<seq.hits.length;i++){
    var hit=seq.hits[i];
    if(hit.stop&&eHp<=0)break;
    if(pool<=0)break;
    if(immune>0){immune--;first=false;continue;}
    var hadBlock=eBlock>0;
    var dmg=estDmg(hit.dmg,hit.els,s,first);first=false;
    if(!hit.pierce&&eBlock>0){
     var blocked=Math.min(eBlock,dmg);eBlock-=blocked;dmg-=blocked;
    }
    if(dmg>0)eHp=Math.max(0,eHp-dmg);
    var reflect=thorns+((obsidianPassive&&hadBlock&&eHp>0)?3:0);
    if(reflect>0){total+=reflect;segments++;pool-=reflect;
     var absorbed=Math.min(pBlock,reflect);
     pBlock-=absorbed;pHp-=(reflect-absorbed);}
   }
   if(seq.gainAfter&&pool>0){pool+=seq.gainAfter;pBlock+=seq.gainAfter;}
  }
  return {lethal:pool<=0,totalReflect:total,segments:segments,
   selfLost:selfLost};
 }
 document.addEventListener('click',function(ev){
  if(bypass)return;
  if(ev.target.closest&&ev.target.closest('[data-inspect-card]'))return;
  var cardBtn=ev.target.closest&&ev.target.closest('#handGrid .skill-card.playable');
  var stealBtn=ev.target.closest&&ev.target.closest('#playerSkillsRow .skill-btn[data-skill-id="sleight_steal"]');
  var coreBtn=ev.target.closest&&ev.target.closest('#playerSkillsRow .skill-btn[data-skill-id="core_overload"]');
  var endBtn=ev.target.closest&&ev.target.closest('#btnEndTurn');
  var btn=cardBtn||stealBtn||coreBtn||endBtn;
  if(!btn||btn.disabled)return;
  var s;
  try{s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');}
  catch(e){return;}
  if(!s||s.phase!=='player'||!s.enemy||!s.player)return;
  var thorns=s.enemy.thorns||0;
  var obsidian=(s.enemy.passiveId==='obsidian_spikes'&&(s.enemy.block||0)>0)?3:0;
  var sequences=[],label='',name='',kind='';
  var burnDmg=0,burnDeath=false,burnPhoenix=false,hpAfterBurn=s.player.hp,detonate=false;
  var selfAmt=0;
  if(cardBtn){
   var slot=(s.playerHand||[]).filter(function(c){
    return c&&String(c.uid)===String(cardBtn.dataset.handUid);})[0];
   if(!slot||curseIds.indexOf(' '+slot.id+' ')>=0||slot.domainActive)return;
   var nameEl=cardBtn.querySelector('.card-name');
   name=nameEl?nameEl.textContent.trim():'呢張牌';kind='card';
      if(slot.burning){
    burnDmg=3;detonate=s.enemy.passiveId==='detonate_burn';
    var phoenixAvail=(s.relics||[]).indexOf('phoenix_feather')>=0&&!s.phoenixUsed;
    hpAfterBurn=s.player.hp-3;
    if(hpAfterBurn<=0){
     if(phoenixAvail){burnPhoenix=true;
      hpAfterBurn=Math.max(1,Math.round((s.player.maxHp||s.player.hp)*0.35));}
     else burnDeath=true;
    }
    if(!burnDeath&&detonate){
     hpAfterBurn-=3;
     if(hpAfterBurn<=0){
      if(phoenixAvail&&!burnPhoenix){burnPhoenix=true;
       hpAfterBurn=Math.max(1,Math.round((s.player.maxHp||s.player.hp)*0.35));}
      else if(!burnPhoenix)burnDeath=true;
     }
    }
   }
   if(slot.id==='blood_ritual')selfAmt=slot.upgraded?3:4;
   var seq=cardSequence(slot.id,slot.upgraded,s);
   var echo=!!s.player.echoNextCard
     &&grantsEchoIds.indexOf(' '+slot.id+' ')<0;
   if(seq){
    sequences.push(seq);label=seq.label;
    if(echo){
     var seq2=cardSequence(slot.id,slot.upgraded,s);
     seq2.onlyIfEnemyAlive=true;sequences.push(seq2);
     label+='，回響再發動一次';
    }
   }else if(echo&&!safeFace(slot)&&dmgIds.indexOf(' '+slot.id+' ')>=0){
    /* single-hit card repeated by echo: estimate damage and
       block/heal gain from the printed card text */
    var txt=cardBtn.textContent||'';
    var dm=txt.match(/(\d+)\s*(?:點)?(?:\S{0,4})?傷/);
    var one={hits:[{dmg:dm?+dm[1]:10,els:'',pierce:false,stop:false}],
     gainAfter:gainFromText(txt,s,hpAfterBurn),selfBefore:selfAmt};
    var two={hits:[{dmg:dm?+dm[1]:10,els:'',pierce:false,stop:true}],
     gainAfter:0,onlyIfEnemyAlive:true,selfBefore:selfAmt};
    sequences.push(one,two);label='回響發動兩次傷害';
   }else if(!safeFace(slot)&&dmgIds.indexOf(' '+slot.id+' ')>=0){
    var txt2=cardBtn.textContent||'';
    var dm2=txt2.match(/(\d+)\s*(?:點)?(?:\S{0,4})?傷/);
    sequences.push({hits:[{dmg:dm2?+dm2[1]:10,els:'',pierce:false,stop:false}],
     gainAfter:gainFromText(txt2,s,hpAfterBurn),selfBefore:selfAmt});
    label=selfAmt?'血祭自損加傷害':'傷害';
   }else{
    var txt3=cardBtn.textContent||'';
    sequences.push({hits:[],gainAfter:gainFromText(txt3,s,hpAfterBurn)});
    if(echo)sequences.push({hits:[],gainAfter:gainFromText(txt3,s,hpAfterBurn),
     onlyIfEnemyAlive:true});
    label='出牌';
   }
   /* rogue combo bonus pierce hit after the card */
   if(s.classId==='rogue'&&((s.player.rogueCombo||0)+1>=3)){
    sequences.push({hits:[{dmg:5,els:'',pierce:true,stop:true}],
     gainAfter:0,onlyIfEnemyAlive:true});
    label+=(label==='出牌'?'':'，加埋')+'連擊滿層嘅額外一擊';
   }
   /* gale boots extra hit on the 4th card of the turn */
   if((s.relics||[]).indexOf('gale_boots')>=0
      &&(s.cardsPlayedThisTurn||0)+1>=4&&!s.galeBootsTriggeredThisTurn){
    sequences.push({hits:[{dmg:6,els:'wind',pierce:false,stop:true}],
     gainBefore:6,gainAfter:0,onlyIfEnemyAlive:true});
    label+='，加埋疾風之靴嘅額外一擊';
   }
   /* prismatic prism extra hit when this card is the 3rd
      distinct element played this turn (once per turn) */
   if((s.relics||[]).indexOf('prismatic_prism')>=0
      &&!s.prismaticUsedThisTurn){
    var trackEl=trackElement(slot);
    var themes=(s.themesPlayedThisTurn||[]).slice();
    if(trackEl&&themes.indexOf(trackEl)<0)themes.push(trackEl);
    if(themes.length>=3){
     sequences.push({hits:[{dmg:8,
       els:'fire,ice,wind,earth,light,dark',pierce:false,stop:true}],
      gainAfter:0,onlyIfEnemyAlive:true});
     label+=(label==='出牌'?'觸發':'，加埋')+'五彩稜鏡嘅額外一擊';
    }
   }
   if(!burnDmg&&!selfAmt&&sequences.length===1&&sequences[0].hits.length<=1)return;
  }else if(stealBtn){
   kind='steal';name='巧手竊取';
   var pool=(s.enemy.hand||[]).filter(function(c){
    return c&&c.id&&curseIds.indexOf(' '+c.id+' ')<0;});
   var candidates=[];
   for(var i=0;i<pool.length;i++){
    var ps=cardSequence(pool[i].id,false,s);
    if(ps)candidates.push(ps);
    else if(pool[i].id==='blood_ritual')candidates.push({
     hits:[{dmg:24,els:'fire,dark',pierce:false,stop:false}],
     gainAfter:0,selfBefore:4,label:'血祭自損加傷害'});
   }
   if(!candidates.length)return;
   var risky=candidates[0],riskySim=null;
   for(var ci=0;ci<candidates.length;ci++){
    var cs=simulate(s,[candidates[ci]],
     s.player.hp+(s.player.block||0),s.player.hp,s.player.block||0);
    if(cs.lethal&&cs.segments>0){risky=candidates[ci];riskySim=cs;break;}
    if(!riskySim||cs.totalReflect+cs.selfLost
       >riskySim.totalReflect+riskySim.selfLost){
     risky=candidates[ci];riskySim=cs;}
   }
   sequences.push(risky);
   label='隨機複製敵牌，有機會抽中'+risky.label+'嘅牌';
  }else{
   var slot1=(s.playerHand||[])[0];
   if(!slot1||curseIds.indexOf(' '+slot1.id+' ')>=0)return;
   var seq1=cardSequence(slot1.id,slot1.upgraded,s);
   if(!seq1&&slot1.id==='blood_ritual')seq1={
    hits:[{dmg:slot1.upgraded?32:24,els:'fire,dark',
     pierce:false,stop:false}],gainAfter:0,
    selfBefore:slot1.upgraded?3:4,label:'血祭自損加傷害'};
   if(coreBtn){
    if(!seq1)return;
    kind='core';name='核心過載';
    sequences.push(seq1);
    label='核心過載觸發 1 號魔導槽嘅'+seq1.label;
   }else{
    kind='end';name='結束回合';
    if(s.classId==='forgemaster'&&seq1){
     sequences.push(seq1);
     label='自動魔導槽觸發'+seq1.label;
    }
    var inferno=(s.playerHand||[]).filter(function(c){
     return c&&c.id==='inferno_domain'&&c.domainActive;})[0];
    var burns=(s.enemy.hand||[]).filter(function(c){return c&&c.burning;}).length;
    if(inferno&&burns>0){
     sequences.push({hits:[{dmg:burns*(inferno.upgraded?8:5),els:'fire',
       pierce:true,stop:true}],gainAfter:0,onlyIfEnemyAlive:true});
     label+=(label?'，加埋':'')+'烈焰領域回合末燒傷';
    }
    if(!sequences.length)return;
    if(sequences.length===1&&sequences[0].hits.length<=1
       &&!sequences[0].selfBefore)return;
   }
  }
  var sim=burnDeath?{lethal:true,totalReflect:0,segments:0,selfLost:0}
   :simulate(s,sequences,hpAfterBurn+(s.player.block||0),
     hpAfterBurn,s.player.block||0);
  if(!burnDeath&&!burnPhoenix&&(!sim.lethal||sim.segments<1))return;
  var phoenix=(s.relics||[]).indexOf('phoenix_feather')>=0&&!s.phoenixUsed&&!burnPhoenix;
  var parts=[];
  if(thorns>0)parts.push('每段 '+thorns+' 點荊棘反傷（打死敵人都照反彈）');
  if(obsidian>0)parts.push('每段黑曜尖刺 3 點反傷（敵人有護甲而且未死先計）');
  ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
  var title,desc;
  if(burnDmg){
   title=burnDeath?'著火牌自傷足以打死你，照出「'+name+'」？'
    :burnPhoenix&&sim.lethal?'著火牌會消耗不死鳥，反傷仲足以打死你，照出「'+name+'」？'
    :burnPhoenix?'著火牌自傷會觸發不死鳥重生，照出「'+name+'」？'
    :phoenix?'自傷加反傷會觸發不死鳥重生，照出「'+name+'」？'
    :'自傷加反傷合共足以打死你，照出「'+name+'」？';
   desc='呢張牌著緊火，出牌前會先自傷 3 HP（護甲擋唔到）'
    +(detonate?'，敵人「引爆」被動再扣 3 HP':'')
    +'。你而家得 '+s.player.hp+' HP'
    +((s.player.block||0)>0?'＋'+s.player.block+' 護甲':'')
    +(burnDeath?'，自傷足以打死你，張牌效果都未發動，今局會即刻結束。'
      :burnPhoenix?'，自傷會打死你並消耗「不死鳥之羽」重生（每場冒險限 1 次），之後先發動張牌。'
      :'，自傷後剩 '+hpAfterBurn+' HP。')
    +(sim.selfLost>0?'之後張牌本身仲會血祭自損 '+sim.selfLost
      +' HP（護甲擋唔到，最低剩 1 HP）。':'')
    +(sim.segments>0?'之後'+label+'會觸發反傷：'+parts.join('加埋')
      +'，合共最多 '+sim.totalReflect+' 點反傷'
      +(burnPhoenix&&sim.lethal?'，不死鳥用晒之後反傷足以再打死你，今局會即刻結束。'
        :phoenix?'，會打死你並消耗「不死鳥之羽」重生（每場冒險限 1 次）。'
        :sim.lethal?'，足以打死你，今局會即刻結束。':'。'):'')
    +'先回血，或者出唔著火嘅牌通常更著數。';
  }else{
   title=phoenix?(sim.selfLost>0?'血祭自損加反傷會觸發不死鳥重生，照':'反傷合共會觸發不死鳥重生，照')+(kind==='card'?'出「'+name+'」':kind==='end'?'結束回合':'發動「'+name+'」')+'？'
          :(sim.selfLost>0?'血祭自損加反傷合共足以打死你，照':'反傷合共足以打死你，照')+(kind==='card'?'出「'+name+'」':kind==='end'?'結束回合':'發動「'+name+'」')+'？';
   desc=label+'，傷害會觸發反傷。'
   +(sim.selfLost>0?'血祭會先自損 '+sim.selfLost
     +' HP（護甲擋唔到，最低剩 1 HP），先至計反傷。':'')
   +'你而家得 '+s.player.hp+' HP'
   +((s.player.block||0)>0?'＋'+s.player.block+' 護甲':'')
   +'，'+parts.join('加埋')+'，合共最多 '+sim.totalReflect+' 點反傷'
   +(phoenix?'，會打死你並消耗「不死鳥之羽」重生（每場冒險限 1 次）。'
            :'，足以打死你，今局會即刻結束。')
   +'先加護甲／回血，或者用單段／唔打傷敵人嘅牌通常更著數。';
  }
  showConfirm(btn,title,desc,
   kind==='card'?'留返張牌':kind==='end'?'唔結束住':'留返技能',
   kind==='card'?'照出牌':kind==='end'?'照結束回合':'照發動',!!endBtn);
 },true);
})();

/* round121: ending the turn ticks direct HP loss that block
   cannot absorb -- each corrosive_whispers curse in hand -2,
   then poison, then expiring time bombs (game.js order). Any
   one, or all together, could kill the player (or silently
   consume phoenix) the moment End Turn was tapped, with no
   warning, even though healing / a potion first could save
   the run. Simulate the tick sequence (phoenix revives once
   mid-sequence, remaining ticks still apply) and confirm
   first when it is lethal or consumes phoenix. No guard when
   the ticks are survivable, a bomb has not expired yet, or
   the forgemaster automagi / inferno domain tick certainly
   kills the enemy first (victory happens before the ticks).
   Round122: berserk_hourglass -2 HP at next player turn
   start (after the enemy turn) is likewise deterministic --
   if HP after the ticks is <=2, the hourglass kills (or
   consumes phoenix) even if the enemy deals no damage,
   unless the enemy certainly dies first to its own poison /
   expiring bombs at the start of its turn.
   Round124: guaranteed enemy passive damage in between --
   storm_surge deals 3 lightning at enemy turn start (block,
   enemy weak / double, player vulnerable after its end-turn
   tick all apply), withering_drain drains 4 HP directly at
   enemy turn end (block cannot absorb it). Either can kill
   or consume phoenix on End Turn, or leave HP <=2 for the
   hourglass. Same simulation, display only. */
(function(){
 var bypass=false;
 function showConfirm(btn,title,desc,cancelText,okText){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass=true;
   window.__nineEndBypassUntil=Date.now()+1500;
   btn.click();bypass=false;
  });
 }
 document.addEventListener('click',function(ev){
  if(bypass||(window.__nineEndBypassUntil>Date.now()))return;
  var endBtn=ev.target.closest&&ev.target.closest('#btnEndTurn');
  if(!endBtn||endBtn.disabled)return;
  var s;
  try{s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');}
  catch(e){return;}
  if(!s||s.phase!=='player'||!s.enemy||!s.player)return;
  var whispers=(s.playerHand||[]).filter(function(c){
   return c&&c.id==='corrosive_whispers';}).length;
  var poison=s.player.poison||0;
  var bombDmg=(Array.isArray(s.player.timeBombs)?s.player.timeBombs:[])
   .filter(function(b){return b&&(b.turns-1)<=0;})
   .reduce(function(sum,b){return sum+(b.dmg||0);},0);
  var ticks=[];
  for(var i=0;i<whispers;i++)ticks.push(2);
  if(poison>0)ticks.push(poison);
  if(bombDmg>0)ticks.push(bombDmg);
  var hourglass=(s.relics||[]).indexOf('berserk_hourglass')>=0;
  var storm=s.enemy.passiveId==='storm_surge';
  var withering=s.enemy.passiveId==='withering_drain';
  if(!ticks.length&&!hourglass&&!storm&&!withering)return;
  /* automagi / inferno domain resolve before the ticks; if
     they certainly kill the enemy, victory skips the ticks.
     Estimate printed damage from the slot-1 card text. */
  var slot1=(s.playerHand||[])[0];
  var preDmg=0,prePierce=0;
  if(s.classId==='forgemaster'&&slot1
     &&slot1.id!=='corrosive_whispers'&&slot1.id!=='void_shackles'){
   var cardEl=document.querySelector('[data-hand-uid="'+slot1.uid+'"]');
   var dm=cardEl&&(cardEl.textContent||'').match(/(\d+)\s*(?:點)?(?:\S{0,4})?傷/);
   if(dm)preDmg+=+dm[1];
  }
  var inferno=(s.playerHand||[]).filter(function(c){
   return c&&c.id==='inferno_domain'&&c.domainActive;})[0];
  var burns=(s.enemy.hand||[]).filter(function(c){return c&&c.burning;}).length;
  if(inferno&&burns>0)prePierce+=burns*(inferno.upgraded?8:5);
  var ePool=s.enemy.hp+(s.enemy.block||0);
  if(prePierce>=s.enemy.hp||preDmg+prePierce>=ePool)return;
  var phoenixAvail=(s.relics||[]).indexOf('phoenix_feather')>=0&&!s.phoenixUsed;
  var hp=s.player.hp,phoenixUsed=false,death=false;
  for(var t=0;t<ticks.length;t++){
   hp-=ticks[t];
   if(hp<=0){
    if(phoenixAvail&&!phoenixUsed){
     phoenixUsed=true;
     hp=Math.max(1,Math.round((s.player.maxHp||s.player.hp)*0.35));
    }else{death=true;break;}
   }
  }
  /* enemy poison / expiring bombs resolve at enemy turn
     start, before its passive and before the hourglass */
  var ePoisonDmg=(s.enemy.poison||0)>0
   ?s.enemy.poison+((s.relics||[]).indexOf('alchemist_bag')>=0?2:0):0;
  var eBombDmg=(Array.isArray(s.enemy.timeBombs)?s.enemy.timeBombs:[])
   .filter(function(b){return b&&(b.turns-1)<=0;})
   .reduce(function(sum,b){return sum+(b.dmg||0);},0);
  var eHpAfterPre=s.enemy.hp
   -Math.max(0,preDmg-(s.enemy.block||0))-prePierce;
  var enemyDiesAtStart=ePoisonDmg+eBombDmg>=eHpAfterPre;
  var passiveDeath=false,passivePhoenix=false,passiveHpDmg=0;
  var hpBeforePassive=hp,stormDmg=0,stormBlocked=0;
  if(!death&&!enemyDiesAtStart&&(storm||withering)){
   if(storm){
    stormDmg=3+(s.enemy.dragonBonus||0)+(s.enemy.seraphBonus||0);
    if((s.enemy.weak||0)>0)stormDmg=Math.round(stormDmg*0.75);
    if(s.enemy.doubleNextAtk)stormDmg*=2;
    if((s.player.vulnerable||0)>1)stormDmg=Math.round(stormDmg*1.4);
    var blockPool=(s.player.block||0)
     +(s.classId==='bard'?(s.rerollsLeft||0)*4:0);
    stormBlocked=Math.min(blockPool,stormDmg);
    passiveHpDmg=stormDmg-stormBlocked;
   }else{
    passiveHpDmg=4;
   }
   hp-=passiveHpDmg;
   if(hp<=0){
    if(phoenixAvail&&!phoenixUsed){
     phoenixUsed=true;passivePhoenix=true;
     hp=Math.max(1,Math.round((s.player.maxHp||s.player.hp)*0.35));
    }else{death=true;passiveDeath=true;}
   }
  }
  var hgLethal=false,hgPhoenix=false;
  if(!death&&hourglass&&hp<=2&&!enemyDiesAtStart){
   hgLethal=true;
   if(phoenixAvail&&!phoenixUsed)hgPhoenix=true;
  }
  if(!death&&!phoenixUsed&&!hgLethal)return;
  var parts=[];
  if(whispers>0)parts.push('手牌 '+whispers+' 張「腐蝕低語」詛咒每張扣 2 HP'
   +(whispers>1?'（合共 '+(whispers*2)+' 點）':''));
  if(poison>0)parts.push('中毒扣 '+poison+' HP');
  if(bombDmg>0)parts.push('到期定時炸彈扣 '+bombDmg+' HP');
  var total=ticks.reduce(function(a,b){return a+b;},0);
  var desc='';
  if(parts.length)desc+='結束回合即刻結算：'+parts.join('，')
   +'，合共 '+total+' 點直接扣 HP（護甲擋唔到）。';
  desc+='你而家得 '+s.player.hp+' HP'
   +((s.player.block||0)>0?'＋'+s.player.block+' 護甲':'');
  var passiveDesc=storm
   ?'敵人「高壓電場」被動喺敵人回合開始固定電擊 '+stormDmg+' 點'
    +(stormBlocked>0?'（護甲擋 '+stormBlocked+' 點，實際扣 '+passiveHpDmg+' HP）'
      :'（實際扣 '+passiveHpDmg+' HP）')
   :withering
   ?'敵人「凋零」被動喺敵人回合結束固定吸取 4 HP（護甲擋唔到，就算敵人出唔到牌都會吸）'
   :'';
  if(passiveDeath){
   if(parts.length)desc+='，回合末結算後剩 '+hpBeforePassive+' HP。';
   else desc+='。';
   desc+=passiveDesc+'，足以打死你，今局會結束。'
    +(phoenixUsed?'（回合末傷害已經會消耗不死鳥重生，呢下冇得再重生。）':'');
  }
  else if(passivePhoenix){
   if(parts.length)desc+='，回合末結算後剩 '+hpBeforePassive+' HP。';
   else desc+='。';
   desc+=passiveDesc+'，會打死你並消耗「不死鳥之羽」重生（每場冒險限 1 次）。';
  }
  else if(death&&phoenixUsed)desc+='，會先打死你消耗「不死鳥之羽」重生，餘下傷害再打死你，今局會即刻結束。';
  else if(death)desc+='，足以打死你，敵人都未行動今局就會即刻結束。';
  else if(hgLethal){
   if(passiveDesc){
    if(parts.length)desc+='，回合末結算後剩 '+hpBeforePassive+' HP。';
    else desc+='。';
    desc+=passiveDesc+'，之後剩 '+hp+' HP。就算敵人今回合其他攻擊打你唔死，';
   }else{
    if(parts.length)desc+='，回合末結算後剩 '+hp+' HP';
    desc+='。就算敵人今回合打你唔死，';
   }
   desc+='下回合開始「狂暴沙漏」固定扣 2 HP（護甲擋唔到）都足以打死你'
    +(hgPhoenix?'，消耗「不死鳥之羽」重生（每場冒險限 1 次）。'
      :'，今局會結束。'
       +(phoenixUsed?'（之前嘅傷害已經會消耗不死鳥重生，沙漏嗰下冇得再重生。）':''));
  }
  else if(phoenixUsed)desc+='，會打死你並消耗「不死鳥之羽」重生（每場冒險限 1 次），之後敵人先行動。';
  desc+='先回血／用藥水，或者出回血牌通常更著數。';
  ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
  showConfirm(endBtn,
   passiveDeath&&storm?'高壓電場電擊足以打死你，照結束回合？'
    :passiveDeath?'凋零吸取足以打死你，照結束回合？'
    :passivePhoenix&&storm?'高壓電場會觸發不死鳥重生，照結束回合？'
    :passivePhoenix?'凋零會觸發不死鳥重生，照結束回合？'
    :death&&phoenixUsed?'回合末傷害會消耗不死鳥再打死你，照結束回合？'
    :death?'回合末傷害足以打死你，照結束回合？'
    :hgLethal&&hgPhoenix?'狂暴沙漏會觸發不死鳥重生，照結束回合？'
    :hgLethal?'狂暴沙漏下回合開始足以打死你，照結束回合？'
    :'回合末傷害會觸發不死鳥重生，照結束回合？',
   desc,'唔結束住','照結束回合');
 },true);
})();

/* round126: freeze-trigger extra hits into reflect. Freezing
   enemy dice fires absolute_zero_core (gain 4 block, then a
   4-damage ice hit, once per freeze application) and an active
   glacial_sanctuary domain (+5/8 block then a 4/6 ice hit per
   frozen die). Those hits trigger thorns/obsidian reflect, so
   even a no-damage freeze card (time_stop), hex_seal, a stolen
   freeze card, or slot-1 automagi could kill the player (or
   silently consume phoenix) with no warning -- earlier guards
   only counted the card's own damage. Simulate direct hits,
   printed block gains, freeze applications (mirror reflects
   the freeze instead, no trigger; already-frozenNext dice do
   not count; triggers stop when the enemy is dead) and the
   trigger hits in game.js order, confirm first when the
   cumulative reflect is lethal and a trigger hit contributed.
   Frost potion is warned in the round102 confirm text. */
(function(){
 var bypass=false;
 function showConfirm(btn,title,desc,cancelText,okText,isEnd){
  if(document.querySelector('.nine-confirm'))return;
  var shell=document.getElementById('appShell')||document.body;
  var wrap=document.createElement('div');wrap.className='nine-confirm';
  wrap.innerHTML='<div class="nine-confirm-box">'
   +'<div class="nine-confirm-title"></div>'
   +'<div class="nine-confirm-desc"></div>'
   +'<div class="nine-confirm-btns">'
   +'<button type="button" class="nine-confirm-cancel"></button>'
   +'<button type="button" class="nine-confirm-ok"></button>'
   +'</div></div>';
  wrap.querySelector('.nine-confirm-title').textContent=title;
  wrap.querySelector('.nine-confirm-desc').textContent=desc;
  wrap.querySelector('.nine-confirm-cancel').textContent=cancelText;
  wrap.querySelector('.nine-confirm-ok').textContent=okText;
  shell.appendChild(wrap);
  wrap.querySelector('.nine-confirm-cancel').addEventListener('click',function(){wrap.remove();});
  wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove();});
  wrap.querySelector('.nine-confirm-ok').addEventListener('click',function(){
   wrap.remove();bypass=true;
   if(isEnd)window.__nineEndBypassUntil=Date.now()+1500;
   btn.click();bypass=false;
  });
 }
 var curseIds=' void_shackles corrosive_whispers ';
 /* freeze count per execute, by card id / upgraded / face */
 function freezeCount(id,up,transformed){
  switch(id){
   case 'ice_chip':return 1;
   case 'glacier_wall':return up?2:1;
   case 'full_house_nova':return up?3:2;
   case 'time_stop':return up?4:3;
   case 'frost_shield':return 1;
   case 'permafrost_spikes':return 1;
   case 'hail_tempest':return up?2:1;
   case 'aurora_zero':return up?4:3;
   case 'luminous_prism':return 1;
   case 'abyss_shackle':return 1;
   case 'frostfire_twins':return transformed?1:0;
   default:return 0;
  }
 }
 function themeOf(id,transformed){
  if(id==='luminous_prism')return 'light';
  if(id==='abyss_shackle')return 'dark';
  return 'ice';
 }
 /* event list for one execute of a freeze card:
    {hit:dmg,els,pierce,stop} {gain:n} {freeze:n} */
 function cardEvents(id,up,transformed){
  var ev=[];
  function hit(dmg,els,stop){ev.push({hit:dmg,els:els||'ice',stop:!!stop});}
  function gain(n){ev.push({gain:n});}
  function frz(){var n=freezeCount(id,up,transformed);if(n>0)ev.push({freeze:n});}
  switch(id){
   case 'ice_chip':hit(up?7:4);frz();break;
   case 'glacier_wall':gain(up?16:12);frz();break;
   case 'full_house_nova':hit(up?42:32);frz();gain(up?25:18);break;
   case 'time_stop':frz();gain(up?18:12);break;
   case 'frost_shield':gain(up?9:6);frz();break;
   case 'permafrost_spikes':gain(up?14:10);frz();break;
   case 'hail_tempest':
    for(var i=0;i<3;i++)hit(up?6:4,'ice,wind',true);
    frz();break;
   case 'aurora_zero':frz();hit(up?36:26);gain(up?32:24);break;
   case 'luminous_prism':gain(up?16:12);frz();break;
   case 'abyss_shackle':hit(up?14:10,'dark,ice');frz();break;
   case 'frostfire_twins':gain(up?10:7);frz();break;
   case 'earth_wall':gain(up?7:4);break;
   default:return null;
  }
  return ev;
 }
 /* round127: fused cards execute both source cards at 85% scale
    (freeze counts unscaled, second source only if enemy alive)
    plus recipe.extraEnchantment -- resolve from save customCards */
 function scaleEvents(evs,scale,onlyAlive){
  return (evs||[]).map(function(e){
   var c={};for(var k in e)c[k]=e[k];
   if(c.hit)c.hit=Math.max(1,Math.round(c.hit*scale));
   if(c.gain)c.gain=Math.max(1,Math.round(c.gain*scale));
   if(onlyAlive)c.onlyIfEnemyAlive=true;
   return c;
  });
 }
 function fusedEvents(s,id,up,depth){
  var rec=depth<4&&s.customCards&&s.customCards[id];
  if(!rec)return null;
  var scale=rec.scaleFactor||0.85,ev=[];
  [rec.sourceIdA,rec.sourceIdB].forEach(function(src,idx){
   if(!src)return;
   var sub=(s.customCards&&s.customCards[src])
    ?fusedEvents(s,src,up,depth+1)
    :cardEvents(src,up,false);
   ev=ev.concat(scaleEvents(sub,scale,idx===1));
  });
  return ev;
 }
 function slotFreezeInfo(s,slot){
  var rec=s.customCards&&s.customCards[slot.id];
  var enchFrost=slot.enchantment==='frost'
   ||!!(rec&&rec.extraEnchantment==='frost'
        &&rec.extraEnchantment!==slot.enchantment);
  var ev=rec?fusedEvents(s,slot.id,slot.upgraded,0)
            :cardEvents(slot.id,slot.upgraded,slot.transformed);
  var hasFreeze=!!(ev&&ev.some(function(e){return e.freeze;}));
  return {events:ev,enchFrost:enchFrost,hasFreeze:hasFreeze,
   theme:rec?(rec.theme||'neutral'):themeOf(slot.id,slot.transformed)};
 }
 function simulate(s,events,pool){
  var eHp=s.enemy.hp,eBlock=s.enemy.block||0;
  var immune=s.enemy.immuneFirstHitLeft||0;
  var thorns=s.enemy.thorns||0;
  var obsidian=s.enemy.passiveId==='obsidian_spikes';
  var abs=(s.relics||[]).indexOf('absolute_zero_core')>=0;
  var glac=(s.playerHand||[]).filter(function(c){
   return c&&c.id==='glacial_sanctuary'&&c.domainActive;})[0];
  var cand=(s.enemy.dice||[]).filter(function(d){
   return d&&!d.frozenNext;}).length;
  var total=0,segments=0,trigSeg=0,first=true;
  function doHit(dmg,els,pierce,isTrig){
   if(pool<=0)return;
   if(immune>0){immune--;first=false;return;}
   var hadBlock=eBlock>0;
   var d=dmg;
   if(first&&s.player.doubleNextAtk)d*=2;
   first=false;
   if((s.relics||[]).indexOf('shadow_pendant')>=0
      &&(s.enemy.vulnerable>0||s.enemy.weak>0))d=Math.round(d*1.25);
   if(s.enemy.vulnerable>0)d=Math.round(d*1.4);
   if(s.player.weak>0)d=Math.round(d*0.75);
   if(els&&(','+els+',').indexOf(','+s.enemy.weakness+',')>=0)
    d=Math.round(d*1.5);
   if(!pierce&&eBlock>0){
    var blocked=Math.min(eBlock,d);eBlock-=blocked;d-=blocked;
   }
   if(d>0)eHp=Math.max(0,eHp-d);
   var reflect=thorns+((obsidian&&hadBlock&&eHp>0)?3:0);
   if(reflect>0){total+=reflect;segments++;if(isTrig)trigSeg++;
    pool-=reflect;}
  }
  for(var i=0;i<events.length;i++){
   var e=events[i];
   if(pool<=0)break;
   if(e.gain){pool+=e.gain;continue;}
   if(e.freeze){
    if(eHp<=0||(s.enemy.mirrorTurns||0)>0)continue;
    var applied=Math.min(e.freeze,cand);cand-=applied;
    if(applied<=0)continue;
    if(abs&&eHp>0){pool+=4;doHit(4,'ice',false,true);}
    if(glac){
     for(var g=0;g<applied;g++){
      if(pool<=0||eHp<=0)break;
      pool+=glac.upgraded?8:5;
      doHit(glac.upgraded?6:4,'ice',false,true);
     }
    }
    continue;
   }
   if(e.hit){
    if(e.stop&&eHp<=0)continue;
    if(e.onlyIfEnemyAlive&&eHp<=0)continue;
    doHit(e.hit,e.els,e.pierce,false);
   }
  }
  return {lethal:pool<=0,totalReflect:total,segments:segments,
   trigSeg:trigSeg};
 }
 document.addEventListener('click',function(ev){
  if(bypass)return;
  if(ev.target.closest&&ev.target.closest('[data-inspect-card]'))return;
  var cardBtn=ev.target.closest&&ev.target.closest('#handGrid .skill-card.playable');
  var hexBtn=ev.target.closest&&ev.target.closest('#playerSkillsRow .skill-btn[data-skill-id="hex_seal"]');
  var stealBtn=ev.target.closest&&ev.target.closest('#playerSkillsRow .skill-btn[data-skill-id="sleight_steal"]');
  var coreBtn=ev.target.closest&&ev.target.closest('#playerSkillsRow .skill-btn[data-skill-id="core_overload"]');
  var endBtn=ev.target.closest&&ev.target.closest('#btnEndTurn');
  var btn=cardBtn||hexBtn||stealBtn||coreBtn||endBtn;
  if(!btn||btn.disabled)return;
  var s;
  try{s=JSON.parse(localStorage.getItem('dicey_elementalist_v2_save')||'null');}
  catch(e){return;}
  if(!s||s.phase!=='player'||!s.enemy||!s.player)return;
  var abs=(s.relics||[]).indexOf('absolute_zero_core')>=0;
  var glac=(s.playerHand||[]).some(function(c){
   return c&&c.id==='glacial_sanctuary'&&c.domainActive;});
  if(!abs&&!glac)return;
  if((s.enemy.mirrorTurns||0)>0)return; /* mirror guard warns */
  var thorns=s.enemy.thorns||0;
  var obsidian=(s.enemy.passiveId==='obsidian_spikes'
   &&(s.enemy.block||0)>0)?3:0;
  if(thorns+obsidian<=0)return;
  var pool=s.player.hp+(s.player.block||0);
  var events=null,label='',name='',kind='';
  if(cardBtn){
   var slot=(s.playerHand||[]).filter(function(c){
    return c&&String(c.uid)===String(cardBtn.dataset.handUid);})[0];
   if(!slot||slot.domainActive)return;
   var finfo=slotFreezeInfo(s,slot);
   var base=finfo.events;
   var enchFrost=finfo.enchFrost;
   if(!finfo.hasFreeze&&!enchFrost)return;
   if(!base)base=[];
   var nameEl=cardBtn.querySelector('.card-name');
   name=nameEl?nameEl.textContent.trim():'呢張牌';kind='card';
   if(slot.burning){
    pool-=3;
    if(pool>0&&s.enemy.passiveId==='detonate_burn')pool-=3;
    if(pool<=0)return; /* round120 guard already warned */
   }
   var echo=!!s.player.echoNextCard;
   events=base.slice();
   if(enchFrost)events.push({freeze:1});
   if(echo){
    var again=base;
    again.forEach(function(e){
     var c={};for(var k in e)c[k]=e[k];c.onlyIfEnemyAlive=true;
     events.push(c);});
    if(enchFrost)events.push({freeze:1,onlyIfEnemyAlive:true});
   }
   /* rogue combo / gale boots / prismatic prism extra hits */
   if(s.classId==='rogue'&&((s.player.rogueCombo||0)+1>=3))
    events.push({hit:5,els:'',pierce:true,onlyIfEnemyAlive:true});
   if((s.relics||[]).indexOf('gale_boots')>=0
      &&(s.cardsPlayedThisTurn||0)+1>=4&&!s.galeBootsTriggeredThisTurn){
    events.push({gain:6});
    events.push({hit:6,els:'wind',onlyIfEnemyAlive:true});
   }
   if((s.relics||[]).indexOf('prismatic_prism')>=0
      &&!s.prismaticUsedThisTurn&&base.length){
    var themes=(s.themesPlayedThisTurn||[]).slice();
    var th=finfo.theme;
    if(themes.indexOf(th)<0)themes.push(th);
    if(themes.length>=3)
     events.push({hit:8,els:'fire,ice,wind,earth,light,dark',
      onlyIfEnemyAlive:true});
   }
   label='呢張牌冰凍敵骰';
  }else if(hexBtn){
   kind='skill';name='煉金封鎖';
   events=[{freeze:1}];
   label='「煉金封鎖」冰凍敵骰';
  }else if(stealBtn){
   kind='steal';name='巧手竊取';
   var poolCards=(s.enemy.hand||[]).filter(function(c){
    return c&&c.id&&curseIds.indexOf(' '+c.id+' ')<0
     &&slotFreezeInfo(s,c).hasFreeze;});
   if(!poolCards.length)return;
   var best=null,bestSim=null;
   poolCards.forEach(function(c){
    var evs=slotFreezeInfo(s,c).events;
    var sim=simulate(s,evs,pool);
    if(sim.lethal&&sim.trigSeg>0&&!best){best=evs;bestSim=sim;}
   });
   if(!best)return;
   events=best;
   label='巧手竊取隨機複製敵牌，有機會抽中冰凍牌';
  }else{
   var slot1=(s.playerHand||[])[0];
   if(!slot1||curseIds.indexOf(' '+slot1.id+' ')>=0)return;
   var finfo1=slotFreezeInfo(s,slot1);
   var seq1=(finfo1.hasFreeze||finfo1.enchFrost)?(finfo1.events||[]):null;
   if(coreBtn){
    if(!seq1)return;
    kind='core';name='核心過載';events=seq1;
    label='核心過載觸發 1 號魔導槽嘅冰凍牌';
   }else{
    kind='end';name='結束回合';events=[];
    if(s.classId==='forgemaster'&&seq1){
     events=seq1.slice();
     label='自動魔導槽觸發冰凍牌';
    }
    var inferno=(s.playerHand||[]).filter(function(c){
     return c&&c.id==='inferno_domain'&&c.domainActive;})[0];
    var burns=(s.enemy.hand||[]).filter(function(c){
     return c&&c.burning;}).length;
    if(inferno&&burns>0&&events.length){
     events.push({hit:burns*(inferno.upgraded?8:5),els:'fire',
      pierce:true,onlyIfEnemyAlive:true});
     label+='，加埋烈焰領域回合末燒傷';
    }
    if(!events.length)return;
   }
   if(finfo1.enchFrost)events.push({freeze:1});
  }
  var sim=simulate(s,events,pool);
  if(!sim.lethal||sim.trigSeg<1)return;
  var phoenix=(s.relics||[]).indexOf('phoenix_feather')>=0
   &&!s.phoenixUsed;
  var parts=[];
  if(thorns>0)parts.push('每段 '+thorns+' 點荊棘反傷（打死敵人都照反彈）');
  if(obsidian>0)parts.push('每段黑曜尖刺 3 點反傷（敵人有護甲而且未死先計）');
  ev.preventDefault();ev.stopImmediatePropagation();ev.stopPropagation();
  showConfirm(btn,
   phoenix?'冰凍觸發反傷會消耗不死鳥重生，照'
     +(kind==='card'?'出「'+name+'」':kind==='end'?'結束回合':'發動「'+name+'」')+'？'
    :'冰凍觸發反傷足以打死你，照'
     +(kind==='card'?'出「'+name+'」':kind==='end'?'結束回合':'發動「'+name+'」')+'？',
   label+'，會觸發'+(abs?'「極寒核心」':'')+(abs&&glac?'加埋':'')
   +(glac?'「極寒結界」':'')+'嘅額外傷害打中敵人，連同張牌本身嘅傷害'
   +'合共 '+sim.segments+' 段觸發反傷。你而家得 '+s.player.hp+' HP'
   +((s.player.block||0)>0?'＋'+s.player.block+' 護甲':'')
   +'（牌面同觸發俾嘅護甲已經計埋），'+parts.join('加埋')
   +'，合共最多 '+sim.totalReflect+' 點反傷'
   +(phoenix?'，會打死你並消耗「不死鳥之羽」重生（每場冒險限 1 次）。'
            :'，足以打死你，今局會即刻結束。')
   +'先加護甲／回血，或者用唔冰凍敵骰嘅牌通常更著數。',
   kind==='card'?'留返張牌':kind==='end'?'唔結束住':'留返技能',
   kind==='card'?'照出牌':kind==='end'?'照結束回合':'照發動',!!endBtn);
 },true);
})();
