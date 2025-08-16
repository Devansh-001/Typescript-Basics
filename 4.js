"use strict";
// type Item = {
//     name: string,
//     price: number
// }
// const menu:Item[] = [
//     { name: "Item1", price: 8 },
//     { name: "Item2", price: 10 },
//     { name: "Item3", price: 5 },
//     { name: "Item4", price: 28 },
// ]
// let cashInRegister: number = 100
// let nextOrderId: number = 1
// let orderQueue = []
// function addNewItem(itemObj:Item) {
//     menu.push(itemObj)
// }
// function placeOrder(itemName: string) {
//     const selectedItem = menu.find(item => item.name == itemName)
//     if (!selectedItem) {
//         console.error(`${itemName} not found in menu`)
//         return
//     }
//     cashInRegister += selectedItem.price
//     const newOrder = { id: nextOrderId++, item: selectedItem, status: "ordered" }
//     orderQueue.push(newOrder)
//     return newOrder
// }
// function completeOrder(orderId: number) {
//     const order = orderQueue.find(order => order.id === orderId)
//     if (!order) return
//     order.status = "completed"
//     return order
// }
// addNewItem({ name: "Item5", price: 10 })
// addNewItem({ name: "Item6", price: 14 })
// addNewItem({ name: "Item7", price: 20 })
// placeOrder("Item3")
// completeOrder(1)
// console.log("Menu:", menu)
// console.log("Cash in register:", cashInRegister)
// console.log("Order Queue:", orderQueue)
