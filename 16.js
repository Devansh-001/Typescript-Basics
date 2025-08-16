"use strict";
// type User = {
//     id: number,
//     username: string,
//     role: "member" | "contributor" | "admin"
// }
// type UpdatedUser = Partial<User>
// type OmittedId = Omit<User, "id">
// let nextUserId = 1;
// const users: User[] = [
//     { id: nextUserId++, username: "Name1", role: "contributor" },
//     { id: nextUserId++, username: "Name2", role: "admin" },
//     { id: nextUserId++, username: "Name3", role: "member" },
//     { id: nextUserId++, username: "Name4", role: "contributor" }
// ]
// // const updateUser = (id: number, updates: Partial<User>): User | undefined => {
// const updateUser = (id: number, updates: UpdatedUser): User | undefined => {
//     const foundUser = users.find(user => user.id === id);
//     if (foundUser) {
//         const updatedUser = Object.assign(foundUser, updates);
//         return updatedUser
//     }
// }
// // const addNewUser = (newUser: Omit<User, "id">): User => {
// const addNewUser = (newUser: OmittedId): User => {
//     const user: User = { id: nextUserId++, ...newUser }
//     users.push(user)
//     return user
// }
// // updateUser(1, { username: "Name5" })
// // updateUser(2, { username: "Name7" })
// // updateUser(4, { role: "admin" })
// addNewUser({ username: "Name5", role: "contributor" })
// console.log(users)
