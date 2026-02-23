// console.log("all");

function showOnly(id) {
  const container = document.getElementById("jobsContainer");
  const emptyState = document.getElementById("emptyState");

  container.classList.remove("hidden");
  emptyState.classList.add("hidden");

  const jobs = container.children.length;
  document.getElementById("jobCount").innerText = jobs + " jobs";
}

// document.querySelectorAll(".btn").forEach(button => {
//   button.addEventListener("click", () => {
  
//     if (button.innerText === "Interview") {
//       button.innerText = "Applied"; 
//     }
//   });
// });

