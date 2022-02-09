let params = new URLSearchParams(location.search);
const newsId = params.get("id");

const fetchNews = async () => {
  document.getElementById(
    "news-image-container"
  ).innerHTML = `<div class="d-flex justify-content-center">
  <div class="spinner-border" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>`;

  const res = await fetch(
    `http://35.173.61.233:1337/api/news-and-medias/${newsId}?populate=%2A`
  );
  let resData = await res.json();
  let data = resData.data;
  console.log(data);
  let date = new Date(data.attributes.published);
  let y = new Date(date).toDateString().split(' ');
  date = y[1] + ' ' + y[2] + ',' + y[3];

  var md = new Remarkable();
  const markdown = md.render(data.attributes.description);
  console.log(markdown);

  document.getElementById("news-title").innerHTML = data.attributes.Title;
  document.getElementById("news-date").innerHTML = `Published on : ${date}`;
  document.getElementById(
    "news-image-container"
  ).innerHTML = `<img src="" alt="" id="news-image" />`;

  document.getElementById("news-image").src =
    "http://35.173.61.233:1337" +
    data.attributes.cover.data.attributes.formats.large.url;

  document.getElementById("news").innerHTML = markdown;
};

fetchNews();
