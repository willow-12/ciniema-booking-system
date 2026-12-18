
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
let selectedDate = "2026-12-12";
let selectedTime = "14:00";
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

        movieCards.forEach(card => {
            card.classList.remove("selected-movie");
        });

        movieCards[index].classList.add("selected-movie");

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

        selectedDate = button.dataset.date;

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

        selectedTime = button.dataset.time;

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
// BOOKING — PHP / MYSQL
// =========================================

bookingForm.addEventListener("submit", async (event) => {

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

    if (customerName === "" || customerEmail === "") {
        alert("Please enter your name and email!");
        return;
    }

    // GET SELECTED SEAT NUMBERS

    const seatNumbers = Array.from(selectedSeats).map(seat =>
        seat.textContent.trim()
    );

    // CALCULATE TOTAL PRICE

    let total = 0;

    selectedSeats.forEach(seat => {

        let price = moviePrice;

        if (seat.classList.contains("vip")) {
            price += 400;
        }

        total += price;

    });

    // BOOKING DATA

    const bookingData = {
        customer_name: customerName,
        customer_email: customerEmail,
        movie_name: selectedMovie,
        booking_date: selectedDate,
        booking_time: selectedTime,
        seats: seatNumbers,
        total_price: total
    };

    bookButton.disabled = true;

    try {

        const response = await fetch("book.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(bookingData)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Booking failed!");
        }

        alert(result.message);
        await loadBookings();


        // CLEAR SEAT SELECTIONS

        seats.forEach(seat => {
            seat.classList.remove("selected");
        });

        updateTotal();

        // RESET FORM

        bookingForm.reset();

    } catch (error) {

        console.error(error);
        alert(error.message);

    } finally {

        bookButton.disabled = false;

    }

});


// =========================================
// INITIAL PRICE DISPLAY
// =========================================

updateTotal();

// =========================================
// DISPLAY SAVED BOOKINGS
// =========================================

async function loadBookings() {

    try {

        const response = await fetch("get_bookings.php");

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error("Could not load bookings.");
        }

        bookingList.innerHTML = "";

        if (result.bookings.length === 0) {

            bookingList.innerHTML = "<p>No bookings yet.</p>";

            return;
        }

        result.bookings.forEach(booking => {

            const bookingCard = document.createElement("div");
            bookingCard.classList.add("booking-card");

            const title = document.createElement("h3");
            title.textContent = booking.movie_name;

            const date = document.createElement("p");
            date.textContent = `Date: ${booking.booking_date}`;

            const time = document.createElement("p");
            time.textContent = `Time: ${booking.booking_time}`;

            const seats = document.createElement("p");
            seats.textContent = `Seats: ${booking.seats}`;

            const price = document.createElement("p");
            price.textContent = `Total: ${Number(booking.total_price).toLocaleString()} birr`;

            const id = document.createElement("p");
            id.textContent = `Booking ID: ${booking.id}`;

const cancelButton = document.createElement("button");

cancelButton.textContent = "Cancel Booking";
cancelButton.classList.add("cancel-booking");

cancelButton.addEventListener("click", async () => {


    const confirmCancel = confirm("Are you sure you want to cancel this booking?");

    if (!confirmCancel) {
        return;}
        cancelButton.disabled = true;
    

    try {

        const response = await fetch("cancel_booking.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: booking.id
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Cancellation failed!");
        }

        alert(result.message);

        await loadBookings();

    } catch (error) {

        console.error(error);
        alert(error.message);
cancelButton.disabled = false;
    }

});

bookingCard.append(
    title,
    date,
    time,
    seats,
    price,
    id,
    cancelButton
);

bookingList.appendChild(bookingCard);

           
        });

    } catch (error) {

        console.error(error);
        bookingList.textContent = "Unable to load bookings.";

    }

}

loadBookings();
