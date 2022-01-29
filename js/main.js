// SELECTING ALL THE REQUIRED ELEMENTS
let number = document.querySelector(".lightning-bolt");
let number2 = document.querySelector(".cloud");
let number3 = document.querySelector(".recyclable");
let a = document.querySelector(".products-content-2.middle");
let counter = 0;
let counter2 = 0;
let counter3 = 0;

setInterval(() => {
  if (counter == 1200) {
    clearInterval();
  } else {
    counter += 1;
    number.innerHTML = counter + "+";
  }
}, 0);
setInterval(() => {
  if (counter2 == 60) {
    clearInterval();
  } else {
    counter2 += 1;
    number2.innerHTML = counter2 + " kg";
  }
}, 82);
setInterval(() => {
  if (counter3 == 99) {
    clearInterval();
  } else {
    counter3 += 1;
    number3.innerHTML = counter3 + "%";
    ("%");
  }
}, 49);

const appendHtml = (data) => {
  console.log(data);
  const desktopHtml = data.map((el) => {
    return ` <div class="col-sm-4 col-md-4 col-lg-3">
  
        <div class="news-card-wrapper">
        <div class="news-card">
        <a href="/news.html?id=${el.id}">
            <img src="assets/images/latest_news_card.webp" class="img-fluid w-100" alt="lithium_ion_batteries ">
            <div class="news-card-content">
                <h2 class="news-card-heading">${el.attributes.Title}</h2>
                <p class="news-card-paragraph">${el.attributes.description}</p>
                <div class="arrow">
                    <i class="fas fa-arrow-right"></i>
                </div>
            </div>
            </a>
        </div>
        </div>
       
    </div>`;
  });

  console.log(desktopHtml);

  document.getElementById("news-desktop").innerHTML = desktopHtml;

  const mobileHtml = data.map((el, i) => {
    let html = "";

    if (i === 0) {
      html += `<div class="carousel-item active">
            <div class="news-card">
            <a href="/news.html?id=${el.id}">
                <div class="row">
                    <div class="col-12">
                        <img src="/assets/images/latest_news_card.webp" class="d-block w-100" alt="li-ion-batteries">
                    </div>
                    <div class="col-12">
                        <div class="news-card-content ">
                        <h2 class="news-card-heading">${el.attributes.Title}</h2>
                        <p class="news-card-paragraph">${el.attributes.description}</p>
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
          <a href="/news.html?id=${el.id}">
              <div class="row">
                  <div class="col-12">
                      <img src="/assets/images/latest_news_card.webp" class="d-block w-100" alt="li-ion-batteries">
                  </div>
                  <div class="col-12">
                      <div class="news-card-content ">
                      <h2 class="news-card-heading">${el.attributes.Title}</h2>
                      <p class="news-card-paragraph">${el.attributes.description}</p>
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
  console.log("called");
  const res = await fetch(`http://35.173.61.233:1337/api/news-and-medias`);
  const data = await res.json();
  console.log(data.data);
  appendHtml(data.data);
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
