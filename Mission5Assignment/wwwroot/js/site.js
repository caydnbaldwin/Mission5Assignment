$(document).ready(function () {
    $("#calculate").click(function () {
        event.preventDefault(); // prevent form resubmission

        // set hours and rate
        const hours = $("#hours").val();
        const rate = $("#rate").val();

        // validate hours input
        if (isNaN(hours) || hours <= 0) {
            alert("Please enter a positive number of hours.")
            return;
        } else {
            // calculate and inject total
            const total = hours * rate;
            $("#total").val(total.toFixed(2));
        };
    });
});