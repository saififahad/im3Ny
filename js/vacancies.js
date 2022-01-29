let params = new URLSearchParams(location.search);
const jobId = params.get("id");

document.getElementById("apply-now-btn").href = `joincontact.html?id=${jobId}`;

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
  ).innerText = `Location:  ${data.attributes.location}`;

  document.getElementById(
    "job-reporting"
  ).innerText = `Reports To :  ${data.attributes.reportsTo}`;

  // convert HTML to Markdown

  var md = new Remarkable();
  const markdown = md.render(data.attributes.about);
  console.log(markdown);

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
