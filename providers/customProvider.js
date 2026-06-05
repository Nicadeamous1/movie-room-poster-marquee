(function(global){
var providers=global.MoviePosterProviders=global.MoviePosterProviders||{};
var KEY='posterwall.library';

function loadJson(k,f){try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(f));}catch(e){return f;}}
function saveJson(k,v){localStorage.setItem(k,JSON.stringify(v));}
function clamp(n,a,b){return Math.min(b,Math.max(a,n));}

function loadLibrary(){return loadJson(KEY,[]);}
function saveLibrary(library){saveJson(KEY,library);}

function makeCustom(title,year,revenue,genres,overview,poster,source){
  var currentYear=(providers.demo&&providers.demo.YEAR)||((new Date()).getFullYear());
  var t=String(title||'Custom Poster').trim()||'Custom Poster';
  var y=clamp(parseInt(year,10)||currentYear,1900,2100);
  var rev=Math.max(0,parseInt(revenue,10)||0);
  return{id:Date.now()+Math.floor(Math.random()*1000000),title:t,release_date:String(y)+'-01-01',vote_average:0,genre_ids:genres||[],revenue:rev,popularity:0,overview:overview||'Custom poster.',poster_path:poster||'',source:source||'custom'};
}

providers.custom={loadLibrary:loadLibrary,saveLibrary:saveLibrary,makeCustom:makeCustom};
})(window);
