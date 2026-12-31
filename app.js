function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n["return"]; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
// 섬 시계 소스 (최신 문법). build.sh로 옛날 Safari(iOS 9~)도 돌아가는 app.js를 만듦
var days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
var dateEl = document.getElementById('date');
var timeEl = document.getElementById('time');
var pad = function pad(n) {
  return (n < 10 ? '0' : '') + n;
};
function tick() {
  var d = new Date();
  // 요일은 따로 span으로: 옛날 Safari에서 공백이 좁게 붙어 보이는 문제 방지
  dateEl.innerHTML = pad(d.getFullYear() % 100) + ' ' + pad(d.getMonth() + 1) + ' ' + pad(d.getDate()) + '<span class="dow">' + days[d.getDay()] + '</span>';
  var h = d.getHours() % 12 || 12;
  timeEl.textContent = h + ':' + pad(d.getMinutes());
  setTimeout(tick, 1000 - d.getMilliseconds() + 5);
}
tick();

// ── 화면 꽉 채우기 ──────────────────────────────
// iOS/iPadOS 홈 화면 앱은 화면 높이를 상태바만큼 짧게 계산하는 버그가 있어서,
// 전체화면일 때는 실제 기기 화면 크기만큼 영상을 키움
function fit() {
  var portrait = window.innerHeight >= window.innerWidth;
  var sw = portrait ? Math.min(screen.width, screen.height) : Math.max(screen.width, screen.height);
  var sh = portrait ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
  var full = Math.abs(window.innerWidth - sw) <= 2; // 분할화면이 아닐 때만
  var h = full ? Math.max(sh, window.innerHeight) : window.innerHeight;
  document.documentElement.style.setProperty('--app-h', h + 'px');
  window.scrollTo(0, 0);
}
fit();
window.addEventListener('resize', fit);
window.addEventListener('orientationchange', function () {
  fit();
  setTimeout(fit, 400);
});
window.addEventListener('scroll', function () {
  if (window.scrollY) window.scrollTo(0, 0);
});
document.addEventListener('touchmove', function (e) {
  if (!e.target.closest('.panel')) e.preventDefault();
}, {
  passive: false
});

// ── 섬 영상 버전 ──────────────────────────────
// 새 버전을 추가할 때: VERSIONS 맨 뒤에 하나 추가 (from = 자동 모드에서 쓰기 시작하는 날짜)
// 각 버전의 schedule(h)는 시각(0~23)을 받아 그 시간에 틀 영상 목록을 돌려줌 (여러 개면 번갈아)
var VERSIONS = [{
  id: 'oct',
  label: '10월',
  from: new Date(2026, 9, 13),
  thumb: 'thumbs/oct.jpg',
  schedule: function schedule(h) {
    if (h >= 7 && h < 8) return ['am7.mp4'];
    if (h >= 8 && h < 9) return ['am8a.mp4', 'am8b.mp4'];
    if (h >= 9 && h < 10) return ['am9.mp4'];
    if (h >= 10 && h < 13) return ['bg.mp4', 'am10.mp4'];
    if (h >= 13 && h < 14) return ['pm1.mp4'];
    if (h >= 14 && h < 16) return ['pm2.mp4'];
    if (h >= 16 && h < 17) return ['pm4.mp4', 'pm4b.mp4'];
    if (h >= 17 && h < 18) return ['pm5.mp4'];
    if (h >= 18 && h < 22) return ['pm6.mp4'];
    return ['pm10.mp4'];
  }
}, {
  id: 'nov15',
  label: '11월 15일',
  from: new Date(2026, 10, 15),
  thumb: 'thumbs/nov15.jpg',
  schedule: function schedule(h) {
    if (h >= 7 && h < 18) return ['nov/h' + pad(h) + '.mp4'];
    return ['nov/h18.mp4'];
  }
}, {
  id: 'nov22',
  label: '11월 22일',
  from: new Date(2026, 10, 22),
  thumb: 'thumbs/nov22.jpg',
  schedule: function schedule(h) {
    if (h >= 7 && h < 16) return ['nov22/h' + pad(h) + '.mp4'];
    if (h === 16) return ['nov22/h16b.mp4']; // 4:09 영상만
    if (h === 17) return ['nov22/h17.mp4'];
    return ['nov22/h18.mp4'];
  }
}, {
  id: 'dec21',
  label: '12월 21일',
  from: new Date(2026, 11, 21),
  thumb: 'thumbs/dec21.jpg',
  // 눈 내린 섬. 밤 영상이 없어서 오후 6시 ~ 다음날 오전 8시는 새벽(7:09) 영상
  schedule: function schedule(h) {
    if (h >= 8 && h < 16) return ['dec21/h' + pad(h) + '.mp4'];
    if (h >= 16 && h < 18) return ['dec21/h16.mp4'];
    return ['dec21/h07.mp4'];
  }
}];
var store = {
  get: function get(k, def) {
    try {
      var v = localStorage.getItem(k);
      return v === null ? def : v;
    } catch (e) {
      return def;
    }
  },
  set: function set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  }
};
var chosen = store.get('islandVersion', 'auto'); // 'auto' 또는 버전 id
var names = {};
try {
  names = JSON.parse(store.get('islandVersionNames', '{}')) || {};
} catch (e) {}
var nameOf = function nameOf(v) {
  return names[v.id] || v.label;
};
function autoVersion(d) {
  var pick = VERSIONS[0];
  var _iterator = _createForOfIteratorHelper(VERSIONS),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var v = _step.value;
      if (d >= v.from) pick = v;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return pick;
}
function activeVersion(d) {
  return VERSIONS.find(function (v) {
    return v.id === chosen;
  }) || autoVersion(d);
}
function playlistFor(d) {
  return activeVersion(d).schedule(d.getHours());
}
var cur = document.getElementById('vA');
var nxt = document.getElementById('vB');
var list = [],
  idx = 0;
