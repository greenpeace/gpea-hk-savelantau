import { ParallaxController } from 'parallax-controller';
import AnimateSprite from '@its2easy/animate-sprite';
import $ from 'expose-loader?exposes=$,jQuery!jquery';
import './form.js';

let controller = ParallaxController.init({
  scrollAxis: 'vertical',
});

function reinitScene() {
  controller.destroy();

  controller = ParallaxController.init({
    scrollAxis: 'vertical',
  });

  // control bubbles in kv section
  document.querySelectorAll('.kv .bubble').forEach((el, key) => {
    controller.createElement({
      el: el,
      props: {
        // translateY: ['0vh', 60 * (1 + key / 10) + 'vh'],
        translateY: ['0vh', -40 * (1 + key / 10) + 'vh'],
        opacity: [1, 0],
        targetElement: document.querySelector('#kv2'),
      },
    });
  });

  // control kv-sub objects entrance
  controller.createElement({
    el: document.querySelector('.kv-sub__content'),
    props: {
      translateY: [50, 0],
      opacity: [0, 1, "easeIn"],
      // targetElement: $('#kv')[0]
      startScroll: 0,
      endScroll: $('#kv2').offset().top,
    },
  });

  controller.createElement({
    el: document.querySelector('.bubble--5'),
    props: {
      speed: 20,
    },
  });
  controller.createElement({
    el: document.querySelector('.bubble--6'),
    props: {
      speed: 20,
    },
  });
  controller.createElement({
    el: $('.intro__content-block')[0],
    props: {
      translateY: ['0vh', '100vh'],
      startScroll: $('.intro__content').offset().top,
      endScroll: $('.intro__content').offset().top + $(window).height(),
      // targetElement: $('#kv2')[0]
    },
  });
  controller.createElement({
    el: $('.intro__content-block')[0],
    props: {
      // translateY: [100, 0, 'easeIn'],
      opacity: [0, 1, 'easeIn'],

      startScroll: $('.intro__content').offset().top - $(window).height() * 0.5,
      endScroll: $('.intro__content').offset().top + $(window).height() * 0,
      // targetElement: $('#kv2')[0]
    },
  });

  $(
    '.intro__content strong, .intro__content .plain, .intro__content .icon, .intro__note'
  ).each(function () {
    const _this = this;
    // console.log($(this).attr('class'))
    if ($(this).is('strong')) {
      controller.createElement({
        el: _this,
        props: {
          // translateY: [100, 0, 'easeIn'],
          opacity: [0, 1, 'easeIn'],
          startScroll:
            $('.intro__content').offset().top - $(window).height() * 0,
          endScroll:
            $('.intro__content').offset().top + $(window).height() * 0.7,
          // targetElement: $('#kv2')[0]
        },
      });
    }
  });

  controller.createElement({
    el: $('.numbers__block--upper')[0],
    props: {
      translateY: [0, 10],
      opacity: [1, 0, 'easeOut'],
      startScroll:
        $('.numbers__block--upper').offset().top - $(window).height() * 0.2,
      endScroll: $('.numbers__block--bottom').offset().top,
    },
  });
  controller.createElement({
    el: $('.numbers__block--bottom')[0],
    props: {
      translateY: [0, 10],
      opacity: [1, 0, 'easeOut'],
      startScroll:
        $('.numbers__block--bottom').offset().top - $(window).height() * 0.2,
      endScroll:
        $('.numbers__block--bottom').offset().top +
        $('.numbers__block--bottom').height(),
    },
  });

  // control experts entrance in warn section
  // overlap and fade in/out

  // sricky title head on viewport top
  let warnTopH = () => {
    return $('.warn__head').outerHeight();
  };
  controller.createElement({
    el: $('.warn__head')[0],
    props: {
      translateY: [
        '0px',
        `${
          $('.warn__anchor--5').offset().top -
          warnTopH() +
          $('.warn__anchor--5').outerHeight() +
          $(window).height() * 0.5 -
          $('.warn__main-title').offset().top
        }px`,
      ],
      startScroll:
        $('.warn').offset().top + parseInt($('.warn').css('padding-top')),
      endScroll:
        $('.warn__anchor--5').offset().top -
        warnTopH() +
        $('.warn__anchor--5').outerHeight() +
        $(window).height() * 0.5,
    },
  });
  controller.createElement({
    el: $('.warn__intro')[0],
    props: {
      translateY: [
        `${$('.warn__intro').outerHeight()}px`,
        `${$('.warn__intro').outerHeight() + $(window).height() * 0.5}px`,
      ],
      opacity: [1, 0],
      startScroll:
        $('.warn__anchor--0').offset().top -
        warnTopH() +
        $('.warn__intro').outerHeight(),
      endScroll:
        $('.warn__anchor--0').offset().top -
        warnTopH() +
        $('.warn__intro').outerHeight() +
        $(window).height() * 0.5,
    },
  });
  controller.createElement({
    el: $('.warn__intro')[0],
    props: {
      translateY: ['0px', `${$('.warn__intro').outerHeight()}px`],
      opacity: [0, 1],
      startScroll: $('.warn__anchor--0').offset().top - warnTopH(),
      endScroll:
        $('.warn__anchor--0').offset().top -
        warnTopH() +
        $('.warn__intro').outerHeight(),
    },
  });
  $('.warn__block').each(function (index, item) {
    const _this = $(this);
    const anchor = $('.warn__anchor--' + (index + 1));

    controller.createElement({
      el: _this[0],
      props: {
        translateY: [
          `${_this.outerHeight()}px`,
          `${
            index < 4
              ? _this.outerHeight() + $(window).height() * 0.5
              : _this.outerHeight()
          }px`,
        ],
        opacity: [1, 0],
        startScroll: anchor.offset().top - warnTopH() + _this.outerHeight(),
        endScroll:
          anchor.offset().top -
          warnTopH() +
          _this.outerHeight() +
          $(window).height() * 0.5,
      },
    });
    controller.createElement({
      el: _this[0],
      props: {
        translateY: ['0px', `${_this.outerHeight()}px`],
        opacity: [0, 1],
        startScroll: anchor.offset().top - warnTopH(),
        endScroll: anchor.offset().top - warnTopH() + _this.outerHeight(),
      },
    });
  });

  controller.createElement({
    el: $('.warn__mountain')[0],
    props: {
      translateY: ['0px', warnTopH() + 'px'],
      opacity: [1, 0, 'easeIn'],
      startScroll:
        $('.island').offset().top -
        $(window).height() +
        $(window).width() * 0.2,
      endScroll:
        $('.island').offset().top -
        $(window).height() +
        $(window).width() * 0.2 +
        warnTopH(),
    },
  });

  // control area entrance overlap and fade in/out

  // stick map on viewport

  controller.createElement({
    el: $('.area__inner')[0],
    props: {
      translateY: ['0vh', '300vh'],
      startScroll: $('.area').offset().top,
      endScroll: $('.area').offset().top + $(window).height() * 3,
    },
  });

  // controller.createElement({
  //   el: $('.area__container--1')[0],
  //   props: {
  //     opacity: [1,0],
  //     startScroll: $('.area').offset().top + $(window).height(),
  //     endScroll: $('.area').offset().top + $(window).height()*2
  //   }
  // })

  // controller.createElement({
  //   el: $('.area__container--1')[0],
  //   props: {
  //     opacity: [0,1],
  //     startScroll: $('.area').offset().top,
  //     endScroll: $('.area').offset().top + $(window).height()
  //   }
  // })
  controller.createElement({
    el: $('.area__pin--1')[0],
    props: {
      translateX: [150, 0, 'easeInOutExpo'],
      translateY: [-150, 0, 'easeInOutExpo'],
      opacity: [0, 1],
      startScroll: $('.area').offset().top,
      endScroll: $('.area').offset().top + $(window).height() * 0.5,
    },
  });

  controller.createElement({
    el: $('.area__block--1')[0],
    props: {
      translateY: [0, -20],
      opacity: [1, 0, 'easeOut'],
      startScroll: $('.area').offset().top + $(window).height(),
      endScroll: $('.area').offset().top + $(window).height() * 2,
    },
  });
  controller.createElement({
    el: $('.area__block--1')[0],
    props: {
      translateY: [120, 0],
      opacity: [0, 1, 'easeOut'],
      startScroll: $('.area').offset().top,
      endScroll: $('.area').offset().top + $(window).height(),
    },
  });

  // controller.createElement({
  //   el: $('.area__container--2')[0],
  //   props: {
  //     opacity: [1,0],
  //     startScroll: $('.area').offset().top + $(window).height() *2,
  //     endScroll: $('.area').offset().top + $(window).height()*3
  //   }
  // })

  // controller.createElement({
  //   el: $('.area__container--2')[0],
  //   props: {
  //     opacity: [0,1],
  //     startScroll: $('.area').offset().top + $(window).height(),
  //     endScroll: $('.area').offset().top + $(window).height()*2
  //   }
  // })
  controller.createElement({
    el: $('.area__pin--2')[0],
    props: {
      translateX: [150, 0, 'easeInOutExpo'],
      translateY: [-150, 0, 'easeInOutExpo'],
      opacity: [0, 1],
      startScroll: $('.area').offset().top + $(window).height(),
      endScroll: $('.area').offset().top + $(window).height() * 1.5,
    },
  });

  controller.createElement({
    el: $('.area__block--2')[0],
    props: {
      translateY: [0, -20],
      opacity: [1, 0, 'easeOut'],
      startScroll: $('.area').offset().top + $(window).height() * 2,
      endScroll: $('.area').offset().top + $(window).height() * 3,
    },
  });

  controller.createElement({
    el: $('.area__block--2')[0],
    props: {
      translateY: [120, 0],
      opacity: [0, 1, 'easeOut'],
      startScroll: $('.area').offset().top + $(window).height(),
      endScroll: $('.area').offset().top + $(window).height() * 2,
    },
  });

  // controller.createElement({
  //   el: $('.area__container--3')[0],
  //   props: {
  //     opacity: [0,1],
  //     startScroll: $('.area').offset().top + $(window).height() *2,
  //     endScroll: $('.area').offset().top + $(window).height()*3
  //   }
  // })
  controller.createElement({
    el: $('.area__pin--3')[0],
    props: {
      translateX: [150, 0, 'easeInOutExpo'],
      translateY: [-150, 0, 'easeInOutExpo'],
      opacity: [0, 1],
      startScroll: $('.area').offset().top + $(window).height() * 2,
      endScroll: $('.area').offset().top + $(window).height() * 2.5,
    },
  });
  controller.createElement({
    el: $('.area__block--3')[0],
    props: {
      translateY: [120, 0],
      opacity: [0, 1, 'easeOut'],
      startScroll: $('.area').offset().top + $(window).height() * 2,
      endScroll: $('.area').offset().top + $(window).height() * 3,
    },
  });

  controller.createElement({
    el: document.querySelector('.bubble--7'),
    props: {
      speed: 20,
    },
  });

  $('.problem__block').each(function (index, item) {
    controller.createElement({
      el: item,
      props: {
        translateY: [50, 0, 'easeOut'],
        opacity: [0, 1, 'easeIn'],
        startScroll: $(item).offset().top - $(window).height(),
        endScroll: $(item).offset().top - $(window).height() * 0.2,
      },
    });
  });

  $('.plan__block').each(function (index, item) {
    controller.createElement({
      el: item,
      props: {
        translateY: [50, 0, 'easeOut'],
        opacity: [0, 1, 'easeIn'],
        startScroll: $(item).offset().top - $(window).height(),
        endScroll: $(item).offset().top - $(window).height() * 0.15,
      },
    });
  });

  controller.createElement({
    el: $('.sign__border .stroke')[0],
    props: {
      startScroll:
        $('.sign__container').offset().top +
        $('.sign__container').height() / 2 -
        $(window).height(),
      endScroll:
        $('.sign__container').offset().top -
        ($(window).height() - $('.sign__container').height()) / 2,
      onProgressChange: function (percent) {
        console.log(percent);
        $('.sign__border .stroke').css({
          'stroke-dashoffset': -2000 + percent * 2000,
        });
      },
    },
  });

  
    controller.createElement({
      el: $('.anibox')[0],
      props: {
        translateY: ['0px', `${$(window).height()*3}px`],
        startScroll: $('.intro__ani').offset().top + $('.anibox').height()*0.25 - $(window).height() * 0.5,
        endScroll: ($('.intro__ani').offset().top + $('.anibox').height()*0.25 - $(window).height() * 0.5) + $(window).height() * 3
      },
    });
  

  // open/close report pdf popup
  function popup(id){
    $('.popup__body').hide();
    $('.popup #'+id).show();
    $('.popup').fadeIn();
  }
  $('.report__link').on('click', function (e) {
    e.preventDefault();
    const pdfUrl = $(this).attr('href');
    const pdfName = $(this).attr('title');
    $('.popup iframe').attr('src', pdfUrl);
    $('.popup iframe').attr(
      'title',
      `《${pdfName}》 Greenpeace 綠色和平 ｜香港辦公室`
    );
    popup('pdfBox');
  });

  $('.popup__cover, .popup__close').on('click', function (e) {
    e.preventDefault();
    $('.popup').fadeOut(function () {
      $('.popup iframe').attr('src', '');
    });
  });

  
}

