  let lightmode = localStorage.getItem("lightmode")
 const themeSwitch = document.getElementById('theme-switch') 
 
 const enableLightmode = () => {
  document.body.classList.add('darkmode')
  localStorage.setItem('darkmode', 'active')
 }

  const disableLightmode = () => {
  document.body.classList.remove('darkmode')
  localStorage.setItem('darkmode', null)
 }
 if(lightmode === "active") enableLightmode()


 themeSwitch.addEventListener("click", () => {
  lightmode = localStorage.getItem('lightmode')
  lightmode !== "active" ? enableLightmode() : disableLightmode()
 })

// Remove button functionality
      document.querySelectorAll(". ext-remove-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          btn.closest(".ext-list-content").remove();
        });
      });