
const closeDialogButton=document.querySelectorAll(".close-dialog");
const movieCard1=document.querySelector(".Movie-card1");
const movieCard2=document.querySelector(".Movie-card2");
const movieCard3=document.querySelector(".Movie-card3");
const movieCard4=document.querySelector(".Movie-card4");
const movieCard5=document.querySelector(".Movie-card5");
const movieDescription1=document.getElementById("movie-description1");
const movieDescription2=document.getElementById("movie-description2");
const movieDescription3=document.getElementById("movie-description3");
const movieDescription4=document.getElementById("movie-description4");
const movieDescription5=document.getElementById("movie-description5");
const seat=document.querySelectorAll(".seat");
const bookButton=document.getElementById("book-button");
const selectButton=document.querySelectorAll(".select");
movieCard1.addEventListener("click",()=> {
movieDescription1.showModal();
}
);
movieCard2.addEventListener("click",()=> {
movieDescription2.showModal();
}
);
movieCard3.addEventListener("click",()=> {
movieDescription3.showModal();
}
);
movieCard4.addEventListener("click",()=> {
movieDescription4.showModal();
}
);
movieCard5.addEventListener("click",()=> {
movieDescription5.showModal();
}
);
 closeDialogButton.forEach(button=>{
    button.addEventListener("click",()=>{
        button.closest("dialog").close();
    });
    
 });
seat.forEach(button=>{
    button.addEventListener('click',()=>{
        button.classList.toggle("selected");

    });
});
bookButton.addEventListener("click",()=>{
bookButton.classList.toggle("selected");
});
selectButton.forEach(button => {
    button.addEventListener("click", () => {
        console.log("SELECT BUTTON CLICKED!");
        button.classList.toggle("selected");
        button.closest('dialog').close();
    });
});
