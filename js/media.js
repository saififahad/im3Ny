let asc = true;

const arrow = document.getElementById("down-arrow");
arrow.addEventListener("click", function () {
  arrow.classList.toggle("active");

  if (asc === true) {
    asc = false;

    fetchNews(
      "https://admin.imperium3.com/api/news-and-medias?sort[0]=published%3Aasc&populate=%2A"
    );
  } else {
    asc = true;
    fetchNews();
  }
});

const appendHtml = (data) => {
  // console.log(data);
  const desktopHtml = data.map((el) => {
    let url = "";

    if (el?.attributes?.url) {
      url = el?.attributes?.url;
    } else if (el?.attributes?.attachment?.data?.attributes?.url) {
      url =
        "https://admin.imperium3.com" +
        el?.attributes?.attachment?.data?.attributes?.url;
    } else {
      url = `/news.html?id=${el.id}`;
    }
    let date = new Date(el.attributes.published);
    let y = new Date(date).toDateString().split(" ");
    date = y[1] + " " + y[2] + "," + y[3];

    let imgUrl =
      "https://admin.imperium3.com" +
      el?.attributes?.cover?.data?.attributes?.formats?.medium?.url;
    return ` <div class="media-card">
    <div class="row">
    
      <div class="col-sm-4 col-md-4 col-lg-3">
        <div class="card-img">
          <img
            src=${imgUrl}
            class="w-100"
            alt="batteries"
          />
        </div>
      </div>
      <div class="col-sm-8 col-md-8 col-lg-9 news-card-media">
      <a href=${url}>
        <div class="media-card-content">
          <h2 class="news-card-date">${date}</h2>
          <h2 class="news-card-heading">${el.attributes.Title}</h2>
         
          <p class="news-card-paragraph">
          ${el.attributes.description.substring(0, 370) + "..."}
          </p>
          <div class="arrow text-end">
            <i class="fas fa-arrow-right"></i>
          </div>
        </div>
        </a>
      </div>
    </div>
  </div>`;
  });

  // console.log(desktopHtml);

  document.getElementById("media-card-desktop").innerHTML = desktopHtml;

  const mobileHtml = data.map((el, i) => {
    let url = "";

    if (el?.attributes?.url) {
      url = el?.attributes?.url;
    } else if (el?.attributes?.attachment?.data?.attributes?.url) {
      url =
        "https://admin.imperium3.com" +
        el?.attributes?.attachment?.data?.attributes?.url;
    } else {
      url = `/news.html?id=${el.id}`;
    }

    let imgUrl =
      "https://admin.imperium3.com" +
      el?.attributes?.cover?.data?.attributes?.formats?.medium?.url;
    let html = "";

    let date = new Date(el.attributes.published);
    let y = new Date(date).toDateString().split(" ");
    date = y[1] + " " + y[2] + "," + y[3];

    if (i === 0) {
      html += `  <div class="carousel-item active">
      <div class="row news-card-media">
      <a href=${url}>
        <div class="col-12">
          <div class="card-img">
            <img
            src=${imgUrl}
              alt="batteries"
              class="w-100"
            />
          </div>
        </div>
        <div class="col-12">
          <div class="media-card-content">
          <h2 class="news-card-date">${date}</h2>
          <h2 class="news-card-heading">${
            el.attributes.Title.substring(0, 30) + "..."
          }</h2>
         
          <p class="news-card-paragraph">
          ${el.attributes.description.substring(0, 130) + "..."}
          </p>
            <div class="arrow text-end">
              <i class="fas fa-arrow-right"></i>
            </div>
          </div>
        </div>
      </div>
      </a>
    </div>`;
    } else {
      html += ` <div class="carousel-item">
      <div class="row news-card-media">
      <a href=${url}>
        <div class="col-12">
          <div class="card-img">
            <img
            src=${imgUrl}
              alt="batteries"
              class="w-100"
            />
          </div>
        </div>
        <div class="col-12">
          <div class="media-card-content">
          <h2 class="news-card-date">${date}</h2>
          <h2 class="news-card-heading">${
            el.attributes.Title.substring(0, 30) + "..."
          }</h2>
         
          <p class="news-card-paragraph">
          ${el.attributes.description.substring(0, 130) + "..."}
          </p>
            <div class="arrow text-end">
              <i class="fas fa-arrow-right"></i>
            </div>
          </div>
        </div>
      </div>
      </a>
    </div>`;
    }
    return html;
  });

  document.getElementById("media-card-mobile").innerHTML = mobileHtml;
};

const fetchNews = async (
  url = "https://admin.imperium3.com/api/news-and-medias?sort[0]=published%3Adesc&populate=%2A"
) => {
  document.getElementById(
    "media-card-desktop"
  ).innerHTML = `<div class="d-flex justify-content-center">
  <div class="spinner-border" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>`;
  document.getElementById(
    "media-card-mobile"
  ).innerHTML = `<div class="d-flex justify-content-center">
  <div class="spinner-border" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>`;
  const res = await fetch(url);
  const data = await res.json();
  // console.log(data.data);
  appendHtml(data.data);
};
fetchNews();
