window.onload = function(){

let currentPage = 1;

let totalPages = 20;

const leftImage =
document.getElementById("leftImage");

const rightImage =
document.getElementById("rightImage");

const rightPage =
document.getElementById("rightPage");

/* AUTO PAGE CURL */

setInterval(function(){

    /* START CURL */

    rightPage.classList.add("flip");

    setTimeout(function(){

        currentPage += 2;

        if(currentPage > totalPages){

            currentPage = 1;

        }

        leftImage.src =
        "images/" + currentPage + ".jpg";

        rightImage.src =
        "images/" + (currentPage + 1) + ".jpg";

    },600);

    /* RESET PAGE */

    setTimeout(function(){

        rightPage.classList.remove("flip");

    },1200);

},4000);

};