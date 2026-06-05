(function(global){
var providers=global.MoviePosterProviders=global.MoviePosterProviders||{};
var KEY='posterwall.favorites';

function loadJson(k,f){try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(f));}catch(e){return f;}}
function saveJson(k,v){localStorage.setItem(k,JSON.stringify(v));}

function loadFavorites(){return loadJson(KEY,[]);}
function saveFavorites(favorites){saveJson(KEY,favorites);}

providers.favorites={loadFavorites:loadFavorites,saveFavorites:saveFavorites};
})(window);
