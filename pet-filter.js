document.getElementById("pet-filter-form").addEventListener("submit", function(e){
    e.preventDefault();

    const breed = document.getElementById("breed").value.toLowerCase();
    const age = document.getElementById("age").value.toLowerCase();
    const size = document.getElementById("size").value.toLowerCase();
    const gender = document.getElementById("gender").value.toLowerCase();
 
    const color = document.getElementById("color").value.toLowerCase();
    const shelter = document.getElementById("shelter").value.toLowerCase();

    const dogs = document.querySelectorAll(".dog-card");

    dogs.forEach(dog => {

        const d = dog.dataset;
        let show = true;

        if(breed && d.breed !== breed) show = false;
        if(age && d.age !== age) show = false;
        if(size && d.size !== size) show = false;
        if(gender && d.gender !== gender) show = false;
        if(color && d.color !== color) show = false;
        if(shelter && d.shelter !== shelter) show = false;

        dog.style.display = show ? "" : "none";
    });
});