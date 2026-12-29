(function (window, document) {
  'use strict';
  
  // Global used for telling if the site is being used offline with MS Edge (pre-chromium).
  // Helps prevent "unspecified errors" caused by checking for the existence of localStorage support offline.
  window.offlineEdge = window.location.protocol == 'file:' && /Edge/.test(navigator.userAgent);
  
  // Global used for checking localStorage support (ex: storageOK && localStorage.myStorageItem)
  // prevents long winded conditions everytime we want to use storage
  window.storageOK = navigator.cookieEnabled && !offlineEdge && window.localStorage ? true : false;
  
  // locates and returns our current page path
  window.getPaths = function () {
    var path = window.location.pathname;

    if (/\/contact\//.test(path)) {
      return '../';

    } else {
      return '';
    }
  };
  
  // Arona helps handle all our functionality!
  window.Arona = {
    
    // initial functions for page load
    kidou : function () {
      // # OFFLINE LINK MODIFICATIONS #
      // appends index.html to links if this project is hosted on the local file system
      if (window.location.protocol == 'file:') {
        for (var a = document.getElementsByTagName('A'), i = 0, j = a.length; i < j; i++) {
          if (!/http/.test(a[i].href)) {
            if (/\/$/.test(a[i].href)) {
              a[i].href += 'index.html';
            } else if (/\/#.*?$/.test(a[i].href)) {
              a[i].href = a[i].href.replace(/(#.*?)$/, 'index.html$1');
            } else if (/\/\?.*?$/.test(a[i].href)) {
              a[i].href = a[i].href.replace(/(\?.*?)$/, 'index.html$1');
            }
          }
        }
      }
      
      // build the student selector
      var selector = document.getElementById('selector'),
          list = '',
          sensei;
      
      for (sensei in students) {
        list += '<button '+
          'class="student_' + sensei + '" '+
          'onclick="Arona.select(\'' + sensei + '\')" '+
          'style="background-image:url(\'shittim-chest/images/sprites/' + sensei + '_1.webp\')"'+
        '></button>';
      }
      
      selector.innerHTML = '<div id="selector-box"><div id="selector-scroll">' + list + '</div></div>';
      
      // event handlers for various elements
      Arona.cache.sprite.onclick = function () {
        Arona.poke();
      };
    },
    
    // pokes the selected character and plays audio
    poke : function () {
      if (window.revertDefault) {
        clearTimeout(window.revertDefault);
        delete window.revertDefault;
      }
      
      Arona.cache.sprite.className = ''; // reset class so new animation plays
      
      // play animation after slight delay
      setTimeout(function () {
        Arona.cache.sprite.className = 'jump';
        Arona.expression(2);
        Arona.cache.voice.load();
        Arona.cache.voice.play();
        
        // revert to default expression
        window.revertDefault = setTimeout(function () {
          Arona.expression(1);
        }, 1000);
      }, 100);
      
      // TODO: change sprite and animate
      Arona.removeIntro();
    },
    
    // removes the intro texts
    removeIntro : function () {
      if (Arona.cache.intro) {
        Arona.cache.intro.className = '';
        delete Arona.cache.intro;
      }
    },
    
    // selected student
    selected : 'mutsuki',
    
    
    // cached data
    cache : {
      sprite : document.getElementById('sprite'),
      caption : document.getElementById('caption'),
      voice : document.getElementById('voice'),
      intro : document.querySelector('.intro')
    },
    
    // changes the character's expression
    expression : function (id) {
      Arona.cache.sprite.src = getPaths() + 'shittim-chest/images/sprites/' + Arona.selected + '_' + id + '.webp';
    }
  };
  
  Arona.kidou();
}(window, document));