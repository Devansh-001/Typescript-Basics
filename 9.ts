// type OrderStatus = "ordered" | "completed"

// type Item = {
//     id: number,
//     name: string,
//     price: number
// }

// type Order = {
//     id: number,
//     item: Item,
//     status: OrderStatus
// }

// const menu: Item[] = [
//     { id: 1, name: "Item1", price: 8 },
//     { id: 2, name: "Item2", price: 10 },
//     { id: 3, name: "Item3", price: 5 },
//     { id: 4, name: "Item4", price: 28 },
// ]

// let cashInRegister: number = 100
// let nextOrderId: number = 1
// let orderQueue: Order[] = []


// function addNewItem(itemObj: Item) {
//     menu.push(itemObj)
// }

// function placeOrder(itemName: string) {
//     const selectedItem = menu.find(item => item.name == itemName)
//     if (!selectedItem) {
//         console.error(`${itemName} not found in menu`)
//         return
//     }
//     cashInRegister += selectedItem.price
//     const newOrder: Order = { id: nextOrderId++, item: selectedItem, status: "ordered" }
//     orderQueue.push(newOrder)
//     return newOrder
// }

// function cancelOrder(orderId: number) {
//     const index = orderQueue.findIndex(orders => orders.id === orderId);
//     if (index > -1) {
//         orderQueue.splice(index, 1);
//     }
//     return orderQueue
// }

// function completeOrder(orderId: number) {
//     const order = orderQueue.find(order => order.id === orderId)
//     if (!order) return
//     order.status = "completed"
//     return order
// }

// addNewItem({ id: 5, name: "Item5", price: 10 })
// addNewItem({ id: 6, name: "Item6", price: 14 })
// addNewItem({ id: 7, name: "Item7", price: 20 })


// placeOrder("Item2")
// placeOrder("Item6")
// placeOrder("Item4")
// placeOrder("Item3")

// cancelOrder(1)

// completeOrder(1)

// console.log("Menu:", menu)
// console.log("Cash in register:", cashInRegister)
// console.log("Order Queue:", orderQueue)

