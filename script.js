const inputData = document.getElementsByClassName('enter-input')[0];
const enterButton = document.getElementsByClassName('enter-button')[0];
const results = document.getElementsByClassName('results')[0];


function convert(value) {
    inputData.value = value;
    const inches = value / 2.54;
   
    return inches;
}


enterButton.addEventListener('click', function() {
    const cmValue = inputData.value;
    const inchesValue = convert(cmValue);
    results.textContent = `${inchesValue.toFixed(2)} inches`;
})

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const cmValue = parseFloat(inputData.value);
        if (!isNaN(cmValue)) {
            const inchesValue = convert(cmValue);
            results.textContent = `${inchesValue.toFixed(2)} inches`;
        } else {
            results.textContent = 'Please enter a valid number';
        }
    }
});
