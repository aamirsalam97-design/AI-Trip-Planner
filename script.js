const places = {
    Goa: ["Baga Beach", "Calangute Beach", "Fort Aguada"],
    Delhi: ["India Gate", "Red Fort", "Qutub Minar"],
    Jaipur: ["Hawa Mahal", "Amber Fort", "City Palace"],
    Mumbai: ["Gateway of India", "Marine Drive", "Juhu Beach"]
};

function generateTrip() {

    const city = document.getElementById("city").value;
    const days = document.getElementById("days").value;
    const budget = document.getElementById("budget").value;

    if (city === "" || days === "") {
        alert("Please fill all fields");
        return;
    }

    let output = `
        <h2>✈️ Trip Plan for ${city}</h2>
        <p><strong>Budget:</strong> ${budget}</p>
    `;

    let cityPlaces = places[city] || ["Famous Tourist Place"];

    for (let i = 1; i <= days; i++) {

        let selectedPlace = cityPlaces[(i - 1) % cityPlaces.length];

        output += `
        <div class="day-card">
            <h3>📅 Day ${i}</h3>
            <p>📍 Place: ${selectedPlace}</p>
            <p>🍔 Food: Try local special food</p>
            <p>🚕 Transport: Taxi / Metro</p>
            <p>🌤 Weather: Sunny</p>
        </div>
        `;
    }

    document.getElementById("result").innerHTML = output;
}