var play = function play(v) {
  var p = v.play();
  if (p) p["catch"](function () {});
};

// 다음 영상을 뒤에서 먼저 재생해 보고, 실제로 화면이 나오기 시작하면 그때 바꿔치기.
// 인터넷이 끊겨 영상을 못 받으면 지금 영상을 계속 틀고 나중에 다시 시도함.
function swapTo(src, onFail) {
  var target = nxt;
  var done = false,
    timer;
  function cleanup() {
    clearTimeout(timer);
    target.removeEventListener('playing', go);
    target.removeEventListener('error', fail);
  }
  function go() {
    if (done) return;
    done = true;
    cleanup();
    target.loop = list.length === 1;
    target.classList.add('on');
    cur.classList.remove('on');
    var old = cur;
    cur = target;
    nxt = old;
    setTimeout(function () {
      old.pause();
      preloadNext();
    }, 900);
  }
  function fail() {
    if (done) return;
    done = true;
    cleanup();
    target.pause();
    if (onFail) onFail();
  }
  target.addEventListener('playing', go);
  target.addEventListener('error', fail);
  timer = setTimeout(fail, 30000);
  if (!target.src.endsWith(src) || target.error) {
    target.src = src;
    target.load();
  }
  try {
    target.currentTime = 0;
  } catch (e) {}
  play(target); // 안 보이는 상태(투명)로 먼저 재생
}
function preloadNext() {
  if (list.length > 1) {
    var src = list[(idx + 1) % list.length];
    if (!nxt.src.endsWith(src)) {
      nxt.src = src;
      nxt.load();
    }
  }
}
function onEnded(e) {
  if (e.target !== cur || list.length < 2) return;
  var prev = idx;
  idx = (idx + 1) % list.length;
  // 다음 영상이 준비되기 전까지 지금 영상을 한 번 더 틀어 둠
  try {
    cur.currentTime = 0;
  } catch (err) {}
  play(cur);
  swapTo(list[idx], function () {
    idx = prev;
  });
}
document.getElementById('vA').addEventListener('ended', onEnded);
document.getElementById('vB').addEventListener('ended', onEnded);
var retryAt = 0;
function checkSchedule() {
  var l = playlistFor(new Date());
  if (l.join() === list.join() || Date.now() < retryAt) return;
  if (!cur.src) {
    // 처음 열 때
    list = l;
    idx = 0;
    cur.src = list[0];
    cur.loop = list.length === 1;
    play(cur);
    preloadNext();
    return;
  }
  var prevList = list;
  list = l;
  idx = 0;
  cur.loop = true; // 새 영상이 준비될 때까지 지금 영상 계속 반복
  swapTo(list[0], function () {
    list = prevList;
    retryAt = Date.now() + 30000;
  });
}

// 인터넷 연결 유지: 2분마다 아주 작은 요청(수백 바이트)을 보내서
// 핫스팟이나 아이폰이 '안 쓰는 와이파이'라고 연결을 끊지 않게 함 (하루 약 0.2MB)
function keepConnection() {
  try {
    var x = new XMLHttpRequest();
    x.open('HEAD', 'manifest.json?ka=' + Date.now(), true);
    x.send();
  } catch (e) {}
}
setInterval(keepConnection, 120000);
checkSchedule();
setInterval(checkSchedule, 5000);
document.addEventListener('visibilitychange', function () {
  if (!document.hidden) {
    checkSchedule();
    play(cur);
    lock();
  }
});

