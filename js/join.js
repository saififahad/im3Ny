// SELECTING ALL THE REQUIRED ELEMENTS
// let number = document.querySelector(".lightning-bolt");
// let number2 = document.querySelector(".cloud");
// let number3 = document.querySelector(".recyclable");
// let counter = 0;
// let counter2 = 0;
// let counter3 = 0;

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
  const html = data.map((el) => {
    return `<div class="vacancy-row">
          <div class="row">
            <div class="col-6">
              <div class="vancancy-title">
                <p>${el.attributes.Title}</p>
              </div>
            </div>
            <div class="col-6">
              <div class="apply-btn">
                <a href="vacancies.html?id=${el.id}">Apply</a>
              </div>
            </div>
          </div>
        </div>`;
  });
  console.log(html);

  document.getElementById("vacancy-list").innerHTML = html.join("");
};

const fetchJobs = async () => {
  const res = await fetch(`https://admin.imperium3.com/api/jobs`);
  const data = await res.json();
  //   console.log(data.data);
  appendHtml(data.data);
};

fetchJobs();
