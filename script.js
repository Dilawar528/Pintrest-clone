const gallery = document.getElementById("gallery");
const viewer = document.getElementById("viewer");
const viewImage = document.getElementById("viewImage");
const downloadBtn = document.getElementById("downloadBtn");
const searchInput = document.querySelector(".search");
const darkModeBtn = document.getElementById("darkModeBtn");
const uploadInput = document.getElementById("uploadInput");
const likeBtn = document.getElementById("likeBtn");

let images = [];
let current = 0;

// Unsplash API for real images
const UNSPLASH_API = "https://api.unsplash.com/search/photos?query={query}&per_page=30&client_id=YOUR_UNSPLASH_API_KEY";

function createPin(url,index){
  let pin = document.createElement("div");
  pin.className="pin";
  pin.dataset.index=index;

  let img = document.createElement("img");
  img.src=url;

  let likeIcon = document.createElement("span");
  likeIcon.className="likeIcon"; likeIcon.textContent="❤️";

  pin.appendChild(img);
  pin.appendChild(likeIcon);
  gallery.appendChild(pin);

  img.onclick = ()=> openViewer(index);

  pin.onclick = (e)=>{
    if(e.target.classList.contains("likeIcon") || e.target.tagName==="BUTTON") return;
    openViewer(index);
  }

  pin.ondblclick = ()=>{
    pin.classList.toggle("liked");
  }
}

// Load default images
for(let i=1;i<=30;i++){
  let url = "https://picsum.photos/400/"+(400+Math.floor(Math.random()*300))+"?random="+i;
  images.push(url);
  createPin(url,i-1);
}

// Viewer functions
function openViewer(index){
  current = index;
  viewer.style.display="flex";
  viewImage.src = images[current];
  downloadBtn.href = images[current];
}

function closeViewer(){ viewer.style.display="none"; }
function nextImage(){ current = (current+1)%images.length; updateViewer(); }
function prevImage(){ current = (current-1+images.length)%images.length; updateViewer(); }
function updateViewer(){ viewImage.src = images[current]; downloadBtn.href = images[current]; }

// Dark mode toggle
darkModeBtn.onclick = ()=>{
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

// Upload images
uploadInput.addEventListener("change", e=>{
  const file = e.target.files[0];
  if(file){
    const url = URL.createObjectURL(file);
    images.push(url);
    createPin(url,images.length-1);
  }
});

// Search images (Unsplash API)
searchInput.addEventListener("keyup", async e=>{
  const query = searchInput.value;
  if(query.length<1) return;

  // Call Unsplash API
  const url = UNSPLASH_API.replace("{query}",query);
  const res = await fetch(url);
  const data = await res.json();
  gallery.innerHTML="";
  images = [];

  data.results.forEach((item,i)=>{
    images.push(item.urls.small);
    createPin(item.urls.small,i);
  });
});

// Infinite scroll
window.addEventListener("scroll", async ()=>{
  if(window.innerHeight + window.scrollY >= document.body.offsetHeight-100){
    for(let i=0;i<10;i++){
      let url = "https://picsum.photos/400/"+(400+Math.floor(Math.random()*300))+"?random="+Math.floor(Math.random()*1000);
      images.push(url);
      createPin(url,images.length-1);
    }
  }
});