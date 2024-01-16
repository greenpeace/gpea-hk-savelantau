import { ParallaxController } from 'parallax-controller';
import $ from 'expose-loader?exposes=$,jQuery!jquery';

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
      translateY: [20, 0],
      opacity: [0, 1],
      // targetElement: $('#kv')[0]
      startScroll: 0,
      endScroll: $('#kv2').offset().top - $(window).height() * 0.3,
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
    el: $('.intro__content .plain')[0],
    props: {
      // translateY: [20, 0, 'easeIn'],
      opacity: [0, 1, 'easeIn'],
      startScroll: $('#intro').offset().top - $(window).height() * 0.8,
      endScroll: $('#intro').offset().top - $(window).height() * 0.5,
      // targetElement: $('#kv2')[0]
    },
  });
  $('.intro__content strong, .intro__content .plain').each(function(){
    const _this = this;
    // console.log($(this).attr('class'))
    if($(this).hasClass('plain')){
      // controller.createElement({
      //   el: _this,
      //   props: {
      //     // translateY: [20, 0, 'easeIn'],
      //     opacity: [0, 1, 'easeIn'],
      //     startScroll: $('#intro').offset().top - $(window).height() * 0.8,
      //     endScroll: $('#intro').offset().top - $(window).height() * 0.5,
      //     // targetElement: $('#kv2')[0]
      //   },
      // });
    }else{
      // controller.createElement({
      //   el: _this,
      //   props: {
      //     // translateY: [20, 0, 'easeIn'],
      //     opacity: [0, 1, 'easeIn'],
    
      //     startScroll: $('#intro').offset().top - $(window).height() * 0.55,
      //     endScroll: $('#intro').offset().top - $(window).height() * 0.3,
      //     // targetElement: $('#kv2')[0]
      //   },
      // });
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
        $('.warn__anchor--5').offset().top -
          warnTopH() -
          $('.warn__main-title').offset().top +
          'px',
      ],
      startScroll:
        $('.warn').offset().top + parseInt($('.warn').css('padding-top')),
      endScroll: $('.warn__anchor--5').offset().top - warnTopH(),
    },
  });

  controller.createElement({
    el: $('.warn__block--1')[0],
    props: {
      translateY: [0, 100],
      opacity: [1, 0],
      startScroll: $('.warn__head').offset().top,
      // endScroll: $('.warn__anchor--1').offset().top + ($('.warn__block--1').height()) - warnTopH(),
      endScroll: $('.warn__anchor--2').offset().top - warnTopH(),
    },
  });
  controller.createElement({
    el: $('.warn__block--1')[0],
    props: {
      translateY: [0, 0],
      opacity: [0, 1],
      startScroll:
        $('.warn__head').offset().top - $('.warn__block--1').height(),
      endScroll: $('.warn__head').offset().top,
    },
  });

  controller.createElement({
    el: $('.warn__block--2')[0],
    props: {
      translateY: [0, 100],
      opacity: [1, 0],
      startScroll: $('.warn__anchor--2').offset().top - warnTopH(),
      endScroll: $('.warn__anchor--3').offset().top - warnTopH(),
    },
  });

  controller.createElement({
    el: $('.warn__block--2')[0],
    props: {
      translateY: [$('.warn__block--1').height() * -1 + 'px', '0px'],
      opacity: [0, 1],
      startScroll: $('.warn__head').offset().top,
      endScroll: $('.warn__anchor--2').offset().top - warnTopH(),
    },
  });

  controller.createElement({
    el: $('.warn__block--3')[0],
    props: {
      translateY: [0, 100],
      opacity: [1, 0],
      startScroll: $('.warn__anchor--3').offset().top - warnTopH(),
      endScroll: $('.warn__anchor--4').offset().top - warnTopH(),
    },
  });

  controller.createElement({
    el: $('.warn__block--3')[0],
    props: {
      translateY: [$('.warn__block--2').height() * -1 + 'px', '0px'],
      opacity: [0, 1],
      startScroll: $('.warn__anchor--2').offset().top - warnTopH(),
      endScroll: $('.warn__anchor--3').offset().top - warnTopH(),
    },
  });

  controller.createElement({
    el: $('.warn__block--4')[0],
    props: {
      translateY: [0, 100],
      opacity: [1, 0],
      startScroll: $('.warn__anchor--4').offset().top - warnTopH(),
      endScroll: $('.warn__anchor--5').offset().top - warnTopH(),
    },
  });

  controller.createElement({
    el: $('.warn__block--4')[0],
    props: {
      translateY: [$('.warn__block--3').height() * -1 + 'px', '0px'],
      opacity: [0, 1],
      startScroll: $('.warn__anchor--3').offset().top - warnTopH(),
      endScroll: $('.warn__anchor--4').offset().top - warnTopH(),
    },
  });

  controller.createElement({
    el: $('.warn__block--5')[0],
    props: {
      translateY: [$('.warn__block--4').height() * -1 + 'px', '0px'],
      opacity: [0, 1],
      startScroll: $('.warn__anchor--4').offset().top - warnTopH(),
      endScroll: $('.warn__anchor--5').offset().top - warnTopH(),
    },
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
      translateX: [100, 0],
      translateY: [-100, 0],
      opacity: [0, 1],
      startScroll: $('.area').offset().top,
      endScroll: $('.area').offset().top + $(window).height(),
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
      translateX: [100, 0],
      translateY: [-100, 0],
      opacity: [0, 1],
      startScroll: $('.area').offset().top + $(window).height(),
      endScroll: $('.area').offset().top + $(window).height() * 2,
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
      translateX: [100, 0],
      translateY: [-100, 0],
      opacity: [0, 1],
      startScroll: $('.area').offset().top + $(window).height() * 2,
      endScroll: $('.area').offset().top + $(window).height() * 3,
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
      speed: -20,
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
        endScroll: $(item).offset().top - $(window).height() * 0.2,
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

  // open/close report pdf popup
  $('.report__link').on('click', function (e) {
    e.preventDefault();
    const pdfUrl = $(this).attr('href');
    const pdfName = $(this).attr('title');
    $('.popup iframe').attr('src', pdfUrl);
    $('.popup iframe').attr(
      'title',
      `《${pdfName}》 Greenpeace 綠色和平 ｜香港辦公室`
    );
    $('.popup').fadeIn();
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

$(document).ready(function () {
  $(window).trigger('resize');

  $('.fixed-sider__btn').on('click', function (e) {
    e.preventDefault();
    const goto = $($(this).attr('href')).offset().top - 80;
    $('html, body').animate({ scrollTop: goto }, 500);
  });
});

$(window).on('load', function () {
  console.log('load');
  $(window).trigger('resize');
});
