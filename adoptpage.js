document.getElementById("adoptionForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let isValid = true;

  function validate(id, message) {
    const input = document.getElementById(id);
    const error = input.nextElementSibling;

    if (input.value.trim() === "") {
      input.classList.add("error-border");
      error.textContent = message;
      isValid = false;
    } else {
      input.classList.remove("error-border");
      error.textContent = "";
    }
  }

  validate("firstName", "First name is required");
  validate("lastName", "Last name is required");
  validate("address", "Address is required");
  validate("city", "City is required");
  validate("state", "State is required");
  validate("zip", "Zip code is required");
  validate("phone", "Phone is required");
  validate("email", "Email is required");

  // যদি সব valid হয়
  if (isValid) {
    const formData = {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      address: document.getElementById("address").value,
      city: document.getElementById("city").value,
      state: document.getElementById("state").value,
      zip: document.getElementById("zip").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      animal: document.getElementById("animal").value
    };

    console.log(formData);

    alert("Form submitted successfully!");

    // 👉 Backend e pathanor jonno ready
    // fetch("/api/adoption", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(formData)
    // });

  }
});