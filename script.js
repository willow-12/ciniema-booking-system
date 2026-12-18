
// =========================================
// ELITE CINEMA — JAVASCRIPT
// =========================================

// ELEMENTS

const movieCards = document.querySelectorAll(".movie-card");
const closeDialogButtons = document.querySelectorAll(".close-dialog");
const selectButtons = document.querySelectorAll(".select");
const dialogs = document.querySelectorAll("dialog");

const dateButtons = document.querySelectorAll(".date-section button");
const timeButtons = document.querySelectorAll(".time-section button");

const seats = document.querySelectorAll(".seat");

const bookingForm = document.getElementById("booking-form");
const bookButton = document.getElementById("book-button");

const seatCount = document.getElementById("seat-count");
const totalPrice = document.getElementById("total-price");
const bookingList = document.getElementById("booking-list");

// SELECTED BOOKING INFORMATION

let selectedMovie = null;
let selectedDate = "Sat, Dec 12";
let selectedTime = "2:00 PM";
let moviePrice = 0;


// =========================================
// MOVIE DESCRIPTION
// =========================================

movieCards.forEach((card, index) => {

    card.addEventListener("click", () => {

        dialogs[index].showModal();

    });

});


// CLOSE MOVIE DESCRIPTION

closeDialogButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.closest("dialog").close();

    });

});


// =========================================
// SELECT MOVIE
// =========================================

selectButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        selectedMovie = movieCards[index].dataset.movie;

        moviePrice = Number(movieCards[index].dataset.price);

        // Remove previous movie selection

        movieCards.forEach(card => {
            card.classList.remove("selected-movie");
        });

        // Highlight selected movie

        movieCards[index].classList.add("selected-movie");

        // Close dialog

        button.closest("dialog").close();

        updateTotal();

    });

});


// =========================================
// DATE SELECTION
// =========================================

dateButtons.forEach(button => {

    button.addEventListener("click", () => {

        dateButtons.forEach(date => {
            date.classList.remove("active");
        });

        button.classList.add("active");

        selectedDate = button.textContent.trim();

    });

});


// =========================================
// TIME SELECTION
// =========================================

timeButtons.forEach(button => {

    button.addEventListener("click", () => {

        timeButtons.forEach(time => {
            time.classList.remove("active");
        });

        button.classList.add("active");

        selectedTime = button.textContent.trim();

    });

});


// =========================================
// SEAT SELECTION
// =========================================

seats.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("selected");

        updateTotal();

    });

});


// =========================================
// UPDATE PRICE AND SEAT COUNT
// =========================================

function updateTotal() {

    const selectedSeats = document.querySelectorAll(".seat.selected");

    let total = 0;

    selectedSeats.forEach(seat => {

        let price = moviePrice;

        // VIP seats cost an additional 400 birr

        if (seat.classList.contains("vip")) {
            price += 400;
        }

        total += price;

    });

    seatCount.textContent = `Selected seats: ${selectedSeats.length}`;

    totalPrice.textContent = `Total: ${total.toLocaleString()} birr`;

}


// =========================================
// BOOKING
// =========================================

bookingForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const customerName = document.getElementById("name").value.trim();

    const customerEmail = document.getElementById("email").value.trim();

    const selectedSeats = document.querySelectorAll(".seat.selected");

    // VALIDATION

    if (!selectedMovie) {

        alert("Please select a movie first!");

        return;

    }

    if (selectedSeats.length === 0) {

        alert("Please select at least one seat!");

        return;

    }

    // GET SELECTED SEAT NUMBERS

    const seatNumbers = Array.from(selectedSeats).map(seat => seat.textContent);

    // CALCULATE TOTAL PRICE

    let total = 0;

    selectedSeats.forEach(seat => {

        let price = moviePrice;

        if (seat.classList.contains("vip")) {
            price += 400;
        }

        total += price;

    });

    // CREATE BOOKING CARD

    const bookingCard = document.createElement("div");

    bookingCard.classList.add("booking-card");

    const bookingTitle = document.createElement("h3");
    bookingTitle.textContent = selectedMovie;

    const nameParagraph = document.createElement("p");
    nameParagraph.textContent = `Customer: ${customerName}`;

    const emailParagraph = document.createElement("p");
    emailParagraph.textContent = `Email: ${customerEmail}`;

    const dateParagraph = document.createElement("p");
    dateParagraph.textContent = `Date: ${selectedDate}`;

    const timeParagraph = document.createElement("p");
    timeParagraph.textContent = `Time: ${selectedTime}`;

    const seatsParagraph = document.createElement("p");
    seatsParagraph.textContent = `Seats: ${seatNumbers.join(", ")}`;

    const priceParagraph = document.createElement("p");
    priceParagraph.textContent = `Total: ${total.toLocaleString()} birr`;

    // ADD INFORMATION TO BOOKING CARD

    bookingCard.append(
        bookingTitle,
        nameParagraph,
        emailParagraph,
        dateParagraph,
        timeParagraph,
        seatsParagraph,
        priceParagraph
    );

    // REMOVE EMPTY MESSAGE

    const emptyMessage = document.getElementById("empty-bookings");

    if (emptyMessage) {
        emptyMessage.remove();
    }

    // DISPLAY BOOKING

    bookingList.appendChild(bookingCard);

    // SUCCESS MESSAGE

    alert("Your booking has been completed successfully!");

    // RESET SELECTIONS

    seats.forEach(seat => {
        seat.classList.remove("selected");
    });

    updateTotal();

    bookingForm.reset();

});


// INITIAL PRICE DISPLAY

updateTotal();