// 화면 꺼짐 방지
var wakeLock = null;
var hint = document.getElementById('hint');
var keepawake = document.getElementById('keepawake');
// NoSleep.js 방식: 영상이 1초보다 길면 계속 재생 위치를 살짝 옮겨서 iOS가 '재생 중'으로 계속 인식하게 함
keepawake.addEventListener('timeupdate', function () {
  if (keepawake.currentTime > 0.5) keepawake.currentTime = Math.random() * 0.4;
});
function toast(msg) {
  hint.textContent = msg;
  hint.classList.remove('off');
  clearTimeout(toast.t);
  toast.t = setTimeout(function () {
    return hint.classList.add('off');
  }, 3500);
}
function lock() {
  // Wake Lock이 없는 옛날 iOS(아이폰 5 등): 화면을 탭할 때 소리 없는 영상을 재생해서 자동 잠금을 막음
  if (!('wakeLock' in navigator)) {
    if (!keepawake.paused) return;
    var p;
    try {
      p = keepawake.play();
    } catch (e) {
      toast('화면 꺼짐 방지 실패: ' + e.name);
      return;
    }
    if (p && p.then) p.then(function () {
      return toast('화면 꺼짐 방지 켜짐');
    }, function (e) {
      return toast('화면 꺼짐 방지 실패: ' + (e && e.name));
    });else toast(keepawake.paused ? '화면 꺼짐 방지 실패' : '화면 꺼짐 방지 켜짐');
    return;
  }
  try {
    if (!wakeLock) {
      navigator.wakeLock.request('screen').then(function (l) {
        wakeLock = l;
        l.addEventListener('release', function () {
          wakeLock = null;
        });
      })["catch"](function () {});
    }
  } catch (e) {}
}

// ── 시계 모양 선택 (이 기기에만 기억) ──
var menuBtn = document.getElementById('menuBtn');
var panel = document.getElementById('panel');
function setLayout(name) {
  document.body.classList.toggle('corner', name === 'corner');
  Array.prototype.forEach.call(panel.querySelectorAll('.opt[data-layout]'), function (o) {
    return o.classList.toggle('sel', o.dataset.layout === name);
  });
  try {
    localStorage.setItem('clockLayout', name);
  } catch (e) {}
}
var saved = 'center';
try {
  saved = localStorage.getItem('clockLayout') || 'center';
} catch (e) {}
setLayout(saved);
var hideTimer;
function showMenuBtn() {
  menuBtn.classList.add('show');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(function () {
    if (!panel.classList.contains('open')) menuBtn.classList.remove('show');
  }, 3500);
}
function closePanel() {
  if (panel.classList.contains('editing')) editBtn.click(); // 수정 중이면 저장하고 닫기
  panel.classList.remove('open');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(function () {
    return menuBtn.classList.remove('show');
  }, 1500);
}
// ── 섬 영상 버전 선택 + 이름 수정 ──
var vers = document.getElementById('vers');
var editBtn = document.getElementById('editBtn');
function renderVersions() {
  var latest = autoVersion(new Date());
  var chips = [{
    id: 'auto',
    thumb: latest.thumb,
    auto: true
  }].concat(VERSIONS);
  vers.innerHTML = '';
  var _iterator2 = _createForOfIteratorHelper(chips),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var v = _step2.value;
      var el = document.createElement('div');
      el.className = 'opt ver' + (v.id === chosen ? ' sel' : '');
      el.dataset.v = v.id;
      el.innerHTML = '<span class="thumb"></span><span class="lbl"></span><input maxlength="12">';
      el.querySelector('.thumb').style.backgroundImage = 'url(' + v.thumb + ')';
      if (v.auto) el.querySelector('.thumb').innerHTML = '<b>AUTO</b>';
      el.querySelector('.lbl').textContent = v.auto ? '자동 (최신)' : nameOf(v);
      if (!v.auto) el.querySelector('input').value = nameOf(v);
      vers.appendChild(el);
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
}
function chooseVersion(id) {
  chosen = id;
  store.set('islandVersion', id);
  renderVersions();
  checkSchedule();
}
function saveNames() {
  Array.prototype.forEach.call(vers.querySelectorAll('.ver'), function (el) {
    var v = VERSIONS.find(function (x) {
      return x.id === el.dataset.v;
    });
    if (!v) return;
    var t = el.querySelector('input').value.trim();
    if (t && t !== v.label) names[v.id] = t;else delete names[v.id];
  });
  store.set('islandVersionNames', JSON.stringify(names));
}
editBtn.addEventListener('click', function (e) {
  e.stopPropagation();
  var editing = panel.classList.toggle('editing');
  editBtn.classList.toggle('on', editing);
  editBtn.textContent = editing ? '완료' : '이름 수정';
  if (!editing) {
    saveNames();
    renderVersions();
  }
});
vers.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' || e.keyCode === 13) {
    e.preventDefault();
    editBtn.click();
  }
});
renderVersions();
menuBtn.addEventListener('click', function (e) {
  e.stopPropagation();
  panel.classList.contains('open') ? closePanel() : (panel.classList.add('open'), clearTimeout(hideTimer));
});
panel.addEventListener('click', function (e) {
  e.stopPropagation();
  if (e.target.closest('input')) return;
  var ver = e.target.closest('.ver');
  if (ver) {
    if (panel.classList.contains('editing')) return;
    chooseVersion(ver.dataset.v);
    setTimeout(closePanel, 350);
    return;
  }
  var o = e.target.closest('.opt');
  if (o) {
    setLayout(o.dataset.layout);
    setTimeout(closePanel, 350);
  }
});
document.addEventListener('click', function () {
  play(cur);
  hint.classList.add('off');
  lock();
  if (panel.classList.contains('open')) closePanel();else showMenuBtn();
});
setTimeout(function () {
  return hint.classList.add('off');
}, 6000);
