// ======================================
// LESSON 002
// Simplified KCC20 UTXO Model
// ======================================
const tokenState = {
    owner_identifier: "Jacek",
    identifier_type: "name",
    amount: 100
};
const utxo = {
    txid: "tx001",
    output_index: 0,
    token_state: tokenState
};
console.log(utxo.token_state.owner_identifier);

console.log(utxo.token_state.amount);

console.log(utxo.token_state);

function buildNextStates(
    recipientIdentifier: string,
    recipientIdentifierType: string,
    transferAmount: number,
    senderIdentifier: string,
    senderIdentifierType: string,
    changeAmount: number
) {
    const nextStates = [
        {
            owner_identifier: recipientIdentifier,
            identifier_type: recipientIdentifierType,
            amount: transferAmount
        }
    ];

    if (changeAmount > 0) {
        nextStates.push({
            owner_identifier: senderIdentifier,
            identifier_type: senderIdentifierType,
            amount: changeAmount
        });
    }

    return nextStates;
}

const nextStates = buildNextStates(
    "Anna",
    "name",
    40,
    "Jacek",
    "name",
    60
);

console.log(nextStates);
console.log(JSON.stringify(nextStates, null, 2));

const utxos = [
    {
        txid: "7b4c8f91a3e2d5c9b6a8f0123456789abcdef00112233445566778899aabbccdd",
        output_index: 0,
        token_state: {
            owner_identifier: "Jacek",
            identifier_type: "name",
            amount: 30
        }
    },
    {
        txid: "9a2f6d33e8c1b0a4f5d67890123456789abcdef00112233445566778899aabbcc",
        output_index: 1,
        token_state: {
            owner_identifier: "Jacek",
            identifier_type: "name",
            amount: 40
        }
    },
    {
        txid: "d4e5f60718293a4b5c6d7890123456789abcdef00112233445566778899aabb",
        output_index: 0,
        token_state: {
            owner_identifier: "Anna",
            identifier_type: "name",
            amount: 50
        }
    }
];
function findUtxoByOutpoint(txid: string, outputIndex: number) {
    for (const utxo of utxos) {
        if (utxo.txid === txid && utxo.output_index === outputIndex) {
            return utxo;
        }
    }

    return null;
}
const foundUtxo = findUtxoByOutpoint(
    "9a2f6d33e8c1b0a4f5d67890123456789abcdef00112233445566778899aabbcc",
    1
);

console.log(JSON.stringify(foundUtxo, null, 2));

function findUtxosByOwner(ownerIdentifier: string) {
    const result = [];

    for (const utxo of utxos) {
        if (utxo.token_state.owner_identifier === ownerIdentifier) {
            result.push(utxo);
        }
    }

    return result;
}

const jacekUtxos = findUtxosByOwner("Jacek");

console.log(JSON.stringify(jacekUtxos, null, 2));

function getAmountsFromUtxos(utxos: any[]) {
    const amounts = [];

    for (const utxo of utxos) {
        amounts.push(utxo.token_state.amount);
    }

    return amounts;
}
export {};