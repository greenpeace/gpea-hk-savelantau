require('../less/style-mb.less');
import $ from 'expose-loader?exposes=$,jQuery!jquery';

$(document).ready(function () {
  // 螢幕（不包含上下欄）
  const { visualViewport } = window;
  const visualHeight = visualViewport.height;

  // 螢幕高度/寬度
  const winHeight = $(window).height();
  const winWidth = $(window).width();

  // 做出100svh的效果
  $('#kv').css({ height: `${visualHeight}px` });

  // 讓橫向進場的速度保持一致
  const sliderDistance = visualHeight * 2;

  /* #region kvCTA */
  const kvCTAHeight = $('#kvCTA').height();
  $('#kvOccupy').css({ height: `${kvCTAHeight}px` });
  const kvOccupyTop = $('#kvOccupy').offset().top;
  const kvCTAAnchor = kvOccupyTop + kvCTAHeight + 16 - winHeight;
  /* #endregion */

  /* #region #future */
  // 置中顯示
  const futurePos = (winHeight - $('#future').height()) / 2;
  const futurePt = parseInt($('#future').css('padding-top'));
  $('#future').css({ top: `${futurePos - futurePt}px` });
  // Blank總高度
  $('#futureBlank').css({ height: `${visualHeight * 4}` });
  // 切3等份
  const futureBlankTop = $('#futureBlank').offset().top;
  const futureBlankSpace = $('#futureBlank').height() / 3;
  const futureBlankFirst = futureBlankTop + futureBlankSpace;
  const futureBlankSecond = futureBlankFirst + futureBlankSpace;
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
  const numbersBlankTop = $('#numbersBlank').offset().top;
  const numbersBlankSpace = numbersSlider / 4;
  const numbersBlankSpaceHalf = numbersSlider / 8;
  const numbersBlankFirst = numbersBlankTop + numbersBlankSpace;
  const numbersBlankSecond = numbersBlankFirst + numbersBlankSpace;
  const numbersBlankThird = numbersBlankSecond + numbersBlankSpace;
  const numbersBlankTAnd1 = numbersBlankTop + numbersBlankSpaceHalf;
  const numbersBlank1And2 = numbersBlankFirst + numbersBlankSpaceHalf;
  const numbersBlank2And3 = numbersBlankSecond + numbersBlankSpaceHalf;
  /* #endregion */

  /* #region #expert */
  // 置中顯示
  const expertPos = (winHeight - $('#expert').height()) / 2;
  const expertPt = parseInt($('#expertInner').css('padding-top'));
  $('#expertInner').css({ top: `${expertPos - expertPt}px` });
  // 橫向進場距離計算
  const expertSlider = 4.5 * sliderDistance;
  // Blank總高度
  $('#expertBlank').css({
    height: `${expertPos + $('#expert').height() + expertSlider}px`,
  });
  // 切4等份(每等份包含位移與顯示)
  const expertBlankTop =
    $('#expertBlank').offset().top + Math.abs(expertPos - expertPt);
  const expertBlankSpace = expertSlider / 5;
  const expertBlankSpaceHalf = expertSlider / 10;
  const expertBlankFirst = expertBlankTop + expertBlankSpace;
  const expertBlankSecond = expertBlankFirst + expertBlankSpace;
  const expertBlankThird = expertBlankSecond + expertBlankSpace;
  const expertBlankForth = expertBlankThird + expertBlankSpace;
  const expertBlankTAnd1 = expertBlankTop + expertBlankSpaceHalf;
  const expertBlank1And2 = expertBlankFirst + expertBlankSpaceHalf;
  const expertBlank2And3 = expertBlankSecond + expertBlankSpaceHalf;
  const expertBlank3And4 = expertBlankThird + expertBlankSpaceHalf;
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
  const mistakeBlankTop = $('#mistakeBlank').offset().top;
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
  /* #endregion */

  /* #region #policy */
  // 置中顯示
  const policyPos = (winHeight - $('#policy').height()) / 2;
  $('#policy').css({ top: `${policyPos}px` });
  // 橫向進場距離計算
  const policySlider = 2.5 * sliderDistance;
  // Blank總高度
  $('#policyBlank').css({
    height: `${
      policyPos +
      $('#policy').height() +
      parseInt($('#policy').css('padding-bottom')) +
      policySlider
    }px`,
  });
  // 切4等份(每等份包含位移與顯示)
  const policyBlankTop = $('#policyBlank').offset().top;
  const policyBlankSpace = policySlider / 3;
  const policyBlankSpaceHalf = policySlider / 6;
  const policyBlankFirst = policyBlankTop + policyBlankSpace;
  const policyBlankSecond = policyBlankFirst + policyBlankSpace;
  const policyBlankTAnd1 = policyBlankTop + policyBlankSpaceHalf;
  const policyBlank1And2 = policyBlankFirst + policyBlankSpaceHalf;
  /* #endregion */

  /* #region scroll event */
  $(window).on('scroll', function () {
    // scrollbar位置
    const winScrollTop = $(window).scrollTop();

    /* #region kvCTA */
    if (winScrollTop >= kvCTAAnchor) {
      $('#kvCTA').css({ position: 'fixed', bottom: '16px' });
    } else {
      console.log(kvCTAAnchor);
      $('#kvCTA').css({ position: 'relative', bottom: '0px' });
    }
    /* #endregion */

    /* #region #future */
    if (winScrollTop < futureBlankTop) {
      $('#futureFirst').css({ opacity: '0' });
      $('#futureSecond').css({ opacity: '0' });
    } else if (winScrollTop > futureBlankSecond) {
      $('#futureFirst').css({ opacity: '1' });
      $('#futureSecond').css({ opacity: '1' });
    } else if (winScrollTop > futureBlankFirst) {
      const ratio = (winScrollTop - futureBlankFirst) / futureBlankSpace;
      $('#futureFirst').css({ opacity: '1' });
      $('#futureSecond').css({ opacity: ratio });
    } else if (winScrollTop > futureBlankTop) {
      const ratio = (winScrollTop - futureBlankTop) / futureBlankSpace;
      $('#futureFirst').css({ opacity: ratio });
      $('#futureSecond').css({ opacity: '0' });
    }
    /* #endregion */

    /* #region #numbers */
    if (winScrollTop < numbersBlankTop) {
      $('#numbers').css({ transform: 'translateX(0)' });
      $('#numbersFirst').css({ opacity: '1' });
      $('#numbersSecond,#numbersThird,#numbersForth').css({ opacity: '0' });
    } else if (winScrollTop > numbersBlankThird) {
      $('#numbers').css({ transform: 'translateX(-300%)' });
      $('#numbersForth').css({ opacity: '1' });
      $('#numbersFirst,#numbersSecond,#numbersThird').css({ opacity: '0' });
    } else if (winScrollTop > numbersBlank2And3) {
      const ratio = (winScrollTop - numbersBlank2And3) / numbersBlankSpaceHalf;
      $('#numbers').css({ transform: `translateX(-${200 + ratio * 100}%)` });
      $('#numbersThird').css({ opacity: 1 - ratio });
      $('#numbersForth').css({ opacity: ratio });
      $('#numbersFirst,#numbersSecond').css({ opacity: '0' });
    } else if (winScrollTop > numbersBlankSecond) {
      $('#numbers').css({ transform: `translateX(-200%)` });
      $('#numbersThird').css({ opacity: '1' });
      $('#numbersFirst,#numbersSecond,#numbersForth').css({ opacity: '0' });
    } else if (winScrollTop > numbersBlank1And2) {
      const ratio = (winScrollTop - numbersBlank1And2) / numbersBlankSpaceHalf;
      $('#numbers').css({ transform: `translateX(-${100 + ratio * 100}%)` });
      $('#numbersSecond').css({ opacity: 1 - ratio });
      $('#numbersThird').css({ opacity: ratio });
      $('#numbersFirst,#numbersForth').css({ opacity: '0' });
    } else if (winScrollTop > numbersBlankFirst) {
      $('#numbers').css({ transform: `translateX(-100%)` });
      $('#numbersSecond').css({ opacity: '1' });
      $('#numbersFirst,#numbersThird,#numbersForth').css({ opacity: '0' });
    } else if (winScrollTop > numbersBlankTAnd1) {
      const ratio = (winScrollTop - numbersBlankTAnd1) / numbersBlankSpaceHalf;
      $('#numbers').css({ transform: `translateX(-${ratio * 100}%)` });
      $('#numbersFirst').css({ opacity: 1 - ratio });
      $('#numbersSecond').css({ opacity: ratio });
      $('#numbersThird,#numbersForth').css({ opacity: '0' });
    } else if (winScrollTop > numbersBlankTop) {
      $('#numbers').css({ transform: `translateX(0)` });
      $('#numbersFirst').css({ opacity: '1' });
      $('#numbersSecond,#numbersThird,#numbersForth').css({ opacity: '0' });
    }
    /* #endregion */

    /* #region #expert */
    if (winScrollTop < expertBlankTop) {
      $('#expert').css({ transform: 'translateX(0)' });
      $('#expertFirst').css({ opacity: '1' });
      $('#expertSecond,#expertThird,#expertForth,#expertFifth').css({
        opacity: '0',
      });
    } else if (winScrollTop > expertBlankForth) {
      $('#expert').css({ transform: 'translateX(-400%)' });
      $('#expertFifth').css({ opacity: '1' });
      $('#expertFirst,#expertSecond,#expertThird,#expertForth').css({
        opacity: '0',
      });
    } else if (winScrollTop > expertBlank3And4) {
      const ratio = (winScrollTop - expertBlank3And4) / expertBlankSpaceHalf;
      $('#expert').css({ transform: `translateX(-${300 + ratio * 100}%)` });
      $('#expertForth').css({ opacity: 1 - ratio });
      $('#expertFifth').css({ opacity: ratio });
      $('#expertFirst,#expertSecond,#expertThird').css({ opacity: '0' });
    } else if (winScrollTop > expertBlankThird) {
      $('#expert').css({ transform: 'translateX(-300%)' });
      $('#expertForth').css({ opacity: '1' });
      $('#expertFirst,#expertSecond,#expertThird,#expertFifth').css({
        opacity: '0',
      });
    } else if (winScrollTop > expertBlank2And3) {
      const ratio = (winScrollTop - expertBlank2And3) / expertBlankSpaceHalf;
      $('#expert').css({ transform: `translateX(-${200 + ratio * 100}%)` });
      $('#expertThird').css({ opacity: 1 - ratio });
      $('#expertForth').css({ opacity: ratio });
      $('#expertFirst,#expertSecond,#expertFifth').css({ opacity: '0' });
    } else if (winScrollTop > expertBlankSecond) {
      $('#expert').css({ transform: `translateX(-200%)` });
      $('#expertThird').css({ opacity: '1' });
      $('#expertFirst,#expertSecond,#expertForth,#expertFifth').css({
        opacity: '0',
      });
    } else if (winScrollTop > expertBlank1And2) {
      const ratio = (winScrollTop - expertBlank1And2) / expertBlankSpaceHalf;
      $('#expert').css({ transform: `translateX(-${100 + ratio * 100}%)` });
      $('#expertSecond').css({ opacity: 1 - ratio });
      $('#expertThird').css({ opacity: ratio });
      $('#expertFirst,#expertForth,#expertFifth').css({ opacity: '0' });
    } else if (winScrollTop > expertBlankFirst) {
      $('#expert').css({ transform: `translateX(-100%)` });
      $('#expertSecond').css({ opacity: '1' });
      $('#expertFirst,#expertThird,#expertForth,#expertFifth').css({
        opacity: '0',
      });
    } else if (winScrollTop > expertBlankTAnd1) {
      const ratio = (winScrollTop - expertBlankTAnd1) / expertBlankSpaceHalf;
      $('#expert').css({ transform: `translateX(-${ratio * 100}%)` });
      $('#expertFirst').css({ opacity: 1 - ratio });
      $('#expertSecond').css({ opacity: ratio });
      $('#expertThird,#expertForth,#expertFifth').css({ opacity: '0' });
    } else if (winScrollTop > expertBlankTop) {
      $('#expert').css({ transform: `translateX(0)` });
      $('#expertFirst').css({ opacity: '1' });
      $('#expertSecond,#expertThird,#expertForth,#expertFifth').css({
        opacity: '0',
      });
    }
    /* #endregion */

    /* #region #mistake */
    if (winScrollTop < mistakeBlankTop) {
      $('#mistake').css({ transform: 'translateX(0)' });
      $('#mistakeFirst').css({ opacity: '1' });
      $('#mistakeSecond,#mistakeThird,#mistakeForth').css({ opacity: '0' });
      // pin
      $('#pinGreen,#pinBlue,#pinPurple').css({
        transform: `translate(${pinTrans}px,-${pinTrans}px)`,
      });
    } else if (winScrollTop > mistakeBlankThird) {
      $('#mistake').css({ transform: 'translateX(-300%)' });
      $('#mistakeForth').css({ opacity: '1' });
      $('#mistakeFirst,#mistakeSecond,#mistakeThird').css({ opacity: '0' });
      // pin
      $('#pinGreen,#pinBlue,#pinPurple').css({
        transform: `translate(0px,0px)`,
      });
    } else if (winScrollTop > mistakeBlank2And3) {
      const ratio = (winScrollTop - mistakeBlank2And3) / mistakeBlankSpaceHalf;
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
    } else if (winScrollTop > mistakeBlankSecond) {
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
    } else if (winScrollTop > mistakeBlank1And2) {
      const ratio = (winScrollTop - mistakeBlank1And2) / mistakeBlankSpaceHalf;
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
    } else if (winScrollTop > mistakeBlankFirst) {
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
    } else if (winScrollTop > mistakeBlankTAnd1) {
      const ratio = (winScrollTop - mistakeBlankTAnd1) / mistakeBlankSpaceHalf;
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
    } else if (winScrollTop > mistakeBlankTop) {
      $('#mistake').css({ transform: `translateX(0)` });
      $('#mistakeFirst').css({ opacity: '1' });
      $('#mistakeSecond,#mistakeThird,#mistakeForth').css({ opacity: '0' });
      // pin
      $('#pinGreen,#pinBlue,#pinPurple').css({
        transform: `translate(${pinTrans}px,-${pinTrans}px)`,
      });
    }
    /* #endregion */

    /* #region #policy */
    if (winScrollTop < policyBlankTop) {
      $('#policy').css({ transform: 'translateX(0)' });
      $('#policyFirst').css({ opacity: '1' });
      $('#policySecond').css({
        opacity: '0',
      });
    } else if (winScrollTop > policyBlankSecond) {
      $('#policy').css({ transform: 'translateX(-200%)' });
      $('#policyThird').css({ opacity: '1' });
      $('#policyFirst,#policySecond').css({
        opacity: '0',
      });
    } else if (winScrollTop > policyBlank1And2) {
      const ratio = (winScrollTop - policyBlank1And2) / policyBlankSpaceHalf;
      $('#policy').css({ transform: `translateX(-${100 + ratio * 100}%)` });
      $('#policySecond').css({ opacity: 1 - ratio });
      $('#policyThird').css({ opacity: ratio });
      $('#policyFirst').css({ opacity: '0' });
    } else if (winScrollTop > policyBlankFirst) {
      $('#policy').css({ transform: 'translateX(-100%)' });
      $('#policySecond').css({ opacity: '1' });
      $('#policyFirst,#policyThird').css({
        opacity: '0',
      });
    } else if (winScrollTop > policyBlankTAnd1) {
      const ratio = (winScrollTop - policyBlankTAnd1) / policyBlankSpaceHalf;
      $('#policy').css({ transform: `translateX(-${ratio * 100}%)` });
      $('#policyFirst').css({ opacity: 1 - ratio });
      $('#policySecond').css({ opacity: ratio });
      $('#policyThird').css({ opacity: '0' });
    } else if (winScrollTop > policyBlankTop) {
      $('#policy').css({ transform: `translateX(0)` });
      $('#policyFirst').css({ opacity: '1' });
      $('#policySecond,#policyThird').css({
        opacity: '0',
      });
    }
    /* #endregion */
  });
  /* #endregion */

  /* #region popup */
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
  /* #endregion */

  /* #region kvCTA */
  $('.kv-sub__cta-btn').on('click', function (e) {
    e.preventDefault();
    const goto = $($(this).attr('href')).offset().top;
    $('html, body').animate({ scrollTop: goto }, 500);
  });
  /* #endregion */
});
