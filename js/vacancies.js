let params = new URLSearchParams(location.search);
const jobId = params.get("id");

// var support = (function () {
//   if (!window.DOMParser) return false;
//   var parser = new DOMParser();
//   try {
//     parser.parseFromString("x", "text/html");
//   } catch (err) {
//     return false;
//   }
//   return true;
// })();

var textToHTML = function (str) {
  // check for DOMParser support
  // if (support) {
  var parser = new DOMParser();
  var doc = parser.parseFromString(str, "text/html");
  return doc.body.innerHTML;
  // }

  // Otherwise, create div and append HTML
  // var dom = document.createElement("div");
  // dom.innerHTML = str;
  // console.log(dom);
  // console.log(dom);
  // return dom;
};

const appendInHtml = (data) => {
  // console.log(data.attributes.about);
  document.getElementById(
    "job-title"
  ).innerText = `position title: ${data.attributes.Title}`;

  document.getElementById(
    "job-department"
  ).innerText = `Department:  ${data.attributes.department}`;

  document.getElementById(
    "job-location"
  ).innerText = `Location: Endicott, New York: ${data.attributes.location}`;

  document.getElementById(
    "job-reporting"
  ).innerText = `Location: Endicott, New York: ${data.attributes.reportsTo}`;

  // convert HTML to Markdown
  const markdown = textToHTML(data.attributes.about);
  console.log(markdown);

  // var doc =new DOMParser();
  // parseFromString();
  document.getElementById("job-about").innerHTML = markdown;
};

const fetchJobs = async () => {
  const res = await fetch(`http://35.173.61.233:1337/api/jobs/${jobId}`);
  const data = await res.json();
  //   console.log(data.data);
  appendInHtml(data.data);
};
if (jobId) {
  fetchJobs();
}