$(window).on('resize', function () {
  reinitScene();
});

$(window).on('beforeunload', function() {
  $(window).scrollTop(0);
});

$(document).ready(function () {
  $(window).trigger('resize');

  $('.fixed-sider__btn').on('click', function (e) {
    e.preventDefault();
    const goto = $($(this).attr('href')).offset().top - 80;
    $('html, body').animate({ scrollTop: goto }, 500);
  });
  $('.popup__link').on('click', function(e){
    e.preventDefault();
    const goto = $($(this).attr('href')).offset().top - 80;
    
    $('.popup').fadeOut(function(){
      $('html, body').animate({ scrollTop: goto }, 500);
    });
  });
});

$(window).on('load', function () {
  console.log('load');
  $(window).trigger('resize');
  // show asiapay result
  if (window.location.href.includes('AsiaPayResult')) {
    $('html, body').animate({ scrollTop: $('#sign').offset().top }, 300);
  }
});

// setup form actions

// generate birthYear options
let optionYear = [];
const minYear = 18;
const maxYear = 110;
let nowYear = new Date().getFullYear();
let targetYear = nowYear - maxYear;
for (var i = nowYear - minYear; i >= targetYear; i--) {
  optionYear.unshift(i.toString());
}
for (var y = 0; y < optionYear.length; y++) {
  $('[name="Birthdate"]').append(
    `<option value="${optionYear[y]}-01-01">${optionYear[y]}</option>`
  );
}

// $('.anibox').height($('.anibox').width() * (9/16));

let sprite = new AnimateSprite($('.anibox')[0],{
  width: $('.anibox').width(), /* required */
  height: $('.anibox').height(), /* required */
  frames: 60, /* required */
  cols: 5,
  fps: 10,
  loop: true,
  draggable: false
})
var frameCount = 60;
const html = document.documentElement;
window.addEventListener('scroll', () => {  
  
  if(html.scrollTop <= ($('.intro__ani').offset().top + $('.anibox').height()*0.25 - $(window).height()*0.5)) return;
  
  const scrollTop = html.scrollTop - ($('.intro__ani').offset().top + $('.anibox').height()*0.25 - $(window).height()*0.5);
  const maxScrollTop = $(window).height()*3;
  const scrollFraction = scrollTop / maxScrollTop;
  console.log(scrollTop)
  const frameIndex = Math.min(
    frameCount - 1,
    Math.floor(scrollFraction * frameCount)
  );
  console.log(frameIndex,scrollFraction)
  sprite.setFrame(frameIndex)
});