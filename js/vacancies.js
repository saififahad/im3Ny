let params = new URLSearchParams(location.search);
const jobId = params.get("id");

document.getElementById("apply-now-btn").href = `joincontact.html?id=${jobId}`;

const appendInHtml = (data) => {
  // console.log(data.attributes.about);
  document.getElementById(
    "job-title"
  ).innerText = `Position Title: ${data.attributes.Title}`;
  document.getElementById(
    "job-title-top"
  ).innerText = `${data.attributes.Title}`;

  document.getElementById("linkedin-btn").href = `${data.attributes.linkedin}`;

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
  document.getElementById(
    "job-about"
  ).innerHTML = `<div class="d-flex justify-content-center">
  <div class="spinner-border" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>`;
  const res = await fetch(`https://admin.imperium3.com/api/jobs/${jobId}`);
  const data = await res.json();
  //   console.log(data.data);
  appendInHtml(data.data);
};
if (jobId) {
  fetchJobs();
}
