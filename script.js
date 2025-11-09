document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contactForm");

  form.addEventListener(
    "submit",
    function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        alert("⚠ Semua form perlu diisi terlebih dahulu!");
      } else {
        event.preventDefault();
        alert("Pesan berhasil dikirim! Terima kasih :)");
        form.reset();
        form.classList.remove("was-validated");
      }
      form.classList.add("was-validated");
    },
    false
  );
});
