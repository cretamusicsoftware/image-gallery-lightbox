// Select all images in the gallery
const allImages = document.querySelectorAll(".images .img");

// Select the lightbox container
const lightbox = document.querySelector(".lightbox");

// Select the close button inside the lightbox
const closeImgBtn = lightbox.querySelector(".close-icon");

// Loop through each image to attach click event
allImages.forEach((img) => {
  // When an image is clicked, call showLightbox with the clicked image's src
  img.addEventListener("click", () =>
    showLightbox(img.querySelector("img").src)
  );
});

// Function to display the lightbox and show the clicked image
const showLightbox = (img) => {
  // Update the image source in lightbox
  lightbox.querySelector("img").src = img;

  // Show the lightbox
  lightbox.classList.add("show");

  // Prevent scrolling of the page while lightbox is open
  document.body.style.overflow = "hidden";
};

// Close the lightbox when close button is clicked
closeImgBtn.addEventListener("click", () => {
  // Hide the lightbox
  lightbox.classList.remove("show");

  // Restore page scrolling
  document.body.style.overflow = "auto";
});
