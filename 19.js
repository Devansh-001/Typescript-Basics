"use strict";
let cashInRegister = 100;
let nextOrderId = 1;
let orderQueue = [];
let nextItemId = 1;
const menu = [
    { id: nextItemId++, name: "Item1", price: 8 },
    { id: nextItemId++, name: "Item2", price: 10 },
    { id: nextItemId++, name: "Item3", price: 5 },
    { id: nextItemId++, name: "Item4", price: 28 },
];
function addNewItem(itemObj) {
    menu.push(itemObj);
    return itemObj;
}
function placeOrder(item) {
    cashInRegister += item.price;
    const newOrder = { id: nextOrderId++, item: item, status: "ordered" };
    orderQueue.push(newOrder);
    return newOrder;
}
const addToArray = (array, item) => {
    array.push(item);
    return array;
};
addToArray(menu, { id: nextItemId++, name: "New item", price: 8 });
addToArray(orderQueue, { id: nextOrderId++, item: menu[2], status: "ordered" });
console.log(menu);
console.log(orderQueue);
