import { validateOwnerIdentifier } from "../src";

console.log(validateOwnerIdentifier("Jacek", "name"));
console.log(validateOwnerIdentifier("", "name"));
console.log(validateOwnerIdentifier("kaspa:qexample", "address"));
console.log(validateOwnerIdentifier("", "address"));