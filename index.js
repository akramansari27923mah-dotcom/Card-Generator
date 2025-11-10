let form = document.querySelector("form");
let imageUrl = document.querySelector("#imageUrl");
let fullname = document.querySelector("#fullname");
let email = document.querySelector("#email");
let role = document.querySelector("#role");

const userManager = {
  users: [],

  init: function () {
    form.addEventListener("submit", this.formSubmit.bind(this));
  },

  formSubmit: function (e) {
    e.preventDefault();
    this.addUser();
    this.renderUi();
  },

  addUser: function () {
    this.users.push({
      id: Date.now(), 
      imageUrl: imageUrl.value,
      fullname: fullname.value,
      email: email.value,
      role: role.value,
    });
    form.reset();
  },

  renderUi: function () {
    const cardsContainer = document.querySelector(".cards");
    cardsContainer.innerHTML = ""; // clear old cards

    this.users.forEach((user) => {
      const card = document.createElement("div");
      card.classList.add("profile-card");
      card.setAttribute("data-id", user.id); // store id

      const img = document.createElement("img");
      img.src = user.imageUrl;
      img.alt = "Profile Photo";

      const name = document.createElement("h3");
      name.textContent = user.fullname;

      const email = document.createElement("p");
      email.textContent = user.email;

      const role = document.createElement("span");
      role.classList.add("role");
      role.textContent = user.role;

      const btn = document.createElement("button");
      btn.textContent = "Remove";
      btn.classList.add("remove-btn");

      card.append(img, name, email, role, btn);
      cardsContainer.appendChild(card);
    });

   
    this.removeUser();
  },

  removeUser: function () {
    const cardsContainer = document.querySelector(".cards");

    cardsContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("remove-btn")) {
        const card = e.target.closest(".profile-card");
        const id = Number(card.getAttribute("data-id"));

     
        this.users = this.users.filter((user) => user.id !== id);

       
        card.remove();
      }
    });
  },
};

userManager.init();
