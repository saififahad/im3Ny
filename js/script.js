let input_field = document.getElementById("input_file");
let label = document.querySelector(".label");
input_field.addEventListener("change", function () {
  input_field.style.opacity = "1";
  label.style.color = "transparent";
  input_field.style.color = "#a9a9a9";
});

let params = new URLSearchParams(location.search);
const jobId = params.get("id");

let firstName = document.getElementById("first_name");
let lastName = document.getElementById("last_name");
let email = document.getElementById("user_email");
let mobileNumber = document.getElementById("mobile_num");
let country = document.getElementById("country");
let about = document.getElementById("about");

let uploadData = "";

document.getElementById("input_file").addEventListener("change", async (e) => {
  let resume = e.target.files[0];

  let formData = new FormData();

  formData.append("files", resume);
  const res = await fetch("http://35.173.61.233:1337/api/upload", {
    method: "POST",
    body: formData,
  });
  const resData = await res.json();
  uploadData = resData[0];
});

document.getElementById("applyForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  let data = {
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    mobile: mobileNumber.value,
    resume: `${uploadData.id}`,
    currentCountry: country.value,
    about: about.value,
    job: jobId,
  };

  let senderData = JSON.stringify({
    data: data,
  });
  try {
    const res = await fetch("http://35.173.61.233:1337/api/applicants", {
      method: "POST",
      body: senderData,
      headers: {
        "Content-Type": "application/json",
      },
    });
    const resData = await res.json();

    document.getElementById("modal").innerHTML = `

      <div class="modal-content bg-success text-white">
        <div class="modal-header">
          <h5 class="modal-title" id="exampleModalLabel">Application Status</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body bg-success text-white">
          Application Submitted Successfully
        </div>

      </div>
    `;

    document.getElementById("jobalert").click();
  } catch (err) {
    document.getElementById("modal").innerHTML = `
    
    <div class="modal-content bg-danger text-white">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Application Status</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body bg-danger text-white">
       ${err.message}
      </div>
      
    </div>
  `;
  }

  firstName.value = "";
  lastName.value = "";
  mobileNumber.value = "";
  email.value = "";
  country.value = "";
  about.value = "";
});

const fetchJobs = async () => {
  const res = await fetch(`http://35.173.61.233:1337/api/jobs/${jobId}`);
  const data = await res.json();
  //   console.log(data.data);

  document.getElementById("jobpost-title").innerText =
    data.data.attributes.Title;
};

fetchJobs();
