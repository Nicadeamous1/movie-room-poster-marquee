(function(global){
var YEAR=(new Date()).getFullYear();
var GENRES=[{id:28,name:'Action'},{id:12,name:'Adventure'},{id:16,name:'Animation'},{id:35,name:'Comedy'},{id:80,name:'Crime'},{id:18,name:'Drama'},{id:10751,name:'Family'},{id:14,name:'Fantasy'},{id:27,name:'Horror'},{id:9648,name:'Mystery'},{id:10749,name:'Romance'},{id:878,name:'Sci-Fi'},{id:53,name:'Thriller'}];
var DEMO=[
{id:1,title:'E.T.',release_date:'1982-06-11',vote_average:7.9,genre_ids:[10751,878],revenue:792910554,popularity:90,overview:'A boy befriends a stranded alien visitor.',poster_path:'',source:'demo'},
{id:2,title:'Top Gun',release_date:'1986-05-16',vote_average:7.0,genre_ids:[28,18],revenue:357288178,popularity:89,overview:'Fighter pilots race and showboat in the danger zone.',poster_path:'',source:'demo'},
{id:3,title:'Home Alone',release_date:'1990-11-16',vote_average:7.7,genre_ids:[35,10751],revenue:476684675,popularity:91,overview:'A kid protects his house with legendary traps.',poster_path:'',source:'demo'},
{id:4,title:'Jurassic Park',release_date:'1993-06-11',vote_average:8.2,genre_ids:[12,878],revenue:1040000000,popularity:98,overview:'Dinosaurs and bad decisions collide.',poster_path:'',source:'demo'},
{id:5,title:'Titanic',release_date:'1997-12-19',vote_average:7.9,genre_ids:[18,10749],revenue:2264162353,popularity:99,overview:'A romance sails into cinematic history.',poster_path:'',source:'demo'},
{id:6,title:'The Dark Knight',release_date:'2008-07-18',vote_average:9.0,genre_ids:[28,80],revenue:1004558444,popularity:99,overview:'Batman meets his most chaotic rival.',poster_path:'',source:'demo'},
{id:7,title:'Avatar',release_date:'2009-12-18',vote_average:7.9,genre_ids:[12,878],revenue:2923706026,popularity:100,overview:'Pandora becomes the box office king.',poster_path:'',source:'demo'},
{id:8,title:'Frozen',release_date:'2013-11-27',vote_average:7.4,genre_ids:[16,10751],revenue:1288027942,popularity:94,overview:'A kingdom freezes and a song takes over the planet.',poster_path:'',source:'demo'},
{id:9,title:'Avengers: Endgame',release_date:'2019-04-26',vote_average:8.4,genre_ids:[28,12],revenue:2797501328,popularity:100,overview:'A decade of Marvel stories lands the giant finale.',poster_path:'',source:'demo'},
{id:10,title:'Top Gun: Maverick',release_date:'2022-05-27',vote_average:8.3,genre_ids:[28,18],revenue:1495696292,popularity:98,overview:'The sequel somehow sticks the landing.',poster_path:'',source:'demo'},
{id:11,title:'Barbie',release_date:'2023-07-21',vote_average:7.5,genre_ids:[35,14],revenue:1445638421,popularity:97,overview:'A candy-colored existential blockbuster.',poster_path:'',source:'demo'},
{id:12,title:'Inside Out 2',release_date:'2024-06-14',vote_average:7.8,genre_ids:[16,10751],revenue:1698863816,popularity:96,overview:'New emotions crash into adolescence.',poster_path:'',source:'demo'}
];

function normalizeMovie(movie){
  return {
    id:movie.id,
    title:movie.title||movie.name||'Untitled',
    release_date:movie.release_date||movie.first_air_date||'',
    vote_average:Number(movie.vote_average)||0,
    genre_ids:Array.isArray(movie.genre_ids)?movie.genre_ids.slice():[],
    revenue:Number(movie.revenue)||0,
    popularity:Number(movie.popularity)||0,
    overview:movie.overview||'',
    poster_path:movie.poster_path||'',
    source:movie.source||'demo'
  };
}

global.MoviePosterProviders=global.MoviePosterProviders||{};
global.MoviePosterProviders.demo={GENRES:GENRES,DEMO:DEMO,YEAR:YEAR,normalizeMovie:normalizeMovie,getMovies:function(){return Promise.resolve(DEMO.map(normalizeMovie));}};
global.GENRES=GENRES;
global.DEMO=DEMO;
global.YEAR=YEAR;
})(window);
