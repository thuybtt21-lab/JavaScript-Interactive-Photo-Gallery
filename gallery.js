function upDate(previewPic) {
  console.log("Hover or focus on image");
  console.log("Alt:", previewPic.alt);
  console.log("Source:", previewPic.src);

  document.getElementById("image").style.backgroundImage =
    "url('" + previewPic.src + "')";
  document.getElementById("image").innerHTML = previewPic.alt;
}

function unDo() {
  document.getElementById("image").style.backgroundImage = "url('')";
  document.getElementById("image").innerHTML =
    "Hover over an image below to display here.";
}

function addTabIndex() {
  console.log("Page loaded");
  let images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("tabindex added to image " + i);
  }
}
