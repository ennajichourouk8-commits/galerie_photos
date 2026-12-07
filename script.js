// Appelée quand la souris survole (ou quand on met le focus sur) une image
function upDate(previewPic) {
  console.log("L'événement se déclenche");
  console.log("alt : " + previewPic.alt);
  console.log("src : " + previewPic.src);

  var imageDiv = document.getElementById('image');
  imageDiv.innerHTML = previewPic.alt;
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Appelée quand la souris quitte l'image (ou quand elle perd le focus)
function undo() {
  var imageDiv = document.getElementById('image');
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.innerHTML = "Hover over an image below to display here";
}