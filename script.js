function calculateAge() {

    const age = new Date(document.getElementById("rishaAge").value);
    const today = new Date();

    if (!document.getElementById("rishaAge").value) {
        alert("Please select your date of birth.");
        return;
    }

    let years = today.getFullYear() - age.getFullYear();
    let months = today.getMonth() - age.getMonth();
    let days = today.getDate() - age.getDate();

    // Adjust days
    if (days < 0) {
        months--;

        const lastMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        days += lastMonth.getDate();
    }

    // Adjust months
    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML =
        `You are <br><br>
        <span style="color:blue">${years}</span> Years
        <span style="color:green">${months}</span> Months
        <span style="color:red">${days}</span> Days old.`;
}