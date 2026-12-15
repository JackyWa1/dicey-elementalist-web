/* Visual layer only: moves existing nodes (listeners preserved), adds VFX. */
(function () {
  var NAME2ID = { '鐵壁貓騎士':'dauntless','星象貓占卜師':'oracle','貓草煉金喵':'alchemist','影爪潛行喵':'rogue','呼嚕歌頌喵':'bard','貓薄荷藥師':'potion_alchemist','抓板鍛造喵':'forgemaster' };
  function el(id){return document.getElementById(id);}
  function div(cls,html){var d=document.createElement('div');d.className=cls;if(html)d.innerHTML=html;return d;}

  function build() {
    var view = el('viewBattle');
    if (!view || view.dataset.visualBuilt) return;
    view.dataset.visualBuilt = '1';

    var top = div('battle-top');
    var gear = document.createElement('button');
    gear.type='button'; gear.className='battle-gear'; gear.title='設定';
    gear.innerHTML='<img src="assets/cut/icon-5.png" alt="設定">';
    gear.addEventListener('click',function(){ var b=el('btnSettings'); if(b)b.click(); });
    top.appendChild(el('enemyPassiveBadge'));
    top.appendChild(el('enemyTurnMark'));
    top.appendChild(gear);

    var stage = div('battle-stage act-1'); stage.id='battleStage';
    var enemyCard = el('enemyCard');
    stage.appendChild(enemyCard);
    // enemy hand/dice overlay stays inside stage
    var hero = div('hero-back','<img id="heroBackImg" src="assets/cut/hero-back-dauntless.png" alt=""><div class="hero-ring"></div><span class="hero-shield" id="heroShield">護盾 0</span>');
    stage.appendChild(hero);
    var vfx = div('vfx-layer'); vfx.id='vfxLayer'; stage.appendChild(vfx);
    stage.appendChild(el('battleBanner'));
    stage.appendChild(el('playerFloat'));

    var mid = div('battle-mid');
    mid.appendChild(el('hudPotions'));
    var deckBtn=document.createElement('button');
    deckBtn.type='button'; deckBtn.className='deck-btn'; deckBtn.title='牌組';
    deckBtn.innerHTML='<img src="assets/cut/book-green.png" alt="">DECK';
    deckBtn.addEventListener('click',function(){ var b=el('btnReserve'); if(b && !b.disabled)b.click(); });
    mid.appendChild(deckBtn);
    mid.appendChild(div('spacer'));
    var endBtn=el('btnEndTurn'); endBtn.textContent='回合結束 END TURN';
    mid.appendChild(endBtn);

    var hand = view.querySelector('.hand-section');

    var diceRow = div('battle-dice-row');
    diceRow.appendChild(el('diceAvailBadge'));
    diceRow.appendChild(el('diceTray'));

    var hud = div('battle-hud');
    var mini = view.querySelector('.player-mini-unit');
    var xp = div('xp-bar','<i></i>');
    mini.querySelector('.player-hp-col').appendChild(xp);
    hud.appendChild(mini);
    hud.appendChild(el('playerSkillsRow'));
    var reroll=el('btnReroll');
    reroll.innerHTML='<img src="assets/cut/reroll-coin.png" alt=""><span class="reroll-label">重擲 REROLL (<span id="rerollCount">2</span>)</span>';
    hud.appendChild(reroll);
    var relics=div('hud-relics');
    relics.appendChild(el('relicList'));
    relics.appendChild(el('btnExpandRelics'));
    hud.appendChild(relics);

    var panel=view.querySelector('.enemy-right-col');
    if(panel) stage.appendChild(panel);
    var stash=div('visual-stash'); stash.style.display='none';
    while(view.firstChild) stash.appendChild(view.firstChild);
    document.body.appendChild(stash);
    [top,stage,mid,hand,diceRow,hud].forEach(function(n){view.appendChild(n);});

    // VFX on playable card click (capture, before game re-renders hand)
    el('handGrid').addEventListener('click',function(ev){
      var card=ev.target.closest('.skill-card.playable');
      if(!card) return;
      var theme=card.dataset.theme||'neutral';
      var slash=div('vfx-slash vfx-'+theme);
      vfx.appendChild(slash);
      setTimeout(function(){slash.remove();},600);
      var av=el('enemyAvatar');
      av.classList.remove('enemy-hit'); void av.offsetWidth; av.classList.add('enemy-hit');
    },true);

    sync();
    setInterval(sync,350);
  }

  function sync(){
    var view=el('viewBattle'); if(!view) return;
    var inBattle=view.classList.contains('active');
    document.body.classList.toggle('battle-mode',inBattle);
    if(!inBattle){document.body.classList.remove('enemy-phase');return;}
    var label=el('battlePhaseLabel');
    // phase label was inside removed controls; infer from end-turn disabled + enemy lit cards
    var endBtn=el('btnEndTurn');
    var enemyTurn = endBtn && endBtn.disabled;
    document.body.classList.toggle('enemy-phase',!!enemyTurn);
    var tier=el('enemyTier');
    var act=1;
    if(tier){var m=tier.textContent.match(/第\s*(\d)\s*層/); if(m)act=+m[1];}
    var stage=el('battleStage');
    if(stage) stage.className='battle-stage act-'+act;
    var name=el('playerName');
    if(name){
      var key=Object.keys(NAME2ID).find(function(k){return name.textContent.indexOf(k)>=0;});
      var img=el('heroBackImg');
      if(key&&img){var src='assets/cut/hero-back-'+NAME2ID[key]+'.png'; if(img.dataset.assetPath!==src)img.src=src;}
    }
    var st=el('playerStatuses'), shield=el('heroShield');
    if(st&&shield){
      var m2=st.textContent.match(/護盾\s*(\d+)/);
      shield.textContent='護盾 '+(m2?m2[1]:'0');
    }
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);
  else build();
})();
