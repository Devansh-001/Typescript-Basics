const menu = [
    { id: 1, name: "Item1", price: 8 },
    { id: 2, name: "Item2", price: 10 },
    { id: 3, name: "Item3", price: 5 },
    { id: 4, name: "Item4", price: 28 },
];
let cashInRegister = 100;
let nextOrderId = 1;
let orderQueue = [];
function addNewItem(itemObj) {
    menu.push(itemObj);
}
function placeOrder(itemName) {
    const selectedItem = menu.find(item => item.name == itemName);
    if (!selectedItem) {
        console.error(`${itemName} not found in menu`);
        return;
    }
    cashInRegister += selectedItem.price;
    const newOrder = { id: nextOrderId++, item: selectedItem, status: "ordered" };
    orderQueue.push(newOrder);
    return newOrder;
}
function cancelOrder(orderId) {
    const index = orderQueue.findIndex(orders => orders.id === orderId);
    if (index > -1) {
        orderQueue.splice(index, 1);
    }
    return orderQueue;
}
function completeOrder(orderId) {
    const order = orderQueue.find(order => order.id === orderId);
    if (!order)
        return;
    order.status = "completed";
    return order;
}
export function getItemDetail(identifier) {
    // const itemDetail = menu.find(item => typeof (identifier) === "string" ? item.name.toLowerCase() === identifier.toLowerCase() : item.id === identifier)
    if (typeof (identifier) === "string") {
        const itemDetail = menu.find(item => item.name.toLowerCase() === identifier.toLowerCase());
        console.log(identifier, "\n", itemDetail);
        return itemDetail;
    }
    else if (typeof (identifier) === "number") {
        const itemDetail = menu.find(item => item.id === identifier);
        console.log(identifier, "\n", itemDetail);
        return itemDetail;
    }
    else {
        throw new Error(`Invalid type of argument "${identifier}"`);
    }
}
addNewItem({ id: 5, name: "Item5", price: 10 });
addNewItem({ id: 6, name: "Item6", price: 14 });
addNewItem({ id: 7, name: "Item7", price: 20 });
placeOrder("Item2");
placeOrder("Item6");
placeOrder("Item4");
placeOrder("Item3");
cancelOrder(1);
completeOrder(1);
// console.log("Menu:", menu)
// console.log("Cash in register:", cashInRegister)
// console.log("Order Queue:", orderQueue)
// getItemDetail(4)
