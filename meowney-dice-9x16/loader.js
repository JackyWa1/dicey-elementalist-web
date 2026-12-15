
(function(){
  var map={};
  (window.__PACKS||[]).forEach(function(pack){
    Object.keys(pack).forEach(function(path){
      var bin=atob(pack[path]); var bytes=new Uint8Array(bin.length);
      for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
      map[path]=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));
    });
  });
  window.__ASSET_URLS=map;
  window.__PACKS=null;
  var root=document.documentElement;
  Object.keys(map).forEach(function(path){
    var varName='--asset-'+path.replace(/[^a-zA-Z0-9]+/g,'-');
    root.style.setProperty(varName,'url("'+map[path]+'")');
  });

  // Prevent any network fetch of assets/... : rewrite before parse/set.
  function rewrite(str){
    return String(str).replace(/assets\/[A-Za-z0-9_.\/-]+/g,function(m){return map[m]||m;});
  }
  var innerDesc=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
  if(innerDesc&&innerDesc.set){
    Object.defineProperty(Element.prototype,'innerHTML',{
      configurable:true,enumerable:innerDesc.enumerable,get:innerDesc.get,
      set:function(v){innerDesc.set.call(this,rewrite(v));}
    });
  }
  var origInsert=Element.prototype.insertAdjacentHTML;
  Element.prototype.insertAdjacentHTML=function(pos,html){return origInsert.call(this,pos,rewrite(html));};
  var origSetAttr=Element.prototype.setAttribute;
  Element.prototype.setAttribute=function(name,value){
    if(this.tagName==='IMG'&&name==='src'&&map[value]){this.dataset.assetPath=value;value=map[value];}
    return origSetAttr.call(this,name,value);
  };
  var srcDesc=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
  if(srcDesc&&srcDesc.set){
    Object.defineProperty(HTMLImageElement.prototype,'src',{
      configurable:true,enumerable:srcDesc.enumerable,get:srcDesc.get,
      set:function(v){if(map[v]){this.dataset.assetPath=v;v=map[v];}srcDesc.set.call(this,v);}
    });
  }
  function fix(img){
    var src=img.getAttribute('src');
    if(src&&map[src]){img.dataset.assetPath=src;img.src=map[src];}
  }
  function scan(node){
    if(node.nodeType!==1)return;
    if(node.tagName==='IMG')fix(node);
    if(node.querySelectorAll)node.querySelectorAll('img').forEach(fix);
  }
  new MutationObserver(function(muts){
    muts.forEach(function(m){
      if(m.type==='attributes')fix(m.target);
      m.addedNodes&&m.addedNodes.forEach(scan);
    });
  }).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  scan(document.documentElement);
  var lo=document.getElementById('nineLoading');
  if(lo)lo.remove();
})();
