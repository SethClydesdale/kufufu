window.students = {
  /* EXAMPLE
  'STUDENT_NAME' : { // must be lowercase and the same as the audio file name and sprite name
    background : 'BACKGROUND_NAME', // name of a background image file in our backgrounds folder
    caption : 'TEXT', // caption shown when the audio plays
    duration : NUMBER, // how long (in ms) the expression change/caption should last; defaults to 1000ms(=1s)
    offset : NUMBER, // sets an offset for the sprite so that off-center sprites can be adjusted
    customAnimation : FUNC, // function for handling custom animation
      // Arona.playAnimation('CLASS', DELAY); can be used to play CSS animations located in plana.css (see "sprite animations")
      // CLASS is a classname and DELAY is an optional number in ms that delays the next animation (see momoi for an example)
  },
  */
  
  'aoba' : {
    background : 'ccc',
    caption : 'desukedo',
    offset : -1
  },
  
  'aris' : {
    background : 'gdd',
    caption : 'Pan-paka-paaaan!',
    offset : -1
  },
  
  'arona' : {
    background : 'arona_room',
    caption : 'Ehehe...',
    duration : 1600
  },
  
  'haruka' : {
    background : 'ps68',
    caption : "I'm sorry!"
  },
  
  'hikari' : {
    background : 'ccc',
    caption : "???",
    offset : -3
  },
  
  'hoshino' : {
    background : 'abydos',
    caption : "Uhee~"
  },
  
  'izuna' : {
    background : 'hyakkiyako',
    caption : "Nin nin!",
    offset : -1,
    customAnimation : function () {
      Arona.playAnimation('jump');
      Arona.playAnimation('', 150); // clears animation for reapplication
      Arona.playAnimation('jump', 300);
    }
  },
  
  'kanoe' : {
    background : 'occult_club',
    caption : 'Ihee!'
  },
  
  'kei' : {
    background : 'gdd',
    caption : 'Geez!',
    offset : 18
  },
  
  'koyuki' : {
    background : 'koyuki_prison',
    caption : 'Nihahaha!',
    duration : 1300,
    offset : -15
  },
  
  'michiru' : {
    background : 'hyakkiyako',
    caption : 'SHUBABABA!',
    offset : -3,
    customAnimation : function () {
      Arona.playAnimation('rapid-shake');
    }
  },
  
  'mika' : {
    background : 'tea_party',
    caption : 'OKAAAY! XD',
    offset : -8
  },
  
  'miyu' : {
    background : 'srt_camp',
    caption : '???',
    duration : 1100,
    offset : 16
  },
  
  'momoi' : {
    background : 'gdd',
    caption : 'Kuyashi!',
    duration : 3000,
    offset : -16,
    customAnimation : function () {
      Arona.playAnimation('rapid-shake');
      Arona.playAnimation('rapid-shake2', 1500);
    }
  },
  
  'mutsuki' : {
    background : 'ps68',
    caption : 'Kufufu',
    offset : 5
  },
  
  'niya' : {
    background : 'hyakkiyako',
    caption : 'Nyaha!',
    offset : 1
  },
  
  'nozomi' : {
    background : 'ccc',
    caption : 'Pyahaha!'
  },
  
  'reisa' : {
    background : 'trinity',
    caption : '???'
  },
  
  'shiroko' : {
    background : 'abydos',
    caption : 'Nn.',
    offset : -5
  },
  
  'yukari' : {
    background : 'hyakkiyako',
    caption : 'desuwa!',
    offset : 7
  }
};
