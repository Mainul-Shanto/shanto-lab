// Array of images and captions
let images = [
  { src: 'images/home.png', caption: 'Home' },
  { src: 'images/image.png', caption: 'Sample Image' },
];

let currentIndex = 0; // start with home.png
let slideshowInterval;

// Update image and caption
function updateImage() {
  const img = document.getElementById('imageId');
  const caption = document.getElementById('captionId');
  img.src = images[currentIndex].src;
  caption.innerText = images[currentIndex].caption;
}

// Navigation
function previousClick() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
}

function currentClick() {
  currentIndex = 0; // reset to home.png
  updateImage();
}

function nextClick() {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
}

// Slideshow
function startSlideshow() {
  if (!slideshowInterval) {
    slideshowInterval = setInterval(nextClick, 2000);
  }
}

function stopSlideshow() {
  clearInterval(slideshowInterval);
  slideshowInterval = null;
}

// Initialize and attach events
window.onload = () => {
  updateImage();

  document.getElementById('prevBtn').addEventListener('click', previousClick);
  document.getElementById('currBtn').addEventListener('click', currentClick);
  document.getElementById('nextBtn').addEventListener('click', nextClick);

  document.getElementById('startBtn').addEventListener('click', startSlideshow);
  document.getElementById('stopBtn').addEventListener('click', stopSlideshow);
};
