document.getElementById("year").textContent = new Date().getFullYear();

function toggleBox(id) {
  let box = document.getElementById(id);
  box.classList.toggle("open");
}

document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();
  let msg = document.getElementById("msg");
  msg.textContent = "Message sent! (demo only)";
  msg.style.color = "#00bcd4";
  msg.style.opacity = 0;
  msg.style.transition = "opacity 0.5s ease";
  setTimeout(() => { msg.style.opacity = 1; }, 100);
  this.reset();
});
