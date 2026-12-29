// Davet sayfası: ?oda=1234 (maç odası) ya da ?davet=abcd1234 (davet kodu).
// Oyunun adresi değişirse yalnızca GAME değişir; paylaşılmış bağlantılar çalışmaya devam eder.
(function () {
  var GAME = 'https://appsiststudio-coder.github.io/footiq/';
  var q = new URLSearchParams(location.search);
  var lang = q.get('lang') || navigator.language || 'tr';
  var tr = lang.toLowerCase().indexOf('tr') === 0;
  var room = (q.get('oda') || '').trim().replace(/^FQ-?/i, '');
  var invite = (q.get('davet') || '').trim().toUpperCase();
  var asked = room || invite;
  if (!/^\d{4}$/.test(room)) room = '';
  if (!/^[A-Z0-9]{8}$/.test(invite)) invite = '';

  var T = tr ? {
    title: 'Futbol bilgini sına',
    lead: 'Bilgi yarışması, düello ve turnuva. Tarayıcıda açılır, indirme yok.',
    play: 'HEMEN OYNA',
    roomTitle: 'Arkadaşın seni maça çağırıyor',
    roomLead: 'Tarayıcıda açılır, indirme yok. Oda 10 dakika açık kalır.',
    roomLabel: 'Oda kodu', roomPlay: 'MAÇA KATIL',
    roomNote: 'İlk kez mi geliyorsun? Tanıtımı atla, HEMEN OYNA\'ya dokun ve adını yaz. Oda kendiliğinden açılır.',
    invTitle: 'Arkadaşın seni FootIQ\'ya davet etti',
    invLead: 'Önce hesap aç, sonra bu kodu gir. İkiniz de 500 coin alın.',
    invLabel: 'Davet kodu', invPlay: 'OYUNU AÇ',
    invNote: 'Kodu gireceğin yer: Arkadaşınla Oyna ekranında "Davet Et, Kazan". Misafirken girersen arkadaşın coin alamaz.',
    copy: 'Kopyalamak için dokun', copied: 'Kopyalandı',
    copyFail: 'Kopyalanamadı, kodu elle yaz',
    badLead: 'Bu davet bağlantısında kod eksik ya da hatalı. Arkadaşından yeniden iste.', page: 'FootIQ: Futbol Bilgi Yarışması',
    privacy: 'Gizlilik', support: 'Destek', del: 'Hesap silme'
  } : {
    title: 'Test your football brain',
    lead: 'Quizzes, duels and tournaments. Plays in your browser, no download.',
    play: 'PLAY NOW',
    roomTitle: 'Your friend challenged you to a match',
    roomLead: 'Plays in your browser, no download. The room stays open for 10 minutes.',
    roomLabel: 'Room code', roomPlay: 'JOIN THE MATCH',
    roomNote: 'First time here? Skip the intro, tap PLAY NOW and enter your name. The room opens by itself.',
    invTitle: 'Your friend invited you to FootIQ',
    invLead: 'Create an account first, then enter this code. You both get 500 coins.',
    invLabel: 'Invite code', invPlay: 'OPEN THE GAME',
    invNote: 'Where to enter it: "Invite & Earn" on the Play with a Friend screen. If you enter it as a guest, your friend gets no coins.',
    copy: 'Tap to copy', copied: 'Copied',
    copyFail: 'Couldn\'t copy, type the code instead',
    badLead: 'The code in this invite link is missing or wrong. Ask your friend to send it again.', page: 'FootIQ: Football Quiz',
    privacy: 'Privacy', support: 'Support', del: 'Delete account'
  };

  function $(id) { return document.getElementById(id); }
  function text(id, s) { $(id).textContent = s; }

  document.documentElement.lang = tr ? 'tr' : 'en';
  document.title = T.page;
  text('lPrivacy', T.privacy); text('lSupport', T.support); text('lDelete', T.del);
  $('lPrivacy').href = tr ? 'gizlilik.html' : 'privacy.html';

  var kind = room ? 'room' : invite ? 'inv' : '';
  text('title', kind ? T[kind + 'Title'] : T.title);
  text('lead', kind ? T[kind + 'Lead'] : asked ? T.badLead : T.lead);
  text('play', kind ? T[kind + 'Play'] : T.play);
  $('play').href = GAME + (room ? '?oda=' + room : '');
  if (!kind) return;

  // Oda bağlantısında asıl iş maça katılmak: düğme önce, kod altta küçük durur.
  if (room) { $('play').after($('code')); document.body.classList.add('room'); }

  var shown = room ? 'FQ-' + room : invite;
  text('codeLabel', T[kind + 'Label']);
  text('codeText', shown);
  text('copyHint', T.copy);
  text('note', T[kind + 'Note']);
  $('code').hidden = false;
  $('note').hidden = false;
  $('code').addEventListener('click', function () {
    var done = function () { text('copyHint', T.copied); };
    var fail = function () { text('copyHint', T.copyFail); };
    if (navigator.clipboard) navigator.clipboard.writeText(shown).then(done, fail); else fail();
  });
})();
