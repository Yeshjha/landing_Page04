
var tl = gsap.timeline({ repeat: -1 })

tl
.to(".imagecontainer", {
    ease:  "expo.inOut",
    width: "100%",
    duration: 3,
    stagger:2
},'a')
.to(".heading", {
    ease:  "expo.inOut",
    width: "80%",
    duration: 2,
    stagger:2
},'a')