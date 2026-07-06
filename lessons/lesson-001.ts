const amount = 100;

console.log(amount);

const owner = "Jacek";

console.log(owner);

const tokenState = {
    owner: "Jacek",
    amount: 100
};

console.log(tokenState);

console.log(tokenState.owner);

console.log(tokenState.amount);

tokenState.owner = "Anna";
tokenState.amount = 40;

function printState(state: { owner: string; amount: number }) {
    console.log("Owner:", state.owner);
    console.log("Amount:", state.amount);
}
const nextState = {
    owner: "Anna",
    amount: 40
};
printState(tokenState);

printState(nextState);

function calculateChange(inputAmount: number, transferAmount: number) {
    return inputAmount - transferAmount;
}
function chooseInputs(availableAmounts: number[], targetAmount: number) {
    const selectedAmounts = [];
    let selectedTotal = 0;

    for (const amount of availableAmounts) {
        selectedAmounts.push(amount);
        selectedTotal = selectedTotal + amount;

        if (selectedTotal >= targetAmount) {
            return selectedAmounts;
        }
    }

    return [];
}
const selected = chooseInputs([30, 40, 50], 70);

console.log("Selected inputs:", selected);

function calculateTotal(amounts: number[]) {
    let total = 0;

    for (const amount of amounts) {
        total = total + amount;
    }

    return total;
}
const total = calculateTotal(selected);

console.log("Selected total:", total);

function calculateChange(selectedTotal: number, targetAmount: number) {
    return selectedTotal - targetAmount;
}
const change = calculateChange(total, 65);

console.log("Change:", change);

function prepareTransfer(availableAmounts: number[], targetAmount: number) {
    const selected = chooseInputs(availableAmounts, targetAmount);

    const total = calculateTotal(selected);

    const change = calculateChange(total, targetAmount);

    console.log("Selected:", selected);
    console.log("Total:", total);
    console.log("Change:", change);
}
