import 'jquery-validation';
import Mailcheck from './mailcheck.min.js';
$.fn.serializeObject = function () {
  var obj = {};
  console.log(this.serializeArray());
  $.each(this.serializeArray(), function () {
    if (obj[this.name] !== undefined) {
      if (!obj[this.name].push) {
        obj[this.name] = [obj[this.name]];
      }
      obj[this.name].push(this.value || '');
    } else {
      obj[this.name] = this.value || '';
    }
  });
  return obj;
};

const websignURL =
  'https://cors-anywhere.small-service.gpeastasia.org/https://cloud.greentw.greenpeace.org/websign-dummy';
const campaignID = '7012u000000IKgzAAG';

$(document).ready(function () {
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
  function underScoreToCamelCase(str) {
    return str
      .replace(/_([a-z])/g, function (match, letter) {
        return letter.toUpperCase();
      })
      .replace(/^./, function (firstLetter) {
        return firstLetter.toUpperCase();
      });
  }

  //utm params
  let params = {};

  window.location.search
    .slice(1)
    .split('&')
    .forEach((elm) => {
      if (elm === '') return;
      let spl = elm.split('=');
      const d = decodeURIComponent;
      params[d(spl[0])] = spl.length >= 2 ? d(spl[1]) : true;
    });

  /* #region form control */
  // form validation rules
  $.validator.addMethod(
    'email',
    function (value, element) {
      return (
        this.optional(element) ||
        /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/i.test(
          value
        )
      );
    },
    'Email 格式錯誤'
  );

  $.validator.addMethod(
    'hk-phone',
    function (value, element) {
      const phoneReg6 = new RegExp(/^[4-9]{1}[0-9]{7}$/i).test(value);
      const phoneReg7 = new RegExp(/^[6]{1}[0-9]{7}$/i).test(value);
      console.log($('[name="mobileCountryCode"]').val());

      return (
        this.optional(element) ||
        ($('[name="mobileCountryCode"]').val() == '+852'
          ? phoneReg6
          : phoneReg7)
      );
    },
    function () {
      return $('[name="mobileCountryCode"]').val() === '+852'
        ? '手提號碼應為8位數字,首位數字應為 4 - 9'
        : '手提號碼應為8位數字,首位數字應為 6';
    }
  );

  $.validator.addClassRules({
    // connect it to a css class
    email: { email: true },
    'hk-phone': { 'hk-phone': true },
  });

  $.extend($.validator.messages, {
    required: '必填欄位',
  });

  //email suggest
  let domains = [
    'me.com',
    'outlook.com',
    'netvigator.com',
    'cloud.com',
    'live.hk',
    'msn.com',
    'gmail.com',
    'hotmail.com',
    'ymail.com',
    'yahoo.com',
    'yahoo.com.tw',
    'yahoo.com.hk',
  ];
  let topLevelDomains = ['com', 'net', 'org'];
  let email = document.getElementById('Email');

  email.onblur = function () {
    if (!document.getElementById('email-suggestion')) {
      Mailcheck.run({
        email: email.value,
        domains: domains, // optional
        topLevelDomains: topLevelDomains, // optional
        suggested: function (suggestion) {
          email.insertAdjacentHTML(
            'afterend',
            `<div id="email-suggestion">您想輸入的是 <strong id="emailSuggestion">${suggestion.full}</strong> 嗎？</div>`
          );

          document.getElementById('email-suggestion').onclick = function () {
            email.value = document.getElementById('emailSuggestion').innerText;
            document.getElementById('email-suggestion').remove();
          };
        },
        empty: function () {
          Mailcheck.emailSuggestion = null;
        },
      });
    }
  };
  /* #endregion */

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
    $('#signupForm').valid();
    let errors = formValidate.errorList;
    console.log('errors:', errors);

    if (errors.length > 0) {
      return;
    }

    signup($('#signupForm')[0]);
  });

  const formValidate = $('#signupForm').validate();

  // ga4 add_contact_info、petition_signup
  const objFilter = (obj, filters, positive = false) => {
    const filtered = Object.fromEntries(
      Object.entries(obj).filter(([key]) => {
        // filters array as positive list or negative list
        if (positive) {
          return filters.some((filter) => key === filter);
        } else {
          return filters.every((filter) => key !== filter);
        }
      })
    );
    return filtered;
  };
  const pushDataLayer = (props) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(props);
  };

  // change checkbox value to boolean
  $('[type="checkbox"]').each(function () {
    $(this).val($(this).prop('checked'));
  });
  $('[type="checkbox"]').change(function () {
    $(this).val($(this).prop('checked'));
  });

  function signup(form) {
    let formData = new FormData(form);
    formData.append('CampaignId', campaignID);
    formData.append('CompletionURL', window.location.href);

    Object.keys(params).forEach((val, index) => {
      console.log(val, val.indexOf('utm'));
      if (val.indexOf('utm') >= 0) {
        const camelVal = underScoreToCamelCase(val);
        formData.append(camelVal, params[val]);
      }
    });

    console.log(formData);
    const formDataObj = Object.fromEntries(formData);

    $('#loading').css({ display: 'block' });

    fetch(websignURL, {
      method: 'POST',
      body: formData,
    })
      .then((res) => {
        $('#loading').css({ display: 'none' });
        console.log(res);
        // fbpixel
        window.dataLayer.push({
          event: 'fbqEvent',
          contentName: 'event-plastics-2023_reuse_event',
          contentCategory: 'Petition Signup',
        });

        // ga4 add_contact_info
        pushDataLayer({
          event: 'custom_event',
          event_name: 'add_contact_info',
          event_category: 'petitions',
          event_action: 'click_submit',
          fields: objFilter(formDataObj, [
            'Email',
            'FirstName',
            'LastName',
            'MobilePhone',
          ]),
        });
        // ga4 petition_signup
        pushDataLayer({
          event: 'custom_event',
          event_name: 'petition_signup',
          event_category: 'petitions',
          event_action: 'signup',
          event_label: formDataObj.CampaignId,
        });

        submitSign();
      })
      .catch((error) => {
        $('#loading').css({ display: 'none' });
        console.log(error);
      });
  }
});
