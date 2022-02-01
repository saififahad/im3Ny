// SELECTING ALL THE REQUIRED ELEMENTS
let number = document.querySelector(".lightning-bolt");
let number2 = document.querySelector(".cloud");
let number3 = document.querySelector(".recyclable");
let a = document.querySelector(".products-content-2.middle");
let counter = 0;
let counter2 = 0;
let counter3 = 0;

// setInterval(() => {
//   if (counter == 1200) {
//     clearInterval();
//   } else {
//     counter += 1;
//     number.innerHTML = counter + "+";
//   }
// }, 0);
// setInterval(() => {
//   if (counter2 == 60) {
//     clearInterval();
//   } else {
//     counter2 += 1;
//     number2.innerHTML = counter2 + " kg";
//   }
// }, 82);
// setInterval(() => {
//   if (counter3 == 99) {
//     clearInterval();
//   } else {
//     counter3 += 1;
//     number3.innerHTML = counter3 + "%";
//     ("%");
//   }
// }, 49);

const appendHtml = (data) => {
  const desktopHtml = data.map((el) => {
    let desc = el.attributes.description.substring(0, 90);
    let url = "";

    if (el?.attributes?.url) {
      url = el?.attributes?.url;
    } else if (el?.attributes?.attachment?.data?.attributes?.url) {
      url =
        "http://35.173.61.233:1337" +
        el?.attributes?.attachment?.data?.attributes?.url;
    } else {
      url = `/news.html?id=${el.id}`;
    }

    let imgUrl =
      "http://35.173.61.233:1337" +
      el?.attributes?.cover?.data?.attributes?.formats?.medium?.url;

    let date = new Date(el.attributes.publishedAt);
    date = date.toLocaleDateString("en-IN");

    return ` <div class="col-sm-4 col-md-4 col-lg-3">
  
        <div class="news-card-wrapper">
        <div class="news-card">
        <a href=${url}>
            <img src=${imgUrl} class="img-fluid w-100 home-news-img" alt="lithium_ion_batteries ">
            <div class="news-card-content">
            <h2 class="news-card-date">${date}</h2>
            <h2 class="news-card-heading">${el.attributes.Title.substring(
              0,
              30
            )}</h2>
           
            <p class="news-card-paragraph">
            ${desc}
            </p>
                <div class="arrow">
                    <i class="fas fa-arrow-right"></i>
                </div>
            </div>
            </a>
        </div>
        </div>
       
    </div>`;
  });

  document.getElementById("news-desktop").innerHTML = desktopHtml;

  const mobileHtml = data.map((el, i) => {
    let html = "";
    let desc = el.attributes.description.substring(0, 130);
    let url = "";
    if (el?.attributes?.url) {
      url = el?.attributes?.url;
    } else if (el?.attributes?.attachment?.data?.attributes?.url) {
      url =
        "http://35.173.61.233:1337" +
        el?.attributes?.attachment?.data?.attributes?.url;
    } else {
      url = `/news.html?id=${el.id}`;
    }

    let imgUrl =
      "http://35.173.61.233:1337" +
      el?.attributes?.cover?.data?.attributes?.formats?.medium?.url;

    let date = new Date(el.attributes.publishedAt);
    date = date.toLocaleDateString("en-IN");

    if (i === 0) {
      html += `<div class="carousel-item active">
            <div class="news-card">
            <a href=${url}>
                <div class="row">
                    <div class="col-12">
                        <img src=${imgUrl} class="d-block w-100" alt="li-ion-batteries">
                    </div>
                    <div class="col-12">
                        <div class="news-card-content ">
                        <h2 class="news-card-date">${date}</h2>
                        <h2 class="news-card-heading">${el.attributes.Title.substring(
                          0,
                          30
                        )}</h2>
                       
                        <p class="news-card-paragraph">
                        ${desc}
                        </p>
                            <div class="arrow ">
                                <i class="fas fa-arrow-right "></i>
                            </div>
                        </div>
                    </div>
                </div>
                <a href="/news.html?id=${el.id}">
            </div>
        </div>`;
    } else {
      html += `<div class="carousel-item">
          <div class="news-card">
          <a href=${url}>
              <div class="row">
                  <div class="col-12">
                      <img src=${imgUrl} class="d-block w-100" alt="li-ion-batteries">
                  </div>
                  <div class="col-12">
                      <div class="news-card-content ">
                      <h2 class="news-card-date">${date}</h2>
                      <h2 class="news-card-heading">${el.attributes.Title.substring(
                        0,
                        30
                      )}</h2>
                     
                      <p class="news-card-paragraph">
                      ${desc}
                      </p>
                          <div class="arrow ">
                              <i class="fas fa-arrow-right "></i>
                          </div>
                      </div>
                  </div>
              </div>
              </a>
          </div>
      </div>`;
    }
    return html;
  });

  document.getElementById("news-mobile").innerHTML = mobileHtml;
};

const fetchNews = async () => {
  document.getElementById(
    "news-desktop"
  ).innerHTML = `<div class="d-flex justify-content-center">
  <div class="spinner-border" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>`;
  document.getElementById(
    "news-mobile"
  ).innerHTML = `<div class="d-flex justify-content-center">
  <div class="spinner-border" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>`;
  const res = await fetch(
    `http://35.173.61.233:1337/api/news-and-medias?pagination[limit]=3&populate=%2A`
  );

  const data = await res.json();
  setTimeout(() => {
    appendHtml(data.data);
  }, 3000);
};
fetchNews();
let flag = false;
let statics = document.querySelector(".products");
window.addEventListener("scroll", function () {
  if (window.scrollY >= statics.clientHeight + 400) {
    if (flag == false) {
      flag = true;
      counter = 0;
      const timer1 = setInterval(() => {
        if (counter == 1200) {
          clearInterval(timer1);
        } else {
          counter += 2;
          number.innerHTML = counter + "+";
        }
      }, 1);
      setInterval(() => {
        if (counter2 == 60) {
          clearInterval();
        } else {
          counter2 += 1;
          number2.innerHTML = counter2 + " kg";
        }
      }, 44);
      setInterval(() => {
        if (counter3 == 99) {
          clearInterval();
        } else {
          counter3 += 1;
          number3.innerHTML = counter3 + "%";
          ("%");
        }
      }, 28);
    }
  }
});
