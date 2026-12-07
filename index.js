const fromInput = document.querySelector("#from-input");
const toInput = document.querySelector("#to-input");
const errorMessage = document.querySelector("#error-message");
const findBtn = document.querySelector("#find-btn");
const primeCount = document.querySelector("#prime-count");
const selectedRange = document.querySelector("#selected-range");
const primeList = document.querySelector("#prime-list");
const emptyState = document.querySelector("#empty-state");

findBtn.addEventListener("click", function() {
    const fromIn = Number(fromInput.value);
    const toIn = Number(toInput.value);
    fromInput.classList.remove("error");
    toInput.classList.remove("error");
    errorMessage.textContent = "";

    let isValid = true;
    if (fromInput.value === "" || fromIn < 1 || fromIn > 1000 || !Number.isInteger(fromIn)) {
        fromInput.classList.add("error");
        errorMessage.textContent = "Please enter a valid number from 1 to 1000.";
        isValid = false;
    }
    if (toInput.value === "" || toIn < 1 || toIn > 1000 || !Number.isInteger(toIn)) {
        toInput.classList.add("error");
        errorMessage.textContent = "Please enter a valid number from 1 to 1000.";
        isValid = false;
    }
    if (isValid === true && fromIn > toIn) {
        fromInput.classList.add("error");
        toInput.classList.add("error");
        errorMessage.textContent = "The starting number cannot be greater than the ending number.";
        isValid = false;
    }
    if (isValid === false) {
        return;
    }

    primeList.textContent = "";
    let count = 0;

    for (let i=fromIn; i<=toIn; i++) {
        if (i === 1) {
            continue;
        }
        let isPrime = true;
       for (let j=2; j<i; j++) {
        if (i % j === 0) {
            isPrime = false;
            break;
        }
       }
       if (isPrime === false) {
        continue;
       }
       const newRow = document.createElement("div");
       newRow.classList.add("prime-item");
       newRow.append(i);
       primeList.append(newRow);
       count += 1;
    }
    primeCount.textContent = count;
    selectedRange.textContent = `${fromIn} - ${toIn}`;

    if (count === 0) {
        emptyState.textContent = "No prime numbers found in this range.";
        primeList.append(emptyState);
    } 
});

fromInput.addEventListener("input", function() {
    fromInput.classList.remove("error");
    errorMessage.textContent = "";
});

toInput.addEventListener("input", function() {
    toInput.classList.remove("error");
    errorMessage.textContent = "";
})