// cards model
let cardsModel = [
  {
    id: 0,
    newArrival: false,
    img: "./assets/sources/landing-page/card1.png",
    title: "Barberton Daisy",
    price: "$119.00",
  },
  {
    id: 1,
    newArrival: false,
    img: "./assets/sources/landing-page/card2.png",
    title: "Angel Wing Begonia",
    price: "$169.00",
  },
  {
    id: 2,
    newArrival: false,
    img: "./assets/sources/landing-page/card3.png",
    title: "African Violet",
    price: "$199.00",
  },
  {
    id: 3,
    newArrival: false,
    img: "./assets/sources/landing-page/card4.png",
    title: "Beach Spider Lily",
    price: "$129.00",
  },
  {
    id: 4,
    newArrival: false,
    img: "./assets/sources/landing-page/card5.png",
    title: "Blushing Bromeliad",
    price: "$139.00",
  },
  {
    id: 5,
    newArrival: false,
    img: "./assets/sources/landing-page/card6.png",
    title: "Aluminum Plant",
    price: "$179.00",
  },
  {
    id: 6,
    newArrival: false,
    img: "./assets/sources/landing-page/card7.png",
    title: "Bird's Nest Fern",
    price: "$99.00",
  },
  {
    id: 7,
    newArrival: false,
    img: "./assets/sources/landing-page/card8.png",
    title: "Broadleaf Lady Palm",
    price: "$59.00",
  },
  {
    id: 8,
    newArrival: false,
    img: "./assets/sources/landing-page/card9.png",
    title: "Chinese Evergreen",
    price: "$39.00",
  },
  {
    id: 0,
    newArrival: false,
    img: "./assets/sources/landing-page/card1.png",
    title: "Barberton Daisy",
    price: "$119.00",
  },
  {
    id: 1,
    newArrival: false,
    img: "./assets/sources/landing-page/card2.png",
    title: "Angel Wing Begonia",
    price: "$169.00",
  },
  {
    id: 2,
    newArrival: false,
    img: "./assets/sources/landing-page/card3.png",
    title: "African Violet",
    price: "$199.00",
  },
  {
    id: 3,
    newArrival: false,
    img: "./assets/sources/landing-page/card4.png",
    title: "Beach Spider Lily",
    price: "$129.00",
  },
  {
    id: 4,
    newArrival: true,
    img: "./assets/sources/landing-page/card5.png",
    title: "Blushing Bromeliad",
    price: "$139.00",
  },
  {
    id: 5,
    newArrival: false,
    img: "./assets/sources/landing-page/card6.png",
    title: "Aluminum Plant",
    price: "$179.00",
  },
  {
    id: 6,
    newArrival: true,
    img: "./assets/sources/landing-page/card7.png",
    title: "Bird's Nest Fern",
    price: "$99.00",
  },
  {
    id: 7,
    newArrival: false,
    img: "./assets/sources/landing-page/card8.png",
    title: "Broadleaf Lady Palm",
    price: "$59.00",
  },
  {
    id: 8,
    newArrival: false,
    img: "./assets/sources/landing-page/card9.png",
    title: "Chinese Evergreen",
    price: "$39.00",
  },
];

// hamburger menu animation
const barContainer = document.querySelector(".bar-container");
const barMenu = document.querySelector(".bar-menu");

barContainer.addEventListener("click", () => {
  barContainer.classList.toggle("opened");
  barMenu.classList.toggle("opened");
});

// image animation
const imgWrapper = document.querySelectorAll(".main-img-wrappers");

let activeIndex = 0;
setInterval(() => {
  const nextIndex =
    activeIndex + 1 <= imgWrapper.length - 1 ? activeIndex + 1 : 0;
  const inactiveRightIndex =
    nextIndex + 1 <= imgWrapper.length - 1 ? nextIndex + 1 : 0;

  const inactiveLeft = document.querySelector(`[data-index="${activeIndex}"]`);
  const active = document.querySelector(`[data-index="${nextIndex}"]`);
  const inactiveRight = document.querySelector(
    `[data-index="${inactiveRightIndex}"]`
  );

  active.dataset.status = "active";
  inactiveLeft.dataset.status = "inactive-left";
  inactiveRight.dataset.status = "inactive-right";

  activeIndex = nextIndex;
}, 4000);

