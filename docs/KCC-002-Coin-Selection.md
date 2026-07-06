# Coin Selection v1

1. Select an exact UTXO match if one exists.
2. Otherwise, select the smallest single UTXO greater than the target amount.
3. Otherwise, pair the largest UTXO below the target with the smallest UTXO that reaches or exceeds the target.
4. If no suitable pair is found, continue searching for the best combination of UTXOs that reaches or slightly exceeds the target amount while minimizing the number of inputs.