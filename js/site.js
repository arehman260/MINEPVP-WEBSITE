(function () {
  var config = window.MINEPVP_CONFIG;
  var icons = {
    youtube: '<svg class="soc" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path fill="#f5c518" d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z"/></svg>',
    instagram: '<svg class="soc" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path fill="#f5c518" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm6.2-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1zM12 9.2A2.8 2.8 0 1 1 9.2 12 2.8 2.8 0 0 1 12 9.2z"/></svg>',
    facebook: '<svg class="soc" viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path fill="#f5c518" d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z"/></svg>'
  };
  var featureIcons = {
    launch: '<svg class="ico" viewBox="0 0 48 48"><rect x="8" y="20" width="32" height="18" fill="#3c8c38"/><polygon points="24,6 40,20 8,20" fill="#f5c518"/></svg>',
    sword: '<svg class="ico" viewBox="0 0 48 48"><path d="M10 38 L30 8 h6 L16 38z" fill="#f5c518"/><path d="M8 34 h14 l-4 6 H12z" fill="#efe7c4"/><rect x="6" y="40" width="12" height="4" fill="#6a4a28"/></svg>',
    book: '<svg class="ico" viewBox="0 0 48 48"><path d="M8 10 h16 v28 H8z" fill="#3c5f8a"/><path d="M24 10 h16 v28 H24z" fill="#f5c518"/><path d="M12 16 h8 M28 16 h8 M12 22 h8 M28 22 h8" stroke="#1a1404" stroke-width="2"/></svg>',
    blocks: '<svg class="ico" viewBox="0 0 48 48"><rect x="6" y="22" width="16" height="16" fill="#6fbf45"/><rect x="22" y="10" width="16" height="16" fill="#f5c518"/><rect x="26" y="26" width="16" height="16" fill="#6a4a28"/></svg>',
    world: '<svg class="ico" viewBox="0 0 48 48"><rect x="4" y="16" width="40" height="8" fill="#6fbf45"/><rect x="4" y="24" width="40" height="16" fill="#6a4a28"/><rect x="10" y="8" width="6" height="8" fill="#2f6b32"/></svg>',
    record: '<svg class="ico" viewBox="0 0 48 48"><circle cx="24" cy="24" r="14" fill="#1a1404" stroke="#f5c518" stroke-width="3"/><circle cx="24" cy="24" r="6" fill="#e23b3b"/></svg>',
    shot: '<svg class="ico" viewBox="0 0 48 48"><rect x="6" y="12" width="36" height="24" fill="#1c2430" stroke="#f5c518" stroke-width="3"/><circle cx="24" cy="24" r="6" fill="#f5c518"/></svg>',
    player: '<svg class="ico" viewBox="0 0 48 48"><rect x="16" y="6" width="16" height="16" fill="#e0b080"/><rect x="10" y="24" width="28" height="16" fill="#d6e80a"/></svg>',
    guide: '<svg class="ico" viewBox="0 0 48 48"><polygon points="10,8 38,24 10,40" fill="#f5c518"/></svg>',
    controls: '<svg class="ico" viewBox="0 0 48 48"><rect x="6" y="16" width="36" height="16" rx="4" fill="#2a2418" stroke="#f5c518" stroke-width="2"/><circle cx="16" cy="24" r="3" fill="#f5c518"/><circle cx="32" cy="24" r="3" fill="#8dcc55"/></svg>'
  };

  function socialLink(key, item) {
    return '<a href="' + item.url + '" target="_blank" rel="noopener">' +
      icons[key] + "<small>" + item.handle + "</small></a>";
  }

  var header = document.getElementById("header-socials");
  header.innerHTML = socialLink("youtube", config.social.youtube) +
    socialLink("instagram", config.social.instagram) +
    socialLink("facebook", config.social.facebook);

  var community = document.getElementById("community-cards");
  ["youtube", "instagram", "facebook"].forEach(function (key) {
    var item = config.social[key];
    var href = key === "youtube" ? item.subscribe : item.url;
    var action = key === "youtube" ? "Subscribe" : "Follow";
    community.insertAdjacentHTML("beforeend",
      '<article class="card reveal"><div>' + icons[key] + '</div><h3>' + item.name + '</h3><p>' + item.handle + '</p><p>' + item.blurb + '</p><p><a class="btn" href="' + href + '" target="_blank" rel="noopener">' + action + '</a></p></article>');
  });

  var features = document.getElementById("feature-cards");
  config.features.forEach(function (feature) {
    features.insertAdjacentHTML("beforeend",
      '<article class="card feature reveal">' + (featureIcons[feature.icon] || "") +
      '<h3>' + feature.title + '</h3><p>' + feature.text + '</p><span class="pill">' + feature.platforms + '</span></article>');
  });

  function windowsMark() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#f5c518" d="M3 5.5 11 4.3v7.2H3zm9-1.4 9-1.3v8.7h-9zM3 13h8v7.2L3 18.9zm9 0h9v8.7l-9-1.2z"/></svg>';
  }
  function androidMark() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#8dcc55" d="M7 9h10v8a2 2 0 0 1-2 2h-1v3h-2v-3H12v3H10v-3H9a2 2 0 0 1-2-2zm-1 1H4v6h2zm12 0h2v6h-2zM8.5 4.2 7.2 2.6l1.2-.8 1.4 1.7a6 6 0 0 1 4.4 0l1.4-1.7 1.2.8-1.3 1.6A5 5 0 0 1 17 8H7a5 5 0 0 1 1.5-3.8zM9 6.2h.01M15 6.2h.01"/></svg>';
  }

  fetch("downloads/manifest.json").then(function (res) { return res.json(); }).then(function (manifest) {
    var android = manifest.android;
    var windows = manifest.windows;
    document.getElementById("pc-card").innerHTML =
      '<div class="screen"><div class="platform">' + windowsMark() + "Windows</div><h2>PC Launcher</h2>" +
      "<p>MINEPVP for Windows. Unzip it and run MINEPVP.exe.</p>" +
      '<div class="meta">Version ' + windows.versionName + " · " + windows.sizeLabel + " · " + windows.built + "</div>" +
      '<a class="btn" href="' + windows.file + '">Download for PC</a></div>';
    document.getElementById("android-card").innerHTML =
      '<div class="screen"><div class="platform">' + androidMark() + "Android</div><h2>Android Launcher</h2>" +
      "<p>MINEPVP for Android. Package " + android.versionName + ", build " + android.versionCode + ".</p>" +
      '<p class="update-note">If you already have MINEPVP installed, update it — don\'t reinstall.</p>' +
      '<div class="meta">' + android.fileName + " · " + android.sizeLabel + " · " + android.built + "</div>" +
      '<a class="btn" href="' + android.file + '">Download APK</a></div>';
    document.getElementById("foot-android").textContent = "Android · " + android.versionName + " (" + android.sizeLabel + ")";
    document.getElementById("foot-windows").textContent = "Windows · " + windows.versionName + " (" + windows.sizeLabel + ")";
  }).catch(function () {
    document.getElementById("pc-card").textContent = "The Windows release file was not found.";
    document.getElementById("android-card").textContent = "The Android APK was not found.";
  });

  var track = document.getElementById("track");
  fetch("videos.json").then(function (res) { return res.json(); }).then(function (data) {
    var cards = data.videos.map(cardHtml).join("");
    track.innerHTML = cards + cards;
    track.querySelectorAll("button.video").forEach(function (button) {
      button.addEventListener("click", function () { openVideo(button.dataset.id, button.dataset.title); });
    });
  }).catch(function () {
    track.innerHTML = '<p class="card">The video list could not be loaded.</p>';
  });

  function cardHtml(video) {
    var label = video.kind === "short" ? "Short" : "Video";
    return '<button class="card video" type="button" data-id="' + video.id + '" data-title="' + escapeAttr(video.title) + '">' +
      '<img src="https://i.ytimg.com/vi/' + video.id + '/hqdefault.jpg" alt="" loading="lazy">' +
      '<div class="kind">' + label + " · " + video.published + "</div><h3>" + escapeHtml(video.title) + "</h3></button>";
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>]/g, function (ch) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[ch]; });
  }
  function escapeAttr(value) { return escapeHtml(value).replace(/"/g, "&quot;"); }

  var modal = document.getElementById("modal");
  var player = document.getElementById("player");
  function openVideo(id, title) {
    document.getElementById("modal-title").textContent = title;
    player.src = "https://www.youtube.com/embed/" + id + "?autoplay=1&rel=0";
    document.getElementById("open-youtube").href = "https://www.youtube.com/watch?v=" + id;
    modal.classList.add("open");
  }
  function closeVideo() {
    modal.classList.remove("open");
    player.src = "";
  }
  document.getElementById("close-modal").addEventListener("click", closeVideo);
  modal.addEventListener("click", function (event) { if (event.target === modal) closeVideo(); });
  document.addEventListener("keydown", function (event) { if (event.key === "Escape") closeVideo(); });

  function nudge(px) {
    var matrix = new DOMMatrix(getComputedStyle(track).transform);
    track.style.animation = "none";
    track.style.transform = "translateX(" + (matrix.m41 + px) + "px)";
  }
  document.getElementById("next").addEventListener("click", function () { nudge(-280); });
  document.getElementById("prev").addEventListener("click", function () { nudge(280); });

  var world = document.querySelector(".world-video");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("mousemove", function (event) {
      var x = (event.clientX / window.innerWidth - 0.5) * -18;
      var y = (event.clientY / window.innerHeight - 0.5) * -12;
      world.style.setProperty("--px", x + "px");
      world.style.setProperty("--py", y + "px");
    });
    var canvas = document.getElementById("dust");
    var ctx = canvas.getContext("2d");
    var bits = [];
    function size() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    size();
    window.addEventListener("resize", size);
    for (var i = 0; i < 48; i++) bits.push({ x: Math.random(), y: Math.random(), s: 2 + Math.random() * 3, v: 0.15 + Math.random() * 0.4, g: Math.random() > 0.5 });
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      bits.forEach(function (bit) {
        bit.y -= bit.v / 400;
        if (bit.y < 0) bit.y = 1;
        ctx.fillStyle = bit.g ? "rgba(245,197,24,.75)" : "rgba(125,200,80,.7)";
        ctx.fillRect(bit.x * canvas.width, bit.y * canvas.height, bit.s, bit.s);
      });
      requestAnimationFrame(draw);
    }
    draw();
    var floaters = document.getElementById("floaters");
    for (var n = 0; n < 10; n++) {
      var el = document.createElement("span");
      el.className = n % 2 ? "leaf" : "block";
      el.style.left = (Math.random() * 100) + "%";
      el.style.animationDuration = (12 + Math.random() * 10) + "s";
      el.style.animationDelay = (-Math.random() * 12) + "s";
      floaters.appendChild(el);
    }
  }

  window.addEventListener("load", function () {
    setTimeout(function () { document.getElementById("gate").classList.add("hide"); }, 700);
  });
  if (document.readyState === "complete") {
    setTimeout(function () { document.getElementById("gate").classList.add("hide"); }, 700);
  }
})();
