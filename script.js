// const API_URL = "https://api.qrserver.com/v1/create-qr-code/?size=170x170&data=${qrInput.value}"
const inp = document.querySelector("input");
const btn = document.querySelector("button");
const displayDiv = document.querySelector("#qr-code");
const btns = document.querySelector("#btns");


btn.addEventListener("click", () => {
    displayDiv.innerHTML = "";

    displayDiv.innerHTML=`
         <h2 class="text-lg font-medium text-gray-600 mb-2">Your QR Code:</h2>
      <div class="w-48 h-48 mx-auto bg-gray-200 rounded-xl flex items-center justify-center">
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=170x170&data=${inp.value}" />
      </div>
    `

    btns.innerHTML = `
        <div class="mt-4 flex justify-center gap-4">
            <a target="blank" href="${"https://api.qrserver.com/v1/create-qr-code/?size=170x170&data=${inp.value}"}" class="border border-2 border-green-700 p-2 bg-green-600 rounded-2xl hover:bg-green-700 text-white text-xl" download="">Download Image</a>

            <button id="share" class="border border-2 border-blue-700 bg-blue-600 p-2 rounded-2xl hover:bg-blue-700 text-white text-xl">Share Image</button>
        </div>
    `
});


btns.addEventListener("click", async (e) => {
  if(e.target && e.target.id === "share") {
    const qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=170x170&data=${inp.value}`

    try {
      const response = await fetch(qrURL);
      const blob = await response.blob();
      const file = new File([blob], "qr-code.png", { type: blob.type});
       
      if(navigator.canShare && navigator.canShare({ files:  [file]})) {
        await navigator.share({
          title: "QR Code",
          text : "Here is your QR Code!",
          files : [file]
        });
      }else{
        alert("Sharing is not supported on this browser/device.")
      }
    } catch (error) {
      console.error("Error sharing image:", error);
    }
  }
})
 


