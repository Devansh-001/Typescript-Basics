type OrderStatus = "ordered" | "completed"

type Item = {
    id: number,
    name: string,
    price: number
}

type Order = {
    id: number,
    item: Item,
    status: OrderStatus
}

let cashInRegister: number = 100
let nextOrderId: number = 1
let orderQueue: Order[] = []
let nextItemId: number = 1

const menu: Item[] = [
    { id: nextItemId++, name: "Item1", price: 8 },
    { id: nextItemId++, name: "Item2", price: 10 },
    { id: nextItemId++, name: "Item3", price: 5 },
    { id: nextItemId++, name: "Item4", price: 28 },
]

function addNewItem(itemObj: Item): Item {
    menu.push(itemObj)
    return itemObj
}

function placeOrder(item: Item): Order | undefined {
    cashInRegister += item.price
    const newOrder: Order = { id: nextOrderId++, item: item, status: "ordered" }
    orderQueue.push(newOrder)
    return newOrder
}


const addToArray = <T>(array: T[], item: T): T[] => {
    array.push(item);
    return array;
}

// addToArray(menu, { id: nextItemId++, name: "New item", price: 8 })
// addToArray(orderQueue, { id: nextOrderId++, item: menu[2], status: "completed" })

addToArray<Item>(menu, { id: nextItemId++, name: "New item", price: 8 })
addToArray<Order>(orderQueue, { id: nextOrderId++, item: menu[2], status: "completed" })

console.log(menu)
console.log(orderQueue)