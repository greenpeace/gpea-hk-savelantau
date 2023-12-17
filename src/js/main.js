import { ParallaxController } from 'parallax-controller';
import $ from 'expose-loader?exposes=$,jQuery!jquery';

const controller = ParallaxController.init({
  scrollAxis: 'vertical',
  // scrollContainer: document.getElementById('main')
});

document.querySelectorAll('.kv .bubble').forEach((el, key) => {
  controller.createElement({
    el: el,
    props: {
      translateY: ['0vh', 60 * (1 + key / 10) + 'vh'],
      opacity: [1, 0],
      targetElement: document.querySelector('#kv2'),
    },
  });
});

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

// controller.createElement({
//   el: document.querySelector('.bubble--5'),
//   props: {
//     translateY: [$('.intro').height()+'px', '0px'],
//     startScroll: $('#intro').offset().top - $(window).height() ,
//     endScroll: $('#intro').offset().top
//   },

// })

controller.createElement({
  el: document.querySelector('.intro__content'),
  props: {
    translateY: [20, 0],
    opacity: [0, 1],
    startScroll: $('#intro').offset().top - $(window).height(),
    endScroll: $('#intro').offset().top - $(window).height() * 0.3,
    // targetElement: $('#kv2')[0]
  },
});

let warnTopH = () => {
  return $('.warn__head').outerHeight();
};
controller.createElement({
  el: $('.warn__head')[0],
  props: {
    translateY: [
      '0px',
      $('.warn__anchor--3').offset().top -
        warnTopH() -
        $('.warn__main-title').offset().top +
        'px',
    ],
    startScroll: $('.warn__head').offset().top,
    endScroll: $('.warn__anchor--3').offset().top - warnTopH(),
    onEnter: function () {
      console.log('in', warnTopH());
    },
    onExit: function () {
      console.log('out');
    },
  },
});

controller.createElement({
  el: $('.warn__block--1')[0],
  props: {
    translateY: [0, 100],
    opacity: [1, 0],
    startScroll: $('.warn__head').offset().top,
    endScroll:
      $('.warn__anchor--1').offset().top +
      $('.warn__block--1').height() -
      warnTopH(),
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
    translateY: [$('.warn__block--2').height() * -1 + 'px', '0px'],
    opacity: [0, 1],
    startScroll: $('.warn__anchor--2').offset().top - warnTopH(),
    endScroll: $('.warn__anchor--3').offset().top - warnTopH(),
  },
});

controller.createElement({
  el: $('.warn__mountain')[0],
  props: {
    translateY: ['0px', warnTopH() + 'px'],
    opacity: [1, 0, 'easeInOut'],
    startScroll: $('.island').offset().top - $(window).height(),
    endScroll: $('.island').offset().top - $(window).height() + warnTopH(),

    onProgressChange: function (progress) {
      console.log(progress);
    },
  },
});
