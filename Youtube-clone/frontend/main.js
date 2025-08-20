const API_URL = "/api/videos";

function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

if (document.getElementById("video-list")) {
  fetch(API_URL)
    .then(res => res.json())
    .then(videos => {
      const container = document.getElementById("video-list");
      videos.forEach(v => {
        const link = document.createElement("a");
        link.href = v.type === "short"
          ? `shorts.html?id=${v.id}`
          : `watch.html?id=${v.id}`;
        link.innerText = v.title;
        container.appendChild(link);
        container.appendChild(document.createElement("br"));
      });
    });
}

if (document.getElementById("video-player")) {
  const id = getQueryParam("id");
  fetch(`${API_URL}/${id}`)
    .then(res => res.json())
    .then(video => {
      document.getElementById("video-title").innerText = video.title;
      document.getElementById("video-player").src = `/uploads/${video.filename}`;
    });
}

if (document.getElementById("short-player")) {
  const id = getQueryParam("id");
  fetch(`${API_URL}/${id}`)
    .then(res => res.json())
    .then(short => {
      document.getElementById("short-title").innerText = short.title;
      document.getElementById("short-player").src = `/uploads/${short.filename}`;
    });
}

if (document.getElementById("uploadForm")) {
  document.getElementById("uploadForm").addEventListener("submit", e => {
    e.preventDefault();
    const formData = new FormData(e.target);

    fetch(`${API_URL}/upload`, {
      method: "POST",
      body: formData
    })
      .then(res => res.json())
      .then(result => {
        document.getElementById("result").innerText = result.message;
      });
  });
}
