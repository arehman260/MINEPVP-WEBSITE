(function () {
  var config = window.MINEPVP_CONFIG || { social: {}, features: [] };
  var icons = {
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm6.2-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1zM12 9.2A2.8 2.8 0 1 1 9.2 12 2.8 2.8 0 0 1 12 9.2z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z"/></svg>'
  };
  var featureIcons = {
    launch: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 18h16v2H4zm2-3 6-11 6 11H6z"/></svg>',
    sword: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.5 3 21 9.5 10 20.5 3.5 14zM4 20l3-1 8-8-2-2-8 8z"/></svg>',
    book: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 4h7v16H5zm9 0h5v16h-5z"/></svg>',
    blocks: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 13h8v8H3zm10-8h8v8h-8zM13 13h8v8h-8z"/></svg>',
    world: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 2c1.4 0 3.2 2.4 3.8 6H8.2C8.8 7.4 10.6 5 12 5z"/></svg>',
    record: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
    shot: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 7h4l2-2h4l2 2h4v12H4z"/></svg>',
    player: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 20c1.5-4 5-6 8-6s6.5 2 8 6z"/></svg>',
    guide: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h11a2 2 0 0 1 2 2v14H8a2 2 0 0 0-2 2V4z"/></svg>',
    controls: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 10h16v4H4zm3 1.5h2v1H7zm8 0h2v1h-2z"/></svg>',
    server: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 5h16v5H4zm0 9h16v5H4z"/></svg>',
    search: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm8.5 13.1 1.4 1.4-3.2 3.2-1.4-1.4z"/></svg>'
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>]/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[ch];
    });
  }
  function escapeAttr(value) {
    return escapeHtml(value).replace(/"/g, "&quot;");
  }

  function socialLink(key, item) {
    return '<a href="' + item.url + '" target="_blank" rel="noopener" aria-label="' + escapeAttr(item.name) + '">' +
      icons[key] + "</a>";
  }

  var headerSocials = document.getElementById("header-socials");
  if (headerSocials && config.social.youtube) {
    headerSocials.innerHTML = socialLink("youtube", config.social.youtube) +
      socialLink("instagram", config.social.instagram) +
      socialLink("facebook", config.social.facebook);
  }

  var menuBtn = document.getElementById("menu-btn");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var community = document.getElementById("community-cards");
  if (community) {
    ["youtube", "instagram", "facebook"].forEach(function (key) {
      var item = config.social[key];
      var href = key === "youtube" ? item.subscribe : item.url;
      var action = key === "youtube" ? "Subscribe" : "Follow";
      community.insertAdjacentHTML("beforeend",
        '<article class="card"><div>' + icons[key] + "</div><h3>" + item.name + "</h3><p>" +
        item.handle + "</p><p>" + item.blurb + '</p><p><a class="btn" href="' + href +
        '" target="_blank" rel="noopener">' + action + "</a></p></article>");
    });
  }

  var features = document.getElementById("feature-cards");
  if (features) {
    config.features.forEach(function (feature) {
      features.insertAdjacentHTML("beforeend",
        '<article class="card feature">' + (featureIcons[feature.icon] || "") +
        "<h3>" + escapeHtml(feature.title) + "</h3><p>" + escapeHtml(feature.text) +
        '</p><span class="pill">' + escapeHtml(feature.platforms) + "</span></article>");
    });
  }

  function windowsMark() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5.5 11 4.3v7.2H3zm9-1.4 9-1.3v8.7h-9zM3 13h8v7.2L3 18.9zm9 0h9v8.7l-9-1.2z"/></svg>';
  }
  function androidMark() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 9h10v8a2 2 0 0 1-2 2h-1v3h-2v-3H12v3H10v-3H9a2 2 0 0 1-2-2zm-1 1H4v6h2zm12 0h2v6h-2zM8.5 4.2 7.2 2.6l1.2-.8 1.4 1.7a6 6 0 0 1 4.4 0l1.4-1.7 1.2.8-1.3 1.6A5 5 0 0 1 17 8H7a5 5 0 0 1 1.5-3.8z"/></svg>';
  }

  function fillDownload(target, kind, entry) {
    if (!target || !entry) return;
    var mark = kind === "android" ? androidMark() : windowsMark();
    var label = kind === "android" ? "Android" : "Windows";
    var title = kind === "android" ? "Android launcher" : "PC launcher";
    var blurb = kind === "android"
      ? "Install the APK on a phone or tablet. If MINEPVP is already installed, update it in place."
      : "Unzip the Windows package and keep MINEPVP.exe, ScreenRecorderLib.dll, pvp-world.zip, and the backgrounds folder together.";
    var version = entry.release || entry.versionName || "";
    var extra = kind === "android" && entry.versionCode ? " · build " + entry.versionCode : "";
    var notes = entry.notes ? '<p class="notes">' + escapeHtml(entry.notes) + "</p>" : "";
    target.innerHTML =
      '<div class="device-frame">' +
      '<div class="platform">' + mark + label + "</div>" +
      "<h3>" + title + "</h3>" +
      "<p>" + blurb + "</p>" +
      '<div class="meta"><div><span>Version</span> ' + escapeHtml(version) + extra + "</div>" +
      "<div><span>Size</span> " + escapeHtml(entry.sizeLabel || "") + "</div>" +
      "<div><span>Date</span> " + escapeHtml(entry.built || "") + "</div></div>" +
      notes +
      '<a class="btn" href="' + escapeAttr(entry.file) + '" download>' +
      (kind === "android" ? "Download APK" : "Download for PC") + "</a></div>" +
      (kind === "pc" ? '<div class="device-stand" aria-hidden="true"></div>' : "");
  }

  var androidPanel = document.getElementById("android-card");
  var pcPanel = document.getElementById("pc-card");
  if (androidPanel || pcPanel) {
    fetch("downloads/manifest.json", { cache: "no-cache" }).then(function (res) { return res.json(); }).then(function (manifest) {
      fillDownload(androidPanel, "android", manifest.android);
      fillDownload(pcPanel, "pc", manifest.windows);
      var footAndroid = document.getElementById("foot-android");
      var footWindows = document.getElementById("foot-windows");
      if (footAndroid && manifest.android) {
        footAndroid.href = manifest.android.file;
        footAndroid.textContent = "Android · " + (manifest.android.release || manifest.android.versionName) +
          " (" + manifest.android.sizeLabel + ")";
      }
      if (footWindows && manifest.windows) {
        footWindows.href = manifest.windows.file;
        footWindows.textContent = "Windows · " + (manifest.windows.release || manifest.windows.versionName) +
          " (" + manifest.windows.sizeLabel + ")";
      }
      var heroAndroid = document.getElementById("hero-android");
      var heroPc = document.getElementById("hero-pc");
      if (heroAndroid && manifest.android) heroAndroid.href = manifest.android.file;
      if (heroPc && manifest.windows) heroPc.href = manifest.windows.file;
    }).catch(function () {
      if (androidPanel) androidPanel.textContent = "The Android APK listing could not be loaded.";
      if (pcPanel) pcPanel.textContent = "The Windows release listing could not be loaded.";
    });
  }

  var pcShot = document.getElementById("pc-dashboard-shot");
  if (pcShot) {
    var probe = new Image();
    probe.onload = function () { pcShot.hidden = false; };
    probe.onerror = function () { pcShot.remove(); };
    probe.src = "assets/shots/pc-dashboard.webp";
  }

  var track = document.getElementById("track");
  if (track) {
    fetch("videos.json").then(function (res) { return res.json(); }).then(function (data) {
      var cards = data.videos.map(cardHtml).join("");
      track.innerHTML = cards + cards;
      track.querySelectorAll("button.video").forEach(function (button) {
        button.addEventListener("click", function () {
          openVideo(button.dataset.id, button.dataset.title);
        });
      });
    }).catch(function () {
      track.innerHTML = '<p class="card">The video list could not be loaded.</p>';
    });
  }

  function cardHtml(video) {
    var label = video.kind === "short" ? "Short" : "Video";
    return '<button class="card video" type="button" data-id="' + video.id + '" data-title="' +
      escapeAttr(video.title) + '">' +
      '<img src="https://i.ytimg.com/vi/' + video.id + '/hqdefault.jpg" alt="" loading="lazy">' +
      '<div class="kind">' + label + " · " + escapeHtml(video.published) + "</div><h3>" +
      escapeHtml(video.title) + "</h3></button>";
  }

  var modal = document.getElementById("modal");
  var player = document.getElementById("player");
  function openVideo(id, title) {
    if (!modal || !player) return;
    document.getElementById("modal-title").textContent = title;
    player.src = "https://www.youtube.com/embed/" + id + "?autoplay=1&rel=0";
    document.getElementById("open-youtube").href = "https://www.youtube.com/watch?v=" + id;
    modal.classList.add("open");
    document.getElementById("close-modal").focus();
  }
  function closeVideo() {
    if (!modal || !player) return;
    modal.classList.remove("open");
    player.src = "";
  }
  var closeBtn = document.getElementById("close-modal");
  if (closeBtn) closeBtn.addEventListener("click", closeVideo);
  if (modal) modal.addEventListener("click", function (event) { if (event.target === modal) closeVideo(); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeVideo();
  });

  var next = document.getElementById("next");
  var prev = document.getElementById("prev");
  function nudge(px) {
    if (!track) return;
    var matrix = new DOMMatrix(getComputedStyle(track).transform);
    track.style.animation = "none";
    track.style.transform = "translateX(" + (matrix.m41 + px) + "px)";
  }
  if (next) next.addEventListener("click", function () { nudge(-280); });
  if (prev) prev.addEventListener("click", function () { nudge(280); });
})();