// image move/queue shower
const imgQueueBox = document.querySelector(".main-img-queue-shower");
const imgQueuePoint = document.querySelectorAll(".img-queue-point");
const imgUnique = document.querySelector(".img-unique-point");

let newIndex = 0;
setInterval(() => {
  const nextIndex = newIndex + 1 <= imgQueuePoint.length - 1 ? newIndex + 1 : 0;

  imgUnique.style.transform = `translateX(${16 * nextIndex}px)`;
  imgUnique.style.height = "5px";
  imgUnique.style.width = "1px";
  imgUnique.style.marginLeft = "5px";
  setTimeout(() => {
    imgUnique.style.width = "12px";
    imgUnique.style.height = "12px";
    imgUnique.style.marginLeft = "0px";
  }, 150);
  newIndex = nextIndex;
}, 4000);

// cards container -- creating

const cardsContainer = document.querySelector(".cards-container");

const cardsCategoryWrapper = document.createElement("div");
cardsCategoryWrapper.className = "cards-category-wrapper";
cardsContainer.append(cardsCategoryWrapper);

const categoryBtnWrapper = document.createElement("div");
categoryBtnWrapper.className = "category-btn-wrapper";
cardsCategoryWrapper.appendChild(categoryBtnWrapper);

const filterWrapper = document.createElement("div");
filterWrapper.className = "filter-wrapper";
cardsCategoryWrapper.appendChild(filterWrapper);

for (let i = 0; i < 3; i++) {
  let categoryBtn = document.createElement("button");
  categoryBtn.className = "category-btn";
  categoryBtnWrapper.appendChild(categoryBtn);
}
const categoryBtn = document.querySelectorAll(".category-btn");
categoryBtn[0].innerText = "All Plants";
categoryBtn[1].innerText = "New Arrivals";
categoryBtn[1].onclick = () => {
  view(cardsModel.filter((e) => e.newArrival))
}
categoryBtn[0].onclick = () => {
  view()
}
categoryBtn[2].innerText = "Sale";
categoryBtn[0].classList.add("active");
categoryBtn[0].dataset.status = "active";
categoryBtn[1].dataset.status = "inactive";
categoryBtn[2].dataset.status = "inactive";

// categoryBtn -- animations
categoryBtn.forEach((item, index, array) => {
  array[index].addEventListener("click", () => {
    if (array[index].dataset.status == "inactive") {
      categoryBtn.forEach((item, index, array) => {
        array[index].classList.remove("active");
        array[index].dataset.status = "inactive";
      });
      array[index].classList.toggle("active");
      array[index].dataset.status = "active";
    } else {
      categoryBtn.forEach((item, index, array) => {
        array[index].dataset.status = "inactive";
      });
      array[index].classList.remove("active");
      array[0].dataset.status = "active";
      array[0].classList.add("active");
    }
  });
});

// filterWrapper -- creating inside
const filterHoverWrapper = document.createElement("div");
filterHoverWrapper.className = "filter-hover-wrapper";
filterWrapper.appendChild(filterHoverWrapper);

const sortByWord = document.createElement("span");
sortByWord.innerText = "Sort by: ";
filterHoverWrapper.appendChild(sortByWord);

const filterWord = document.createElement("span");
filterWord.className = "filter-word";
filterHoverWrapper.appendChild(filterWord);

const filterIcon = document.createElement("i");
filterIcon.className = "fa-solid fa-chevron-down filter-icon";
filterHoverWrapper.appendChild(filterIcon);

const filterPopUp = document.createElement("div");
filterPopUp.className = "filter-pop-up";
filterWrapper.appendChild(filterPopUp);

for (let i = 0; i < 3; i++) {
  let filterPoint = document.createElement("div");
  filterPoint.className = "filter-point";
  filterPopUp.appendChild(filterPoint);
}
const filterPoint = document.querySelectorAll(".filter-point");
filterPoint[0].innerText = "Default sorting";

