/* When the user clicks on the button,
toggle between hiding and showing the dropdown content */
function toggleDropdown() {
  document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown menu if the user clicks outside of it
window.onclick = function(event) {
  if (!event.target.matches('.dropbtn')) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}

function setJustStarted() {
    document.getElementById("dropbtn1").innerHTML = "just started";
}

function setRead() {
    document.getElementById("dropbtn1").innerHTML = "read";
}

function setDownload() {
    document.getElementById("dropbtn1").innerHTML = "download";
}

function setreset() {
    document.getElementById("dropbtn1").innerHTML = "reset";
}

let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("slide");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}
function loadSearchData() {
  // Data to be used in the searchbar
  let countries = [
    'Unholy war',
    'The fareaway inn',
    'The wings that bind',
    'The house guest',
    
  ]; 
  // Get the HTML element of the list
  let list = document.getElementById('list');
  // Add each data item as an <a> tag
  countries.forEach((country)=>{
      let a = document.createElement("a");
      a.innerText = country;
      a.classList.add("listItem");
      list.appendChild(a);
  })
}

function search(){
  let listContainer = document.getElementById('list');
let listItems = document.getElementsByClassName('listItem');
let input = document.getElementById('search-input').value
input = input.toLowerCase(); 
let noResults = true;
for (i = 0; i < listItems.length; i++) { 
    if (!listItems[i].innerHTML.toLowerCase().includes(input) || input === "") {
        listItems[i].style.display="none";
        continue;
    }
    else {
        listItems[i].style.display="flex";
        noResults = false;              
    }
}
listContainer.style.display = noResults ? "none" : "block";
}
