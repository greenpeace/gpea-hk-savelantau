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
  const kv2BlankTop = $('#kv2Blank').offset().top;
  const kv2BlankSpace = $('#kv2Blank').height() / 2;
  // 淡入錨點
  const kv2BlankMinusFirst = kv2BlankTop - startToFadeIn;
  const kv2BlankFirst = kv2BlankTop + kv2BlankSpace;
  /* #endregion */

  /* #region #threeArrow */
  const threeArrowTop = $('#threeArrow').offset().top;
  const threeArrowHeight = $('#threeArrow').height();
  // 淡入錨點
  const threeArrowMinusFirst = threeArrowTop - startToFadeIn;
  // 該區塊顯現總距離（開始到結束）
  const threeArrowTotal = threeArrowMinusFirst + threeArrowHeight;
  /* #endregion */

  /* #region #future */
  // 置中顯示
  const futurePos = (winHeight - $('#future').height()) / 2;
  const futurePt = parseInt($('#future').css('padding-top'));
  $('#future').css({ top: `${futurePos - futurePt}px` });
  // Blank總高度
  $('#futureBlank').css({ height: `${visualHeight * 2}` });
  // 切3等份
  const futureBlankTop = $('#futureBlank').offset().top;
  const futureBlankSpace = $('#futureBlank').height() / 2;
  // 淡入錨點
  const futureBlankMinusFirst = futureBlankTop - startToFadeIn;
  const futureBlankFirst = futureBlankTop + futureBlankSpace;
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
  const expertPos = (winHeight - $('#expertInner').height()) / 2;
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
  const expertBlankFifth = expertBlankForth + expertBlankSpace;
  const expertBlankTAnd1 = expertBlankTop + expertBlankSpaceHalf;
  const expertBlank1And2 = expertBlankFirst + expertBlankSpaceHalf;
  const expertBlank2And3 = expertBlankSecond + expertBlankSpaceHalf;
  const expertBlank3And4 = expertBlankThird + expertBlankSpaceHalf;
  const expertBlank4And5 = expertBlankForth + expertBlankSpaceHalf;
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
  const policyBlankTop = $('#policyBlank').offset().top;
  const policyBlankSpace = policySlider / 3;
  const policyBlankSpaceHalf = policySlider / 6;
  const policyBlankFirst = policyBlankTop + policyBlankSpace;
  const policyBlankSecond = policyBlankFirst + policyBlankSpace;
  const policyBlankTAnd1 = policyBlankTop + policyBlankSpaceHalf;
  const policyBlank1And2 = policyBlankFirst + policyBlankSpaceHalf;
  /* #endregion */

  /* #region scroll event */
  $('#main').on('scroll', function () {
    // scrollbar位置
    const mainScrollTop = $(this).scrollTop();

    /* #region #kv */
    if (mainScrollTop == 0) {
      $('#bubble1,#bubble2').css({ transform: 'translateY(0px)' });
    } else if (mainScrollTop <= kvHeight) {
      const ratio = mainScrollTop / kvHeight;
      $('#bubble1,#bubble2').css({ transform: `translateY(-${ratio * 50}%)` });
    }
    /* #endregion */

    /* #region #kv2 */
    if (mainScrollTop < kv2BlankMinusFirst) {
      $('#kv2First').css({ opacity: '0' });
      $('#kv2Second').css({ opacity: '0' });
    } else if (mainScrollTop > kv2BlankFirst) {
      $('#kv2First').css({ opacity: '1' });
      $('#kv2Second').css({ opacity: '1' });
    } else if (mainScrollTop > kv2BlankTop) {
      const ratio = (mainScrollTop - kv2BlankTop) / kv2BlankSpace;
      $('#kv2First').css({ opacity: '1' });
      $('#kv2Second').css({ opacity: ratio });
    } else if (mainScrollTop > kv2BlankMinusFirst) {
      const ratio = (mainScrollTop - kv2BlankMinusFirst) / kv2BlankSpace;
      $('#kv2First').css({ opacity: ratio });
      $('#kv2Second').css({ opacity: '0' });
    }
    /* #endregion */

    /* #region #threeArrow */
    if (mainScrollTop < threeArrowMinusFirst) {
      $('#threeArrow').css({ opacity: '0' });
      $('#bubble3').css({ transform: 'translateY(0px)' });
    } else if (mainScrollTop > threeArrowMinusFirst) {
      const fadeInRatio =
        (mainScrollTop - threeArrowMinusFirst) / fadeInDistance;
      const bubbleRatio =
        (mainScrollTop - threeArrowMinusFirst) / threeArrowTotal;
      $('#threeArrow').css({ opacity: fadeInRatio });
      $('#bubble3').css({ transform: `translateY(-${bubbleRatio * 50}%)` });
    }
    /* #endregion */

    /* #region #future */
    if (mainScrollTop < futureBlankMinusFirst) {
      $('#futureFirst').css({ opacity: '0' });
      $('#futureSecond').css({ opacity: '0' });
    } else if (mainScrollTop > futureBlankFirst) {
      $('#futureFirst').css({ opacity: '1' });
      $('#futureSecond').css({ opacity: '1' });
    } else if (mainScrollTop > futureBlankTop) {
      const ratio = (mainScrollTop - futureBlankTop) / futureBlankSpace;
      $('#futureFirst').css({ opacity: '1' });
      $('#futureSecond').css({ opacity: ratio });
    } else if (mainScrollTop > futureBlankMinusFirst) {
      const ratio = (mainScrollTop - futureBlankMinusFirst) / futureBlankSpace;
      $('#futureFirst').css({ opacity: ratio });
      $('#futureSecond').css({ opacity: '0' });
    }
    /* #endregion */

    /* #region #numbers */
    if (mainScrollTop < numbersBlankTop) {
      $('#numbers').css({ transform: 'translateX(0)' });
      $('#numbersFirst').css({ opacity: '1' });
      $('#numbersSecond,#numbersThird,#numbersForth').css({ opacity: '0' });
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

    /* #region #expert */
    if (mainScrollTop < expertBlankTop) {
      $('#expert').css({ transform: 'translateX(0)' });
      $('#expertFirst').css({ opacity: '1' });
      $('#expertSecond,#expertThird,#expertForth,#expertFifth').css({
        opacity: '0',
      });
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
      $('#expertFirst').css({ opacity: '1' });
      $(
        '#expertSecond,#expertThird,#expertForth,#expertFifth,#expertSixth'
      ).css({
        opacity: '0',
      });
    }
    /* #endregion */

    /* #region #mistake */
    if (mainScrollTop < mistakeBlankTop) {
      $('#mistake').css({ transform: 'translateX(0)' });
      $('#mistakeFirst').css({ opacity: '1' });
      $('#mistakeSecond,#mistakeThird,#mistakeForth').css({ opacity: '0' });
      // pin
      $('#pinGreen,#pinBlue,#pinPurple').css({
        transform: `translate(${pinTrans}px,-${pinTrans}px)`,
      });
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
      $('#mistakeFirst').css({ opacity: '1' });
      $('#mistakeSecond,#mistakeThird,#mistakeForth').css({ opacity: '0' });
      // pin
      $('#pinGreen,#pinBlue,#pinPurple').css({
        transform: `translate(${pinTrans}px,-${pinTrans}px)`,
      });
    }
    /* #endregion */

    /* #region #policy */
    if (mainScrollTop < policyBlankTop) {
      $('#policy').css({ transform: 'translateX(0)' });
      $('#policyFirst').css({ opacity: '1' });
      $('#policySecond').css({
        opacity: '0',
      });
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

  function submitSign() {
    let formData = new FormData($('#signupForm')[0]);
    let formDataJson = JSON.stringify($('#signupForm').serializeObject());
    $('#donationModule [data-gpea-module="gpea-donation-module"]').attr(
      'data-gpea-formdata',
      formDataJson
    );
    $('#signupForm').hide();
    $('#donationModule').fadeIn(function () {
      if (window.__greenpeace__) {
        window.__greenpeace__.renderDonationModule();
      }
    });
    console.log(formDataJson);
  }

  // show asiapay result
  if (window.location.href.includes('AsiaPayResult')) {
    $('html, body').animate({ scrollTop: $('#petition').offset().top }, 300);
  }

  // switch donation / signup
  if (window.location.href.includes('AsiaPayResult')) {
    $('#signupForm').hide();
    $('#donationModule').show();
  } else {
    $('#signupForm').show();
    $('#donationModule').hide();
  }

  $('#SubmitButton').on('click', function (e) {
    e.preventDefault();
    submitSign();
  });
});
