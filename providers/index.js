(function(global){
var providers=global.MoviePosterProviders=global.MoviePosterProviders||{};

function years(list,dedupeYears){return dedupeYears(list).slice(0,8);}
function stats(raw,inRange,finalList,dedupeYears){return{raw:raw,inRange:inRange,final:finalList.length,years:years(finalList,dedupeYears)};}

function getPosterPool(ctx){
  var settings=ctx.settings;
  var library=ctx.library;
  var favorites=ctx.favorites;
  var filterList=ctx.filterList;
  var dedupeById=ctx.dedupeById;
  var dedupeYears=ctx.dedupeYears;

  if(settings.bannerMode==='favorites'){
    var f=favorites.slice(0,settings.listSize);
    return Promise.resolve({movies:f,dataSource:'favorites',stats:stats(f.length,f.length,f,dedupeYears),lastError:''});
  }

  var custom=filterList(library);
  if(settings.sourceMode==='custom'){
    return Promise.resolve({movies:custom,dataSource:'custom',stats:stats(library.length,custom.length,custom,dedupeYears),lastError:''});
  }

  if(settings.sourceMode==='demo'){
    var d=filterList(providers.demo.DEMO);
    return Promise.resolve({movies:d,dataSource:'demo',stats:stats(providers.demo.DEMO.length,d.length,d,dedupeYears),lastError:''});
  }

  return providers.tmdb.getMovies(settings).then(function(rawTmdb){
    var tm=filterList(rawTmdb);
    if(settings.sourceMode==='tmdb'){
      return{movies:tm,dataSource:settings.bannerMode==='top_grossing'?'tmdb range':'tmdb',stats:stats(rawTmdb.length,tm.length,tm,dedupeYears),lastError:''};
    }
    var mixed=dedupeById(custom.concat(tm)).slice(0,settings.listSize);
    return{movies:mixed,dataSource:settings.bannerMode==='top_grossing'?'tmdb range + custom':'tmdb + custom',stats:stats(rawTmdb.length+library.length,mixed.length,mixed,dedupeYears),lastError:''};
  }).catch(function(err){
    var message=err&&err.message?err.message:'TMDb failed';
    var d2=filterList(providers.demo.DEMO);
    if(settings.sourceMode==='tmdb'){
      return{movies:d2,dataSource:'demo fallback',stats:stats(d2.length,d2.length,d2,dedupeYears),lastError:message};
    }
    var mixed2=dedupeById(custom.concat(d2)).slice(0,settings.listSize);
    return{movies:mixed2,dataSource:custom.length?'demo + custom fallback':'demo fallback',stats:stats(d2.length+library.length,mixed2.length,mixed2,dedupeYears),lastError:message};
  });
}

providers.source={getPosterPool:getPosterPool};
})(window);
