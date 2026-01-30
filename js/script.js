// WELCOME TEXT (for index.html)
const name = prompt("Enter your name:");
const welcomeText = document.getElementById("welcomeText");

if (welcomeText && name) {
  welcomeText.textContent = "Hi " + name + ", Welcome To Seiko Website";
}

// FORM HANDLER
const form = document.getElementById("contactForm");
const resultBox = document.getElementById("resultBox");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const tgl = document.getElementById("tgl").value;
    const pesan = document.getElementById("pesan").value;
    const jk = document.querySelector('input[name="jk"]:checked').value;

    if (nama === "" || tgl === "" || pesan === "") {
      alert("All fields must be filled!");
      return;
    }

    const now = new Date();

    resultBox.innerHTML = `
      <p><b>Current time:</b> ${now}</p>
      <p><b>Name:</b> ${nama}</p>
      <p><b>Date of Birth:</b> ${tgl}</p>
      <p><b>Gender:</b> ${jk}</p>
      <p><b>Message:</b> ${pesan}</p>
    `;
  });
}
