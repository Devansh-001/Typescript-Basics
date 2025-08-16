"use strict";
// type User = {
//     id: number,
//     username: string,
//     role: "member" | "contributor" | "admin"
// }
// type UpdatedUser = Partial<User>
// const users: User[] = [
//     { id: 1, username: "Name1", role: "contributor" },
//     { id: 2, username: "Name2", role: "admin" },
//     { id: 3, username: "Name3", role: "member" },
//     { id: 4, username: "Name4", role: "contributor" }
// ]
// // const updateUser = (id: number, updates: Partial<User>): User | undefined => {
// const updateUser = (id: number, updates: UpdatedUser): User | undefined => {
//     const foundUser = users.find(user => user.id === id);
//     if (foundUser) {
//         const updatedUser = Object.assign(foundUser, updates);
//         return updatedUser
//     }
// }
// updateUser(1, { username: "Name5" })
// updateUser(2, { username: "Name7" })
// updateUser(4, { role: "admin" })
// console.log(users)
