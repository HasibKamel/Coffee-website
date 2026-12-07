const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


function fn1(){
    document.getElementById('humberger').style.visibility="hidden";
    document.getElementById('humberger').style.transition ="0.1s";

    document.getElementById('aside').style.transform ="translateX(0)";
    document.getElementById('aside').style.transition = "0.5s";
}

function fn2(){
    document.getElementById('aside').style.transform = "translateX(-710px)";
    document.getElementById('humberger').style.visibility = "visible";
}

document.body.classlist.add("menu-open");
document.body.classlist.remove("menu-open");

function openMenu(){
    aside.classlist.add("active");
    document.body.classlist.add("menu-open");
}

function closeMenu(){
    aside.classlist.remove("active");
    document.body.classlist.remove("menu-open")
}