// Sample content for gscript-telegram-bot.gs
function doPost(e) {
  var token = 'YOUR_BOT_TOKEN';
  var url = 'https://api.telegram.org/bot' + token + '/sendMessage';

  var chatId = e.parameter.chat_id;
  var text = e.parameter.text;

  var payload = {
    chat_id: chatId,
    text: text
  };

  var options = {
    method: 'post',
    payload: payload
  };

  UrlFetchApp.fetch(url, options);
}
