require('../less/style-mb.less');
import $ from 'expose-loader?exposes=$,jQuery!jquery';
import './form.js';

$(document).ready(function () {
  // setting animation control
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


  // 螢幕（不包含上下欄）
  const { visualViewport } = window;
  const visualHeight = visualViewport.height;

  // 螢幕高度/寬度
  const winHeight = $(window).height();
  const winWidth = $(window).width();

  // 做出100svh的效果
  $('#main').css({ height: `${visualHeight}px` });
  $('#kv').css({ height: `${visualHeight}px` });

  // 讓橫向進場的速度保持一致
  const sliderDistance = visualHeight * 1.4;

  // 開始淡入
  const startToFadeIn = (visualHeight * 3) / 5;
  // 淡入距離
  const fadeInDistance = (startToFadeIn * 4) / 5;

  /* #region #kv */
  const kvHeight = $('#kv').height();
  /* #endregion */

  /* #region #kv2 */
  // 置中顯示
  const kv2Pos = (winHeight - $('#kv2').height()) / 2;
  const kv2Pt = parseInt($('#kv2').css('padding-top'));
  $('#kv2').css({ top: `${kv2Pos - kv2Pt}px` });
  // Blank總高度
  $('#kv2Blank').css({ height: `${visualHeight * 2}` });
  // 切3等份
  const kv2BlankTop = $('#kv2Blank').offset().top + $('#main').scrollTop();
  const kv2BlankSpace = $('#kv2Blank').height() / 2;
  const kv2BlankFirst = kv2BlankTop + kv2BlankSpace;
  // 淡入錨點
  const kv2BlankBlankMinusFirst = kv2BlankTop - startToFadeIn;
  /* #endregion */

  /* #region #threeArrow */
  const threeArrowTop = $('#threeArrow').offset().top + $('#main').scrollTop();
  const threeArrowHeight = $('#threeArrow').height();
  // 淡入錨點
  const threeArrowBlankMinusFirst = threeArrowTop - startToFadeIn;
  // 該區塊顯現總距離（開始到結束）
  const threeArrowTotal = threeArrowBlankMinusFirst + threeArrowHeight;
  /* #endregion */

  /* #region #future */
  // 置中顯示
  const futurePos = (winHeight - $('#future').height()) / 2;
  const futurePt = parseInt($('#future').css('padding-top'));
  $('#future').css({ top: `${futurePos - futurePt}px` });
  // Blank總高度
  $('#futureBlank').css({ height: `${visualHeight * 2}` });
  // 切3等份
  const futureBlankTop =
    $('#futureBlank').offset().top + $('#main').scrollTop();
  const futureBlankSpace = $('#futureBlank').height() / 2;
  const futureBlankFirst = futureBlankTop + futureBlankSpace;
  const futureBlankBottom = futureBlankTop + $('#futureBlank').height();
  // 淡入錨點
  const futureBlankBlankMinusFirst = futureBlankTop - startToFadeIn;
  /* #endregion */

  /* #region #numbers */
  // 置中顯示
  const numbersPos = (winHeight - $('#numbers').height()) / 2;
  $('#numbers').css({ top: `${numbersPos}px` });
  // 橫向進場距離計算
  const numbersSlider = 3.5 * sliderDistance;
  // Blank總高度
  $('#numbersBlank').css({
    height: `${numbersPos + $('#numbers').height() + numbersSlider}px`,
  });
  // 切4等份(每等份包含位移與顯示)
  const numbersBlankTop =
    $('#numbersBlank').offset().top + $('#main').scrollTop();
  const numbersBlankSpace = numbersSlider / 4;
  const numbersBlankSpaceHalf = numbersSlider / 8;
  const numbersBlankFirst = numbersBlankTop + numbersBlankSpace;
  const numbersBlankSecond = numbersBlankFirst + numbersBlankSpace;
  const numbersBlankThird = numbersBlankSecond + numbersBlankSpace;
  const numbersBlankTAnd1 = numbersBlankTop + numbersBlankSpaceHalf;
  const numbersBlank1And2 = numbersBlankFirst + numbersBlankSpaceHalf;
  const numbersBlank2And3 = numbersBlankSecond + numbersBlankSpaceHalf;
  // 淡入錨點
  const numbersBlankBlankMinusFirst = numbersBlankTop - startToFadeIn;
  /* #endregion */

  // anibox start
  const aniStart = $('#ani').offset().top + $('#main').scrollTop();

  /* #region #expert */
  // 置中顯示
  const expertPos = (winHeight - $('#expertInner').height()) / 2;
  const expertPt = parseInt($('#expertInner').css('padding-top'));
  $('#expertInner').css({ top: `${expertPos - expertPt}px` });
  // 橫向進場距離計算
  const expertSlider = 5.5 * sliderDistance;
  // Blank總高度
  $('#expertBlank').css({
    height: `${expertPos + $('#expert').height() + expertSlider}px`,
  });
  // 切4等份(每等份包含位移與顯示)
  const expertBlankTop =
    $('#expertBlank').offset().top +
    $('#main').scrollTop() +
    Math.abs(expertPos - expertPt);
  const expertBlankSpace = expertSlider / 6;
  const expertBlankSpaceHalf = expertSlider / 12;
  const expertBlankFirst = expertBlankTop + expertBlankSpace;
  const expertBlankSecond = expertBlankFirst + expertBlankSpace;
  const expertBlankThird = expertBlankSecond + expertBlankSpace;
  const expertBlankForth = expertBlankThird + expertBlankSpace;
  const expertBlankFifth = expertBlankForth + expertBlankSpace;
  const expertBlankTAnd1 = expertBlankTop + expertBlankSpaceHalf;
  const expertBlank1And2 = expertBlankFirst + expertBlankSpaceHalf;
  const expertBlank2And3 = expertBlankSecond + expertBlankSpaceHalf;
  const expertBlank3And4 = expertBlankThird + expertBlankSpaceHalf;
  const expertBlank4And5 = expertBlankForth + expertBlankSpaceHalf;
  // 淡入錨點
  const expertBlankBlankMinusFirst = expertBlankTop - startToFadeIn;
  /* #endregion */

  /* #region #mistake */
  // 橫向進場距離計算
  const mistakeSlider = 3.5 * sliderDistance;
  // Blank總高度
  $('#mistakeBlank').css({
    height: `${
      $('#mistakeInner').height() +
      parseInt($('#mistakeInner').css('padding-bottom')) +
      mistakeSlider
    }px`,
  });
  // 切4等份(每等份包含位移與顯示)
  const mistakeBlankTop =
    $('#mistakeBlank').offset().top + $('#main').scrollTop();
  const mistakeBlankSpace = mistakeSlider / 4;
  const mistakeBlankSpaceHalf = mistakeSlider / 8;
  const mistakeBlankFirst = mistakeBlankTop + mistakeBlankSpace;
  const mistakeBlankSecond = mistakeBlankFirst + mistakeBlankSpace;
  const mistakeBlankThird = mistakeBlankSecond + mistakeBlankSpace;
  const mistakeBlankTAnd1 = mistakeBlankTop + mistakeBlankSpaceHalf;
  const mistakeBlank1And2 = mistakeBlankFirst + mistakeBlankSpaceHalf;
  const mistakeBlank2And3 = mistakeBlankSecond + mistakeBlankSpaceHalf;
  // pin偏移值(用最大的)
  const pinTrans = winWidth - $('#pinBlue').offset().left;
  // 淡入錨點
  const mistakeBlankMinusFirst = mistakeBlankTop - startToFadeIn;
  /* #endregion */

  /* #region #islandQuestion */
  const islandQuestionBlankTop =
    $('#islandQuestion').offset().top + $('#main').scrollTop();
  // 淡入錨點
  const islandQuestionBlankMinusFirst = islandQuestionBlankTop - startToFadeIn;
  /* #endregion */

  /* #region #islandCard1 */
  const islandCard1BlankTop =
    $('#islandCard1').offset().top + $('#main').scrollTop();
  // 淡入錨點
  const islandCard1BlankMinusFirst = islandCard1BlankTop - startToFadeIn;
  /* #endregion */

  /* #region #islandCard1 */
  const islandCard2BlankTop =
    $('#islandCard2').offset().top + $('#main').scrollTop();
  // 淡入錨點
  const islandCard2BlankMinusFirst = islandCard2BlankTop - startToFadeIn;
  /* #endregion */

  /* #region #policy */
  // 置中顯示
  const policyPos = (winHeight - $('#policyInner').height()) / 2;
  $('#policyInner').css({ top: `${policyPos}px` });
  // 橫向進場距離計算
  const policySlider = 2.5 * sliderDistance;
  // Blank總高度
  $('#policyBlank').css({
    height: `${
      policyPos +
      $('#policyInner').height() +
      parseInt($('#policy').css('padding-bottom')) +
      policySlider
    }px`,
  });
  // 切4等份(每等份包含位移與顯示)
  const policyBlankTop =
    $('#policyBlank').offset().top + $('#main').scrollTop();
  const policyBlankSpace = policySlider / 3;
  const policyBlankSpaceHalf = policySlider / 6;
  const policyBlankFirst = policyBlankTop + policyBlankSpace;
  const policyBlankSecond = policyBlankFirst + policyBlankSpace;
  const policyBlankTAnd1 = policyBlankTop + policyBlankSpaceHalf;
  const policyBlank1And2 = policyBlankFirst + policyBlankSpaceHalf;
  // 淡入錨點
  const policyBlankMinusFirst = policyBlankTop - startToFadeIn;
  /* #endregion */

  /* #region #brownTitle */
  const brownTitleBlankTop =
    $('#brownTitle').offset().top + $('#main').scrollTop();
  // 淡入錨點
  const brownTitleBlankMinusFirst = brownTitleBlankTop - startToFadeIn;
  /* #endregion */

  /* #region #petition */
  const petitionBlankTop = $('#petition').offset().top + $('#main').scrollTop();
  // 淡入錨點
  const petitionBlankMinusFirst = petitionBlankTop - startToFadeIn;
  /* #endregion */

  /* #region #brownReport */
  const brownReportBlankTop =
    $('#brownReport').offset().top + $('#main').scrollTop();
  // 淡入錨點
  const brownReportBlankMinusFirst = brownReportBlankTop - startToFadeIn;
  /* #endregion */

  /* #region scroll event */
  $('#main').on('scroll', function () {
    // scrollbar位置
    const mainScrollTop = $(this).scrollTop();

    // 簡單淡入函式
    const simpleFadeIn = (target, AnchorOfStart, AnchorOfStop) => {
      if (mainScrollTop < AnchorOfStart) {
        $(target).css({ opacity: '0' });
      } else if (mainScrollTop < AnchorOfStop) {
        const ratio = (mainScrollTop - AnchorOfStart) / fadeInDistance;
        $(target).css({ opacity: ratio });
      } else if (mainScrollTop > AnchorOfStop) {
        $(target).css({ opacity: '1' });
      }
    };

    /* #region #kv */
    if (mainScrollTop == 0) {
      $('#bubble1,#bubble2').css({ transform: 'translateY(0px)' });
    } else if (mainScrollTop <= kvHeight) {
      const ratio = mainScrollTop / kvHeight;
      $('#bubble1,#bubble2').css({ transform: `translateY(-${ratio * 50}%)` });
    }
    /* #endregion */

    /* #region #kv2 */
    if (mainScrollTop < kv2BlankBlankMinusFirst) {
      $('#kv2First').css({ opacity: '0' });
      $('#kv2Second').css({ opacity: '0' });
    } else if (mainScrollTop > kv2BlankFirst) {
      $('#kv2First').css({ opacity: '1' });
      $('#kv2Second').css({ opacity: '1' });
    } else if (mainScrollTop > kv2BlankTop) {
      const ratio = (mainScrollTop - kv2BlankTop) / kv2BlankSpace;
      $('#kv2First').css({ opacity: '1' });
      $('#kv2Second').css({ opacity: ratio });
    } else if (mainScrollTop > kv2BlankBlankMinusFirst) {
      const ratio = (mainScrollTop - kv2BlankBlankMinusFirst) / kv2BlankSpace;
      $('#kv2First').css({ opacity: ratio });
      $('#kv2Second').css({ opacity: '0' });
    }
    /* #endregion */

    /* #region #threeArrow */
    if (mainScrollTop < threeArrowBlankMinusFirst) {
      $('#threeArrow').css({ opacity: '0' });
      $('#bubble3').css({ transform: 'translateY(0px)' });
    } else if (mainScrollTop > threeArrowBlankMinusFirst) {
      const fadeInRatio =
        (mainScrollTop - threeArrowBlankMinusFirst) / fadeInDistance;
      const bubbleRatio =
        (mainScrollTop - threeArrowBlankMinusFirst) / threeArrowTotal;
      $('#threeArrow').css({ opacity: fadeInRatio });
      $('#bubble3').css({ transform: `translateY(-${bubbleRatio * 50}%)` });
    }
    /* #endregion */

    /* #region #future */
    if (mainScrollTop < futureBlankBlankMinusFirst) {
      $('#futureFirst').css({ opacity: '0' });
      $('#futureSecond').css({ opacity: '0' });
    } else if (mainScrollTop > futureBlankFirst) {
      const ratio =
        (mainScrollTop - futureBlankFirst) /
        (futureBlankBottom - futureBlankFirst);
      $('#futureFirst').css({ opacity: '1' });
      $('#futureSecond').css({ opacity: '1' });
      $('#bubble4').css({ transform: `translateY(-${ratio * 50}%)` });
    } else if (mainScrollTop > futureBlankTop) {
      const ratio = (mainScrollTop - futureBlankTop) / futureBlankSpace;
      $('#futureFirst').css({ opacity: '1' });
      $('#futureSecond').css({ opacity: ratio });
    } else if (mainScrollTop > futureBlankBlankMinusFirst) {
      const ratio =
        (mainScrollTop - futureBlankBlankMinusFirst) / futureBlankSpace;
      $('#futureFirst').css({ opacity: ratio });
      $('#futureSecond').css({ opacity: '0' });
      $('#bubble4').css({ transform: 'translateY(0px)' });
    }
    /* #endregion */

    /* #region #numbers */
    if (mainScrollTop < numbersBlankBlankMinusFirst) {
      $('#numbers').css({ transform: 'translateX(0)' });
      $('#numbersFirst').css({ opacity: '0' });
      $('#numbersSecond,#numbersThird,#numbersForth').css({ opacity: '0' });
    } else if (mainScrollTop < numbersBlankTop) {
      const ratio =
        (mainScrollTop - numbersBlankBlankMinusFirst) / fadeInDistance;
      $('#numbersFirst').css({ opacity: ratio });
    } else if (mainScrollTop > numbersBlankThird) {
      $('#numbers').css({ transform: 'translateX(-300%)' });
      $('#numbersForth').css({ opacity: '1' });
      $('#numbersFirst,#numbersSecond,#numbersThird').css({ opacity: '0' });
    } else if (mainScrollTop > numbersBlank2And3) {
      const ratio = (mainScrollTop - numbersBlank2And3) / numbersBlankSpaceHalf;
      $('#numbers').css({ transform: `translateX(-${200 + ratio * 100}%)` });
      $('#numbersThird').css({ opacity: 1 - ratio });
      $('#numbersForth').css({ opacity: ratio });
      $('#numbersFirst,#numbersSecond').css({ opacity: '0' });
    } else if (mainScrollTop > numbersBlankSecond) {
      $('#numbers').css({ transform: `translateX(-200%)` });
      $('#numbersThird').css({ opacity: '1' });
      $('#numbersFirst,#numbersSecond,#numbersForth').css({ opacity: '0' });
    } else if (mainScrollTop > numbersBlank1And2) {
      const ratio = (mainScrollTop - numbersBlank1And2) / numbersBlankSpaceHalf;
      $('#numbers').css({ transform: `translateX(-${100 + ratio * 100}%)` });
      $('#numbersSecond').css({ opacity: 1 - ratio });
      $('#numbersThird').css({ opacity: ratio });
      $('#numbersFirst,#numbersForth').css({ opacity: '0' });
    } else if (mainScrollTop > numbersBlankFirst) {
      $('#numbers').css({ transform: `translateX(-100%)` });
      $('#numbersSecond').css({ opacity: '1' });
      $('#numbersFirst,#numbersThird,#numbersForth').css({ opacity: '0' });
    } else if (mainScrollTop > numbersBlankTAnd1) {
      const ratio = (mainScrollTop - numbersBlankTAnd1) / numbersBlankSpaceHalf;
      $('#numbers').css({ transform: `translateX(-${ratio * 100}%)` });
      $('#numbersFirst').css({ opacity: 1 - ratio });
      $('#numbersSecond').css({ opacity: ratio });
      $('#numbersThird,#numbersForth').css({ opacity: '0' });
    } else if (mainScrollTop > numbersBlankTop) {
      $('#numbers').css({ transform: `translateX(0)` });
      $('#numbersFirst').css({ opacity: '1' });
      $('#numbersSecond,#numbersThird,#numbersForth').css({ opacity: '0' });
    }
    /* #endregion */
    console.log(mainScrollTop, aniStart)
    /* ＃ani start */
    const aniBlockLength = $('#ani').height();
    if (mainScrollTop >= aniStart && mainScrollTop <= aniStart + $('#ani').height()){

      const scrollTop = mainScrollTop - aniStart;
      const maxScrollTop = aniBlockLength;
      const scrollFraction = scrollTop / maxScrollTop;
      // console.log(mainScrollTop,$('#ani').offset().top)
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(scrollFraction * frameCount)
      );
      console.log(frameIndex,scrollFraction)
      sprite.setFrame(frameIndex)
    }

    /* #ani end */

    /* #region #expert */
    if (mainScrollTop < expertBlankBlankMinusFirst) {
      $('#expert').css({ transform: 'translateX(0)' });
      $('#crisisInner,#expertFirst').css({ opacity: '0' });
      $('#expertSecond,#expertThird,#expertForth,#expertFifth').css({
        opacity: '0',
      });
    } else if (mainScrollTop < expertBlankTop) {
      const ratio =
        (mainScrollTop - expertBlankBlankMinusFirst) / fadeInDistance;
      $('#crisisInner,#expertFirst').css({ opacity: ratio });
    } else if (mainScrollTop > expertBlankFifth) {
      $('#expert').css({ transform: 'translateX(-500%)' });
      $('#expertSixth').css({ opacity: '1' });
      $(
        '#expertFirst,#expertSecond,#expertThird,#expertForth,#expertFifth'
      ).css({
        opacity: '0',
      });
    } else if (mainScrollTop > expertBlank4And5) {
      const ratio = (mainScrollTop - expertBlank4And5) / expertBlankSpaceHalf;
      $('#expert').css({ transform: `translateX(-${400 + ratio * 100}%)` });
      $('#expertFifth').css({ opacity: 1 - ratio });
      $('#expertSixth').css({ opacity: ratio });
      $('#expertFirst,#expertSecond,#expertThird').css({ opacity: '0' });
    } else if (mainScrollTop > expertBlankForth) {
      $('#expert').css({ transform: 'translateX(-400%)' });
      $('#expertFifth').css({ opacity: '1' });
      $(
        '#expertFirst,#expertSecond,#expertThird,#expertForth,#expertSixth'
      ).css({
        opacity: '0',
      });
    } else if (mainScrollTop > expertBlank3And4) {
      const ratio = (mainScrollTop - expertBlank3And4) / expertBlankSpaceHalf;
      $('#expert').css({ transform: `translateX(-${300 + ratio * 100}%)` });
      $('#expertForth').css({ opacity: 1 - ratio });
      $('#expertFifth').css({ opacity: ratio });
      $('#expertFirst,#expertSecond,#expertThird,#expertSixth').css({
        opacity: '0',
      });
    } else if (mainScrollTop > expertBlankThird) {
      $('#expert').css({ transform: 'translateX(-300%)' });
      $('#expertForth').css({ opacity: '1' });
      $(
        '#expertFirst,#expertSecond,#expertThird,#expertFifth,#expertSixth'
      ).css({
        opacity: '0',
      });
    } else if (mainScrollTop > expertBlank2And3) {
      const ratio = (mainScrollTop - expertBlank2And3) / expertBlankSpaceHalf;
      $('#expert').css({ transform: `translateX(-${200 + ratio * 100}%)` });
      $('#expertThird').css({ opacity: 1 - ratio });
      $('#expertForth').css({ opacity: ratio });
      $('#expertFirst,#expertSecond,#expertFifth,#expertSixth').css({
        opacity: '0',
      });
    } else if (mainScrollTop > expertBlankSecond) {
      $('#expert').css({ transform: `translateX(-200%)` });
      $('#expertThird').css({ opacity: '1' });
      $(
        '#expertFirst,#expertSecond,#expertForth,#expertFifth,#expertSixth'
      ).css({
        opacity: '0',
      });
    } else if (mainScrollTop > expertBlank1And2) {
      const ratio = (mainScrollTop - expertBlank1And2) / expertBlankSpaceHalf;
      $('#expert').css({ transform: `translateX(-${100 + ratio * 100}%)` });
      $('#expertSecond').css({ opacity: 1 - ratio });
      $('#expertThird').css({ opacity: ratio });
      $('#expertFirst,#expertForth,#expertFifth,#expertSixth').css({
        opacity: '0',
      });
    } else if (mainScrollTop > expertBlankFirst) {
      $('#expert').css({ transform: `translateX(-100%)` });
      $('#expertSecond').css({ opacity: '1' });
      $('#expertFirst,#expertThird,#expertForth,#expertFifth,#expertSixth').css(
        {
          opacity: '0',
        }
      );
    } else if (mainScrollTop > expertBlankTAnd1) {
      const ratio = (mainScrollTop - expertBlankTAnd1) / expertBlankSpaceHalf;
      $('#expert').css({ transform: `translateX(-${ratio * 100}%)` });
      $('#expertFirst').css({ opacity: 1 - ratio });
      $('#expertSecond').css({ opacity: ratio });
      $('#expertThird,#expertForth,#expertFifth,#expertSixth').css({
        opacity: '0',
      });
    } else if (mainScrollTop > expertBlankTop) {
      $('#expert').css({ transform: `translateX(0)` });
      $('#crisisInner,#expertFirst').css({ opacity: '1' });
      $(
        '#expertSecond,#expertThird,#expertForth,#expertFifth,#expertSixth'
      ).css({
        opacity: '0',
      });
    }
    /* #endregion */

    /* #region #mistake */
    if (mainScrollTop < mistakeBlankMinusFirst) {
      $('#mistake').css({ transform: 'translateX(0)' });
      $('#mistakeMap,#mistakeFirst').css({ opacity: '0' });
      $('#mistakeSecond,#mistakeThird,#mistakeForth').css({ opacity: '0' });
      // pin
      $('#pinGreen,#pinBlue,#pinPurple').css({
        transform: `translate(${pinTrans}px,-${pinTrans}px)`,
      });
    }
    if (mainScrollTop < mistakeBlankTop) {
      const ratio = (mainScrollTop - mistakeBlankMinusFirst) / fadeInDistance;
      $('#mistakeMap,#mistakeFirst').css({ opacity: ratio });
    } else if (mainScrollTop > mistakeBlankThird) {
      $('#mistake').css({ transform: 'translateX(-300%)' });
      $('#mistakeForth').css({ opacity: '1' });
      $('#mistakeFirst,#mistakeSecond,#mistakeThird').css({ opacity: '0' });
      // pin
      $('#pinGreen,#pinBlue,#pinPurple').css({
        transform: `translate(0px,0px)`,
      });
    } else if (mainScrollTop > mistakeBlank2And3) {
      const ratio = (mainScrollTop - mistakeBlank2And3) / mistakeBlankSpaceHalf;
      const pinRatio = 1 - ratio;
      $('#mistake').css({ transform: `translateX(-${200 + ratio * 100}%)` });
      $('#mistakeThird').css({ opacity: 1 - ratio });
      $('#mistakeForth').css({ opacity: ratio });
      $('#mistakeFirst,#mistakeSecond').css({ opacity: '0' });
      // pin
      $('#pinGreen,#pinBlue').css({
        transform: `translate(0px,0px)`,
      });
      $('#pinPurple').css({
        transform: `translate(${pinTrans * pinRatio}px,-${
          pinTrans * pinRatio
        }px)`,
      });
    } else if (mainScrollTop > mistakeBlankSecond) {
      $('#mistake').css({ transform: `translateX(-200%)` });
      $('#mistakeThird').css({ opacity: '1' });
      $('#mistakeFirst,#mistakeSecond,#mistakeForth').css({ opacity: '0' });
      // pin
      $('#pinGreen,#pinBlue').css({
        transform: `translate(0px,0px)`,
      });
      $('#pinPurple').css({
        transform: `translate(${pinTrans}px,-${pinTrans}px)`,
      });
    } else if (mainScrollTop > mistakeBlank1And2) {
      const ratio = (mainScrollTop - mistakeBlank1And2) / mistakeBlankSpaceHalf;
      const pinRatio = 1 - ratio;
      $('#mistake').css({ transform: `translateX(-${100 + ratio * 100}%)` });
      $('#mistakeSecond').css({ opacity: 1 - ratio });
      $('#mistakeThird').css({ opacity: ratio });
      $('#mistakeFirst,#mistakeForth').css({ opacity: '0' });
      // pin
      $('#pinGreen').css({
        transform: `translate(0px,0px)`,
      });
      $('#pinBlue').css({
        transform: `translate(${pinTrans * pinRatio}px,-${
          pinTrans * pinRatio
        }px)`,
      });
      $('#pinPurple').css({
        transform: `translate(${pinTrans}px,-${pinTrans}px)`,
      });
    } else if (mainScrollTop > mistakeBlankFirst) {
      $('#mistake').css({ transform: `translateX(-100%)` });
      $('#mistakeSecond').css({ opacity: '1' });
      $('#mistakeFirst,#mistakeThird,#mistakeForth').css({ opacity: '0' });
      // pin
      $('#pinGreen').css({
        transform: `translate(0px,0px)`,
      });
      $('#pinBlue,#pinPurple').css({
        transform: `translate(${pinTrans}px,-${pinTrans}px)`,
      });
    } else if (mainScrollTop > mistakeBlankTAnd1) {
      const ratio = (mainScrollTop - mistakeBlankTAnd1) / mistakeBlankSpaceHalf;
      const pinRatio = 1 - ratio;
      $('#mistake').css({ transform: `translateX(-${ratio * 100}%)` });
      $('#mistakeFirst').css({ opacity: 1 - ratio });
      $('#mistakeSecond').css({ opacity: ratio });
      $('#mistakeThird,#mistakeForth').css({ opacity: '0' });
      // pin
      $('#pinGreen').css({
        transform: `translate(${pinTrans * pinRatio}px,-${
          pinTrans * pinRatio
        }px)`,
      });
      $('#pinBlue,#pinPurple').css({
        transform: `translate(${pinTrans}px,-${pinTrans}px)`,
      });
    } else if (mainScrollTop > mistakeBlankTop) {
      $('#mistake').css({ transform: `translateX(0)` });
      $('#mistakeMap,#mistakeFirst').css({ opacity: '1' });
      $('#mistakeSecond,#mistakeThird,#mistakeForth').css({ opacity: '0' });
      // pin
      $('#pinGreen,#pinBlue,#pinPurple').css({
        transform: `translate(${pinTrans}px,-${pinTrans}px)`,
      });
    }
    /* #endregion */

    /* #region #islandQuestion */
    simpleFadeIn(
      '#islandQuestion',
      islandQuestionBlankMinusFirst,
      islandQuestionBlankTop
    );
    /* #endregion */

    /* #region #islandCard1 */
    simpleFadeIn(
      '#islandCard1',
      islandCard1BlankMinusFirst,
      islandCard1BlankTop
    );
    /* #endregion */

    /* #region #islandCard2 */
    simpleFadeIn(
      '#islandCard2',
      islandCard2BlankMinusFirst,
      islandCard2BlankTop
    );
    /* #endregion */

    /* #region #policy */
    if (mainScrollTop < policyBlankMinusFirst) {
      $('#policy').css({ transform: 'translateX(0)' });
      $('#policyTitle,#policyHighlight,#policyFirst').css({ opacity: '0' });
      $('#policySecond').css({
        opacity: '0',
      });
    } else if (mainScrollTop < policyBlankTop) {
      const ratio = (mainScrollTop - policyBlankMinusFirst) / fadeInDistance;
      $('#policyTitle,#policyHighlight,#policyFirst').css({ opacity: ratio });
    } else if (mainScrollTop > policyBlankSecond) {
      $('#policy').css({ transform: 'translateX(-200%)' });
      $('#policyThird').css({ opacity: '1' });
      $('#policyFirst,#policySecond').css({
        opacity: '0',
      });
    } else if (mainScrollTop > policyBlank1And2) {
      const ratio = (mainScrollTop - policyBlank1And2) / policyBlankSpaceHalf;
      $('#policy').css({ transform: `translateX(-${100 + ratio * 100}%)` });
      $('#policySecond').css({ opacity: 1 - ratio });
      $('#policyThird').css({ opacity: ratio });
      $('#policyFirst').css({ opacity: '0' });
    } else if (mainScrollTop > policyBlankFirst) {
      $('#policy').css({ transform: 'translateX(-100%)' });
      $('#policySecond').css({ opacity: '1' });
      $('#policyFirst,#policyThird').css({
        opacity: '0',
      });
    } else if (mainScrollTop > policyBlankTAnd1) {
      const ratio = (mainScrollTop - policyBlankTAnd1) / policyBlankSpaceHalf;
      $('#policy').css({ transform: `translateX(-${ratio * 100}%)` });
      $('#policyFirst').css({ opacity: 1 - ratio });
      $('#policySecond').css({ opacity: ratio });
      $('#policyThird').css({ opacity: '0' });
    } else if (mainScrollTop > policyBlankTop) {
      $('#policy').css({ transform: `translateX(0)` });
      $('#policyTitle,#policyHighlight,#policyFirst').css({ opacity: '1' });
      $('#policySecond,#policyThird').css({
        opacity: '0',
      });
    }
    /* #endregion */

    /* #region #brownTitle */
    simpleFadeIn('#brownTitle', brownTitleBlankMinusFirst, brownTitleBlankTop);
    /* #endregion */

    /* #region #petition */
    simpleFadeIn('#petition', petitionBlankMinusFirst, petitionBlankTop);
    /* #endregion */

    /* #region #brownReport*/
    simpleFadeIn(
      '#brownReport',
      brownReportBlankMinusFirst,
      brownReportBlankTop
    );
    /* #endregion */
  });
  /* #endregion */

  /* #region popup */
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
  $('.popup__link').on('click', function(e){
    e.preventDefault();
    const goto = $($(this).attr('href')).offset().top + $('#main').scrollTop() - 60;
    $('.popup').fadeOut(function(){
      $('#main').animate({ scrollTop: goto }, 500);
    });
  });
  /* #endregion */

  /* #region kvCTA */
  $('.kv-sub__cta-btn').on('click', function (e) {
    e.preventDefault();
    const goto = $($(this).attr('href')).offset().top + $('#main').scrollTop();
    $('#main').animate({ scrollTop: goto }, 500);
  });
  /* #endregion */

  // show asiapay result
  if (window.location.href.includes('AsiaPayResult')) {
    $('#main').animate(
      { scrollTop: $('#petition').offset().top + $('#main').scrollTop() },
      300
    );
  }

  /* #region generate birthYear options */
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
  /* #endregion */
});
