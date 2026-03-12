// Time Duration / Shift Calculator
function calculateHoursWorked(startTime, endTime) {
    let [startH, startM] = startTime.split(':').map(Number);
    let [endH, endM] = endTime.split(':').map(Number);

    let startTotalMins = (startH * 60) + startM;
    let endTotalMins = (endH * 60) + endM;

    // Handle overnight shifts natively
    if (endTotalMins < startTotalMins) {
        endTotalMins += (24 * 60);
    }

    let diffMins = endTotalMins - startTotalMins;
    let hours = Math.floor(diffMins / 60);
    let minutes = diffMins % 60;

    return { hours, minutes, decimalHours: (diffMins / 60).toFixed(2) };
}