const filterSortingWord1 = document.createElement("span");
filterPoint[1].appendChild(filterSortingWord1);
filterSortingWord1.innerText = "By price";
const filterSortingIcon1 = document.createElement("i");
filterSortingIcon1.className = "fa-solid fa-arrow-down-short-wide";
filterPoint[1].appendChild(filterSortingIcon1);
const filterSortingWord2 = document.createElement("span");
filterPoint[2].appendChild(filterSortingWord2);
filterSortingWord2.innerText = "By price";
const filterSortingIcon2 = document.createElement("i");
filterSortingIcon2.className = "fa-solid fa-arrow-down-wide-short";
filterPoint[2].appendChild(filterSortingIcon2);

// filterWrapper -- animations
filterPoint[0].dataset.status = "active";
filterPoint[1].dataset.status = "inactive";
filterPoint[2].dataset.status = "inactive";

for (let i = 0; i < filterPoint.length - 1; i++) {
  if (filterPoint[i].dataset.status == "active") {
    filterWord.innerHTML = filterPoint[i].innerHTML;
  }
}

filterWrapper.addEventListener("click", () => {
  filterPopUp.classList.toggle("active");
  filterIcon.classList.toggle("active");
  filterWrapper.classList.toggle("active");
});

filterPoint.forEach((item, index, array) => {
  array[index].addEventListener("click", () => {
    filterPoint.forEach((item, index, array) => {
      array[index].dataset.status = "inactive";
    });
    array[index].dataset.status = "active";
    if (filterPoint[index].dataset.status == "active") {
      filterWord.innerHTML = filterPoint[index].innerHTML;
    }
  });
});

// cards -- creating
const cardsWrapper = document.createElement("div");
cardsWrapper.className = "cards-wrapper";
cardsContainer.append(cardsWrapper);
function view(model = cardsModel) {
  cardsWrapper.innerHTML = "";
  console.log(model);
  for (let i = 0; i < model.length; i++) {
    let card = document.createElement("div");
    card.className = "card";
    cardsWrapper.append(card);

    let cardImgWrapper = document.createElement("div");
    cardImgWrapper.className = "card-img-wrapper";
    card.appendChild(cardImgWrapper);

    let cardImg = new Image();
    cardImg.className = "card-img";
    cardImg.src = model[i].img;
    cardImg.alt = "card Image";
    cardImgWrapper.appendChild(cardImg);

    let cardTitle = document.createElement("div");
    cardTitle.className = "card-title";
    card.appendChild(cardTitle);
    cardTitle.innerText = model[i].title;

    let cardPrice = document.createElement("div");
    cardPrice.className = "card-price";
    card.appendChild(cardPrice);
    cardPrice.innerText = model[i].price;
  }
}

view()

const card = document.querySelectorAll(".card");

// cards -- filtering
let priceModel = [];
cardsModel.forEach((item, index, array) => {
  cardsModel[index].price = Number(
    cardsModel[index].price.slice(1, cardsModel[index].price.length)
  );
  priceModel.push(cardsModel[index].price);
});

priceModel.sort((a, b) => a - b);
const cardPrice = document.querySelectorAll(".card-price");

filterPoint.forEach((item, index, array) => {
  array[index].addEventListener("click", () => {
    if (index == 0) {
      card.forEach((item, index, array) => {
        array[index].style.order = `${index + 1}`;
      });
    } else if (index == 1) {
      cardPrice.forEach((item, index, array) => {
        for (let i = 0; i < cardsModel.length; i++) {
          let cardPriceNumber = Number(
            array[index].innerText.slice(1, array[index].length)
          );
          if (cardPriceNumber == priceModel[i]) {
            card[index].style.order = `${i}`;
          }
        }
      });
      console.log(priceModel);
    } else if (index == 2) {
      cardPrice.forEach((item, index, array) => {
        for (let i = 0; i < cardsModel.length; i++) {
          let cardPriceNumber = Number(
            array[index].innerText.slice(1, array[index].length)
          );
          if (cardPriceNumber == priceModel[i]) {
            card[index].style.order = `${cardsModel.length - i}`;
          }
        }
      });
      console.log(priceModel);
    }
  });
});
