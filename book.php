
<?php
header("Content-Type: application/json");

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "POST method required"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    $data = $_POST;
}

$name = trim($data["customer_name"] ?? "");
$email = trim($data["customer_email"] ?? "");
$movie = trim($data["movie_name"] ?? "");
$date = trim($data["booking_date"] ?? "");
$time = trim($data["booking_time"] ?? "");
$seats = $data["seats"] ?? "";
$total = $data["total_price"] ?? null;

if (is_array($seats)) {
    $seats = implode(", ", $seats);
}

if (
    $name === "" ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $movie === "" ||
    $date === "" ||
    $time === "" ||
    trim($seats) === "" ||
    !is_numeric($total) ||
    $total < 0
) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid or missing booking information"]);
    exit;
}

$bookingDate = DateTime::createFromFormat("!Y-m-d", $date);
$bookingTime = DateTime::createFromFormat("!H:i", $time)
    ?: DateTime::createFromFormat("!H:i:s", $time);

if (!$bookingDate || $bookingDate->format("Y-m-d") !== $date || !$bookingTime) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid date or time format"]);
    exit;
}

$formattedTime = $bookingTime->format("H:i:s");

$stmt = $conn->prepare(
    "INSERT INTO bookings
    (customer_name, customer_email, movie_name, booking_date, booking_time, seats, total_price)
    VALUES (?, ?, ?, ?, ?, ?, ?)"
);

$stmt->bind_param(
    "ssssssd",
    $name,
    $email,
    $movie,
    $date,
    $formattedTime,
    $seats,
    $total
);
if ($stmt->execute()) {
    $check = $conn->query("SELECT COUNT(*) AS total FROM bookings");
    $row = $check->fetch_assoc();

    echo json_encode([
        "success" => true,
        "message" => "Booking saved successfully!",
        "booking_id" => $stmt->insert_id,
        "database" => $database,
        "total_bookings" => $row["total"]
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => $stmt->error
    ]);
}
$stmt->close();
$conn->close();
?>
