(function(global){
var providers=global.MoviePosterProviders=global.MoviePosterProviders||{};
var POSTER_BASE='https://image.tmdb.org/t/p/w780';
var BACKDROP_BASE='https://image.tmdb.org/t/p/original';

function posterPath(path){
  path=String(path||'');
  if(!path)return'';
  if(path.indexOf('data:image')===0)return path;
  if(path.indexOf('http')===0)return path;
  if(path.charAt(0)==='/')return POSTER_BASE+path;
  return path;
}

function backdropPath(path){
  path=String(path||'');
  if(!path)return'';
  if(path.indexOf('http')===0)return path;
  if(path.charAt(0)==='/')return BACKDROP_BASE+path;
  return path;
}

function normalizeMovie(movie){
  var base=providers.demo&&providers.demo.normalizeMovie?providers.demo.normalizeMovie(movie):movie;
  base.poster_path=posterPath(movie.poster_path);
  base.backdrop_path=backdropPath(movie.backdrop_path);
  base.source=movie.source||'tmdb';
  return base;
}

function endpointFor(mode){
  if(mode==='now_playing')return'now_playing';
  if(mode==='upcoming')return'upcoming';
  if(mode==='top_rated')return'top_rated';
  return'popular';
}

function rangeFor(settings){
  var year=(providers.demo&&providers.demo.YEAR)||((new Date()).getFullYear());
  var preset=settings.timePreset;
  if(preset==='1980s')return{from:1980,to:1989};
  if(preset==='1990s')return{from:1990,to:1999};
  if(preset==='2000s')return{from:2000,to:2009};
  if(preset==='2010s')return{from:2010,to:2019};
  if(preset==='2020s')return{from:2020,to:year};
  if(preset==='1980_2009')return{from:1980,to:2009};
  if(preset==='1980_current')return{from:1980,to:year};
  if(preset==='all_time')return{from:1900,to:year};
  var from=Math.min(parseInt(settings.rangeFrom,10)||1980,parseInt(settings.rangeTo,10)||year);
  var to=Math.max(parseInt(settings.rangeFrom,10)||1980,parseInt(settings.rangeTo,10)||year);
  return{from:from,to:to};
}

function fetchJson(url){
  return fetch(url).then(function(res){if(!res.ok)throw new Error('Fetch failed: '+res.status);return res.json();});
}

function enrichWithRevenue(list,apiKey){
  return Promise.all((list||[]).map(function(movie){
    return fetchJson('https://api.themoviedb.org/3/movie/'+encodeURIComponent(movie.id)+'?api_key='+apiKey+'&language=en-US').then(function(details){
      movie.revenue=details&&typeof details.revenue==='number'?details.revenue:0;
      if(details&&details.poster_path)movie.poster_path=posterPath(details.poster_path);
      if(details&&details.backdrop_path)movie.backdrop_path=backdropPath(details.backdrop_path);
      return movie;
    }).catch(function(){
      movie.revenue=movie&&typeof movie.revenue==='number'?movie.revenue:0;
      return movie;
    });
  }));
}

function getTopGrossingMovies(settings,key){
  var range=rangeFor(settings);
  var pages=Math.max(1,Math.min(5,Math.ceil(Math.max(settings.listSize||100,20)/20)+1));
  var calls=[],page;
  for(page=1;page<=pages;page+=1){
    calls.push(fetchJson('https://api.themoviedb.org/3/discover/movie?api_key='+key+'&language=en-US&sort_by=popularity.desc&include_adult=false&include_video=false&page='+page+'&region=US&vote_count.gte=100&primary_release_date.gte='+range.from+'-01-01&primary_release_date.lte='+range.to+'-12-31'));
  }
  return Promise.all(calls).then(function(responses){
    var raw=[];
    responses.forEach(function(data){raw=raw.concat(data.results||[]);});
    raw=raw.map(function(movie){movie.source='tmdb-range';return normalizeMovie(movie);});
    return enrichWithRevenue(raw,key);
  });
}

function getMovies(settings){
  if(!settings.apiKey)return Promise.reject(new Error('No API key'));
  var key=encodeURIComponent(settings.apiKey);
  if(settings.bannerMode==='top_grossing')return getTopGrossingMovies(settings,key);
  var endpoint=endpointFor(settings.bannerMode);
  var url='https://api.themoviedb.org/3/movie/'+endpoint+'?api_key='+key+'&language=en-US&page=1&region=US';
  return fetchJson(url).then(function(data){return(data.results||[]).map(normalizeMovie);});
}

function selectTrailer(results){
  var list=(results||[]).filter(function(x){return x.site==='YouTube'&&x.key;});
  var trailers=list.filter(function(x){return x.type==='Trailer';});
  var official=trailers.filter(function(x){return x.official;});
  return official[0]||trailers[0]||list[0]||null;
}

function getTrailerUrl(movie,settings){
  if(!movie||!settings.apiKey||String(movie.source||'').indexOf('tmdb')!==0)return Promise.resolve('');
  var url='https://api.themoviedb.org/3/movie/'+encodeURIComponent(movie.id)+'/videos?api_key='+encodeURIComponent(settings.apiKey)+'&language=en-US';
  return fetchJson(url).then(function(data){
    var trailer=selectTrailer(data.results);
    return trailer?'https://www.youtube.com/embed/'+encodeURIComponent(trailer.key)+'?autoplay=1&rel=0':'';
  });
}

providers.tmdb={getMovies:getMovies,normalizeMovie:normalizeMovie,posterPath:posterPath,backdropPath:backdropPath,getTrailerUrl:getTrailerUrl};
})(window);
