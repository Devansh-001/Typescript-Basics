"use strict";
// const menu = [
//   { name: "Item1", price: 8 },
//   { name: "Item2", price: 10 },
//   { name: "Item3", price: 5 },
//   { name: "Item4", price: 28 },
// ]
// let cashInRegister = 100
// let nextOrderId = 1
// const orderQueue = []
// function addNewItem(itemObj) {
//   menu.push(itemObj)
// }
// function placeOrder(itemName) {
//   const selectedItem = menu.find(item => item.name == itemName)
//   if(!selectedItem) {
//     console.error(`${itemName} not found in menu`)
//     return
//   }
//   cashInRegister += selectedItem.price
//   const newOrder = { id: nextOrderId++, item: selectedItem, status: "ordered" }
//   orderQueue.push(newOrder)
//   return newOrder
// }
// function completeOrder(orderId) {
//   let order = orderQueue.find(order => order.id === orderId)
//   order.status = "completed"
//   return order
// }
// addNewItem({ name: "Item5", cost: 10 })
// addNewItem({ name: "Item6", cost: 14 })
// addNewItem({ name: "Item7", cost: 20 })
// placeOrder("Item3")
// completeOrder(1)
// console.log("Menu:", menu)
// console.log("Cash in register:", cashInRegister)
// console.log("Order Queue:", orderQueue)
