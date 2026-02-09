const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const finalYes = document.getElementById("finalYes");
const finalNo = document.getElementById("finalNo");

const btnYes1 = document.getElementById("btnYes1");
const btnNo1  = document.getElementById("btnNo1");
const btnYes2 = document.getElementById("btnYes2");
const btnNo2  = document.getElementById("btnNo2");

function showOnly(which) {
  [step1, step2, finalYes, finalNo].forEach(el => el.classList.add("hidden"));
  which.classList.remove("hidden");
}

btnYes1.addEventListener("click", () => showOnly(step2));
btnNo1.addEventListener("click",  () => showOnly(finalNo));

btnYes2.addEventListener("click", () => showOnly(finalYes));
btnNo2.addEventListener("click",  () => showOnly(finalNo));
