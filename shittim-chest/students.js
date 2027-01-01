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
    duration : 1100,
    offset : -1,
    customAnimation : function () {
      Arona.playAnimation('shake2');
    }
  },
  
  'aris' : {
    background : 'gdd',
    caption : 'Pan-paka-paaaan!',
    duration : 1500,
    offset : -1,
    customAnimation : function () {
      Arona.playAnimation('jump');
      Arona.playAnimation('rapid-shake', 500);
    }
  },
  
  'arona' : {
    background : 'arona_room',
    caption : 'Ehehehehe...',
    duration : 3000
  },
  
  'haruka' : {
    background : 'ps68',
    caption : "I'm sorry! I'm sorry!",
    duration : 1700,
    customAnimation : function () {
      Arona.playAnimation('rapid-shake2');
    }
  },
  
  'hikari' : {
    background : 'ccc',
    caption : "Shushupopooo",
    duration : 2000,
    offset : -3,
    customAnimation : function () {
      Arona.playAnimation('jump');
      Arona.playAnimation('', 200);
      Arona.playAnimation('jump', 400);
      Arona.playAnimation('', 600);
      Arona.playAnimation('jump', 800);
      Arona.playAnimation('', 1000);
      Arona.playAnimation('jump', 1200);
    }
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
    caption : 'Ehee!'
  },
  
  'kei' : {
    background : 'gdd',
    caption : 'Ugh, seriously!',
    duration : 1500,
    offset : 18,
    customAnimation : function () {
      Arona.playAnimation('shake2');
      Arona.playAnimation('', 250);
      Arona.playAnimation('shake2', 500);
    }
  },
  
  'kisaki' : {
    background : 'shanhaijing',
    caption : "Hi, Sensei! It's Kiki!",
    duration : 2500,
    customAnimation : function () {
      Arona.playAnimation('jump');
      Arona.playAnimation('', 1000);
      Arona.playAnimation('jump', 1800);
    }
  },
  
  'koharu' : {
    background : 'trinity',
    caption : 'No lewdness allowed! Death penalty!!',
    duration : 2200,
    offset : 2,
    customAnimation : function () {
      Arona.playAnimation('jump');
      Arona.playAnimation('shake2', 1500);
    }
  },
  
  'koyuki' : {
    background : 'koyuki_prison',
    caption : 'Nihahaha!',
    duration : 1300,
    offset : -15
  },
  
  'michiru' : {
    background : 'hyakkiyako',
    caption : 'Shubabababa!',
    offset : -3,
    customAnimation : function () {
      Arona.playAnimation('rapid-shake');
    }
  },
  
  'mika' : {
    background : 'tea_party',
    caption : 'OK! ☆',
    offset : -8
  },
  
  'miyu' : {
    background : 'srt_camp',
    caption : 'Eeeeeep',
    duration : 1100,
    offset : 16,
    customAnimation : function () {
      Arona.playAnimation('shake2');
    }
  },
  
  'momoi' : {
    background : 'gdd',
    caption : 'Frustrated... I\'m so frustrated!',
    duration : 3000,
    offset : -16,
    customAnimation : function () {
      Arona.playAnimation('rapid-shake');
      Arona.playAnimation('rapid-shake2', 1500);
    }
  },
  
  'mutsuki' : {
    background : 'ps68',
    caption : 'Kufufu~',
    offset : 5
  },
  
  'niya' : {
    background : 'hyakkiyako',
    caption : 'Nyaha!',
    offset : 1
  },
  
  'nozomi' : {
    background : 'ccc',
    caption : 'Pyahaha!',
    customAnimation : function () {
      Arona.playAnimation('rapid-shake');
    }
  },
  
  'reisa' : {
    background : 'trinity',
    caption : 'Twinkle! Bang! Bam-bam-bam!',
    duration : 3200,
    customAnimation : function () {
      Arona.playAnimation('jump');
      Arona.playAnimation('', 500);
      Arona.playAnimation('jump', 1000);
      Arona.playAnimation('rapid-shake', 2000);
    }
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
