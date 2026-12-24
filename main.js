const usernames = ["timka", "Timur", "t1wk4", "t1mka", "timka123", "timka_123", "jjeto", "onetimeusernaaame"]
const abouts = ["click here", "mipt student", "@swvpnapp owner & dev", 'graphic localiser at aniliberty', 'anime-together.com creator']
const usernameElement = document.getElementById("username")
const aboutElement = document.getElementById("about")

usernameElement.addEventListener("click", () => {
    const currentUsername = usernameElement.innerText
    const currentIndex = usernames.indexOf(currentUsername)
    const nextIndex = (currentIndex + 1) % usernames.length
    usernameElement.innerText = usernames[nextIndex]
})

aboutElement.addEventListener("click", () => {
    const currentAbout = aboutElement.innerText
    const currentIndex = abouts.indexOf(currentAbout)
    const nextIndex = (currentIndex + 1) % abouts.length
    aboutElement.innerText = abouts[nextIndex]
})
