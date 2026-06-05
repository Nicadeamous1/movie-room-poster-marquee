(function(global){
global.MoviePosterConfig={
  defaults:{
    apiKey:'',
    sourceMode:'mixed',
    marqueeTitle:"Michael's Movie Room",
    bannerMode:'now_playing',
    rotationSeconds:18,
    minRating:0,
    listSize:100,
    selectedGenres:[],
    timePreset:'1980_current',
    rangeFrom:1980,
    rangeTo:(new Date()).getFullYear(),
    sortMode:'desc'
  }
};
})(window);
