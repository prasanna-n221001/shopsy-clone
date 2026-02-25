//current-slide
//nextImage
//displayImage

var imageNo = 1;
displayImage(imageNo);

function nextImage(n) {
  displayImage(imageNo+=n);
}

function currentSlide(n) {
  imageNo = n;
  displayImage(imageNo);
}

function displayImage(n) {
  var image = document.querySelectorAll(".image");
  var dots = document.querySelectorAll(".dot");
  if(n>image.length) {
    imageNo = 1;
  }
  else if(n<1) {
    imageNo = image.length;
  }
  for(var i=0;i<image.length;i++) {
    image[i].style.display = "none";
    
  }

  for(var i=0;i<dots.length;i++) {
    dots[i].classList.remove("white-dot");
  }
  image[imageNo-1].style.display = "block";
  dots[imageNo-1].classList.add("white-dot");
}

setInterval(function() {
  nextImage(1)
},3000);