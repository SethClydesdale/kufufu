(function (window, document) {
  'use strict';
  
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
    // selected student
    selected : 'mutsuki',
    
    // cached data
    cache : {
      sprite : document.getElementById('sprite'),
      preload : document.getElementById('sprite_preload'),
      captionBox : document.getElementById('caption-box'),
      caption : document.getElementById('caption'),
      voice : document.getElementById('voice'),
      intro : document.querySelector('.intro')
    },
    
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
          'class="student_' + sensei + (Arona.selected == sensei ? ' selected' : '') + '" '+
          'onclick="Arona.select(\'' + sensei + '\')" '+
          'style="background-image:url(\'shittim-chest/images/sprites/' + sensei + '_1.webp\')"'+
        '></button>';
        
        // add button to the GitHub repo next to Mutsuki
        if (sensei == 'mutsuki') {
          list += '<button '+
            'class="github" '+
            'onclick="Arona.openGitHub()" '+
            'style="background-image:url(\'shittim-chest/images/github.webp\')"'+
            'title="View code on GitHub"'+
          '></button>';
        }
      }
      
      selector.innerHTML = '<div id="selector-box"><div id="selector-scroll">' + list + '</div></div>';
      
      // event handlers for poking
      Arona.cache.sprite.onclick = function () {
        Arona.poke();
      };
      
      Arona.cache.sprite.onkeyup = function (e) {
        if (e.key == 'Enter' || e.key == ' ') {
          Arona.poke();
        }
      };
      
      // restore user's selection
      if (window.localStorage && localStorage.selected_student && localStorage.selected_student != 'mutsuki') {
        Arona.select(localStorage.selected_student);
      }
      
      // scroll to Mutsuki
      else {
        Arona.scrollToSelected();
      }
    },
    
    // selects the specified student and displays them in the document for poking
    select : function (student) {
      // clear existing animation timers and classes
      Arona.clearAnimations();
      
      // set the selected student
      student = student || 'mutsuki';
      Arona.selected = student;
      
      // highlight the selected student in the selector
      var selected = document.querySelector('.selected');
      if (selected) selected.className = selected.className.replace('selected', '');
      document.querySelector('.student_' + student).className += ' selected';
      Arona.scrollToSelected();
      
      // change sprite and other assets to match the selected student
      document.body.style.backgroundImage = 'url(shittim-chest/images/backgrounds/' + students[student].background + '.webp)';
      Arona.expression(1, true);
      Arona.setOffset(students[student].offset);
      Arona.cache.caption.innerHTML = students[student].caption;
      Arona.cache.captionBox.className = 'hidden';
      Arona.cache.voice.innerHTML =
        '<source src="shittim-chest/audio/mp3/' + student + '.mp3" type="audio/mpeg">'+
        '<source src="shittim-chest/audio/ogg/' + student + '.ogg" type="audio/ogg">';
      Arona.cache.voice.load();
      
      // remove intro texts
      Arona.removeIntro();
      
      // remember user's selection
      if (window.localStorage) {
        localStorage.selected_student = Arona.selected;
      }
    },
    
    // scrolls to the selected student in the student selector
    scrollToSelected : function () {
      var selector = document.getElementById('selector-scroll'),
          selected = document.querySelector('.selected');

      if (selector && selected) selector.scrollLeft = selected.offsetLeft - ((selector.clientWidth - selected.offsetWidth) / 2);
    },
    
    // pokes the selected character and plays audio
    poke : function () {
      var student = students[Arona.selected];
      Arona.clearAnimations(); // reset class so new animation plays
      
      // show the caption
      Arona.cache.captionBox.className = '';
      
      // play animation after slight delay
      Arona.animate(function () {
        Arona.expression(2);
        Arona.cache.voice.load();
        Arona.cache.voice.play();
        
        if (student.customAnimation) {
          student.customAnimation();
        } else {
          Arona.playAnimation('jump');
        }
        
        // revert to default expression and hide the caption
        Arona.animate(function () {
          Arona.expression(1);
          Arona.cache.captionBox.className = 'hidden';
        }, student.duration || 1000);
      }, 100);
      
      Arona.removeIntro();
    },
    
    // handles animation timeouts with a unique index that can be cleared
    animations : [],
    animate : function (callback, duration) {
      var timer = setTimeout(function () {
        var index = Arona.animations.indexOf(timer);
        if (index !== -1) Arona.animations.splice(index, 1);
        callback();
      }, duration);

      Arona.animations.push(timer);
    },
    
    // clears existing animations
    clearAnimations : function () {
      Arona.playAnimation(''); // reset class animations
      
      while (Arona.animations.length) {
        clearTimeout(Arona.animations.pop());
      }
    },
    
    // removes the intro texts
    removeIntro : function () {
      if (Arona.cache.intro) {
        Arona.cache.intro.className = '';
        delete Arona.cache.intro;
      }
    },
    
    // basically just a class setter for CSS animations
    // you can optionally add a delay for the class change which runs it through Arona.animate
    playAnimation : function (name, delay) {
      if (delay) {
        Arona.animate(function () {
          Arona.playAnimation(name);
        }, delay);
        
      } else {
        Arona.cache.sprite.className = name;
      }
    },
    
    // changes the character's expression
    expression : function (id, preload) {
      Arona.cache.sprite.src = getPaths() + 'shittim-chest/images/sprites/' + Arona.selected + '_' + id + '.webp';
      
      if (preload) {
        Arona.cache.preload.innerHTML = '<img src="shittim-chest/images/sprites/' + Arona.selected + '_2.webp">';
      }
    },
    
    // sets an offset for sprites so off-center sprites can be adjusted
    setOffset : function (offset) {
      offset = offset || 0;
      Arona.cache.sprite.style.translate = offset.toString() + '% 0';
    },
    
    // opens the GitHub repo
    openGitHub : function () {
      var github = document.getElementById('github');
      
      if (!github) {
        var a = document.createElement('A');
        a.id = 'github';
        a.target = '_blank';
        a.href = 'https://github.com/SethClydesdale/kufufu';
        document.body.appendChild(a);
        github = a;
      }
      
      github.click();
    }
  };
  
  Arona.kidou();
}(window, document));