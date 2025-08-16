"use strict";
let person1 = {
    name: "Abc",
    age: 20,
    isStudent: false,
    address: {
        street: 2,
        state: "Goa",
        country: "India",
        pincode: 110044
    }
};
let person2 = {
    name: "Abc",
    age: 20,
    isStudent: false,
    address: {
        street: 20,
        state: "Delhi",
        country: "India",
        pincode: 110044
    }
};
let person3 = {
    name: "Abc",
    age: 21,
    isStudent: false,
};
let people1 = [person1, person2, person3];
let people2 = [person1, person2, person3];
const displayInfo = (person) => {
    var _a;
    console.log(`${person.name} lives at ${(_a = person.address) === null || _a === void 0 ? void 0 : _a.street} street`);
};
displayInfo(person3);
