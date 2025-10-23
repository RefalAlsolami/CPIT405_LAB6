
function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (const c of cookies) {
    const [key, val] = c.split("=");
    if (key === name) return val;
  }
  return "";
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}


const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeCount = document.getElementById("likeCount");
const dislikeCount = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const submitComment = document.getElementById("submitComment");
const commentsList = document.getElementById("commentsList");
const resetBtn = document.getElementById("resetBtn");


let likes = parseInt(getCookie("likes") || 0);
let dislikes = parseInt(getCookie("dislikes") || 0);
let comments = JSON.parse(getCookie("comments") || "[]");
let voted = getCookie("voted");
let commented = getCookie("commented") === "true"; 


likeCount.textContent = likes;
dislikeCount.textContent = dislikes;
comments.forEach(addComment);


likeBtn.addEventListener("click", () => {
  if (voted) return alert("You already voted!");
  likes++;
  likeCount.textContent = likes;
  setCookie("likes", likes, 7);
  setCookie("voted", "true", 7);
  voted = true;
});


dislikeBtn.addEventListener("click", () => {
  if (voted) return alert("You already voted!");
  dislikes++;
  dislikeCount.textContent = dislikes;
  setCookie("dislikes", dislikes, 7);
  setCookie("voted", "true", 7);
  voted = true;
});


submitComment.addEventListener("click", () => {
  if (commented) {
    alert("You already commented!");
    return;
  }

  const text = commentInput.value.trim();
  if (!text) return;

  comments.push(text);
  addComment(text);

 
  setCookie("comments", JSON.stringify(comments), 7);
  setCookie("commented", "true", 7);
  commented = true;

  commentInput.value = "";
});


resetBtn.addEventListener("click", () => {
  if (!confirm("Reset all data?")) return;

  ["likes", "dislikes", "voted", "comments", "commented"].forEach(deleteCookie);

  likes = 0;
  dislikes = 0;
  likeCount.textContent = likes;
  dislikeCount.textContent = dislikes;
  comments = [];
  commented = false;
  voted = false;
  commentsList.innerHTML = "";

  alert("All data cleared — you can vote and comment again.");
});


function addComment(text) {
  const li = document.createElement("li");
  li.textContent = text;
  commentsList.appendChild(li);
}

