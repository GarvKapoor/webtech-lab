document.addEventListener("DOMContentLoaded", () => {
  // Data to inject after the card border & placeholders load
  const cardData = {
    imageSrc: "laptop.jpg", // Replace with your local laptop image path
    title: "Lorem ipsum dolor sit amet",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
    pfpSrc: "pfp.jpeg", // Replace with your local profile image path
    author: "John Doe"
  };

  // Simulate loading delay (1.5 seconds) so the border & placeholders appear first
  setTimeout(() => {
    // 1. Load Top Laptop Image
    const imageBox = document.getElementById("card-image");
    imageBox.classList.remove("skeleton");
    imageBox.innerHTML = `<img src="${cardData.imageSrc}" alt="Laptop on table">`;

    // 2. Load 1-Line Bold Title
    const titleEl = document.getElementById("card-title");
    titleEl.className = "card-title";
    titleEl.textContent = cardData.title;

    // 3. Load 2-Line Faded White Description
    const descEl = document.getElementById("card-desc");
    descEl.className = "card-desc";
    descEl.textContent = cardData.description;

    // 4. Load Circular Profile Picture
    const pfpBox = document.getElementById("card-pfp");
    pfpBox.classList.remove("skeleton");
    pfpBox.innerHTML = `<img src="${cardData.pfpSrc}" alt="${cardData.author}">`;

    // 5. Load Author Name
    const authorEl = document.getElementById("card-author");
    authorEl.className = "author-name";
    authorEl.textContent = cardData.author;
  }, 1500);
});
