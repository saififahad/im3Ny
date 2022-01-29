const arrow = document.getElementById("down-arrow");
arrow.addEventListener("click", function () {
  arrow.classList.toggle("active");
});

const appendHtml = (data) => {
  // console.log(data);
  const desktopHtml = data.map((el) => {
    return ` <div class="media-card">
    <div class="row">
    
      <div class="col-sm-3">
        <div class="card-img">
          <img
            src="/assets/images/latest_news_card.webp"
            class="w-100"
            alt="batteries"
          />
        </div>
      </div>
      <div class="col-sm-9 news-card-media">
      <a href="/news.html?id=${el.id}">
        <div class="media-card-content">
          <h2 class="news-card-heading">${el.attributes.Title}</h2>
         
          <p class="news-card-paragraph">
          ${el.attributes.description}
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
    let html = "";

    if (i === 0) {
      html += `  <div class="carousel-item active">
      <div class="row news-card-media">
      <a href="/news.html?id=${el.id}">
        <div class="col-12">
          <div class="card-img">
            <img
              src="assets/images/latest_news_card.webp"
              alt="batteries"
              class="w-100"
            />
          </div>
        </div>
        <div class="col-12">
          <div class="media-card-content">
          <h2 class="news-card-heading">${el.attributes.Title}</h2>
          <p class="news-card-paragraph">
          ${el.attributes.description}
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
      <a href="/news.html?id=${el.id}">
        <div class="col-12">
          <div class="card-img">
            <img
              src="assets/images/latest_news_card.webp"
              alt="batteries"
              class="w-100"
            />
          </div>
        </div>
        <div class="col-12">
          <div class="media-card-content">
          <h2 class="news-card-heading">${el.attributes.Title}</h2>
          <p class="news-card-paragraph">
          ${el.attributes.description}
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

const fetchNews = async () => {
  console.log("called");
  const res = await fetch(`http://35.173.61.233:1337/api/news-and-medias`);
  const data = await res.json();
  // console.log(data.data);
  appendHtml(data.data);
};
fetchNews();
