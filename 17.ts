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

// let cashInRegister: number = 100
// let nextOrderId: number = 1
// let orderQueue: Order[] = []
// let nextItemId: number = 1

// const menu: Item[] = [
//     { id: nextItemId++, name: "Item1", price: 8 },
//     { id: nextItemId++, name: "Item2", price: 10 },
//     { id: nextItemId++, name: "Item3", price: 5 },
//     { id: nextItemId++, name: "Item4", price: 28 },
// ]

// function addNewItem(itemObj: Omit<Item, "id">): Item {
//     const newItem = { id: nextItemId++, ...itemObj }
//     menu.push(newItem)
//     return newItem
// }

// function placeOrder(itemName: string): Order | undefined {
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

// function cancelOrder(orderId: number): Order[] {
//     const index = orderQueue.findIndex(orders => orders.id === orderId);
//     if (index > -1) {
//         orderQueue.splice(index, 1);
//     }
//     return orderQueue
// }

// function completeOrder(orderId: number): Order | undefined {
//     const order = orderQueue.find(order => order.id === orderId)
//     if (!order) return
//     order.status = "completed"
//     return order
// }

// export function getItemDetail(identifier: string | number): Item | undefined {
//     // const itemDetail = menu.find(item => typeof (identifier) === "string" ? item.name.toLowerCase() === identifier.toLowerCase() : item.id === identifier)
//     if (typeof (identifier) === "string") {
//         const itemDetail = menu.find(item => item.name.toLowerCase() === identifier.toLowerCase())
//         console.log(identifier, "\n", itemDetail)
//         return itemDetail
//     }
//     else if (typeof (identifier) === "number") {
//         const itemDetail = menu.find(item => item.id === identifier)
//         console.log(identifier, "\n", itemDetail)
//         return itemDetail
//     }
//     else {
//         throw new Error(`Invalid type of argument "${identifier}"`)
//     }
// }

// addNewItem({ name: "Item5", price: 10 })
// addNewItem({ name: "Item6", price: 14 })
// addNewItem({ name: "Item7", price: 20 })


// // placeOrder("Item2")
// // placeOrder("Item6")
// // placeOrder("Item4")
// // placeOrder("Item3")

// // cancelOrder(1)

// // completeOrder(1)

// console.log("Menu:", menu)
// // console.log("Cash in register:", cashInRegister)
// // console.log("Order Queue:", orderQueue)

// // getItemDetail(4)
