import { User } from "@/types/user";

const users: User[] = [
    { id: 1, name: "John Doe", email: "john@mail.com", role: "admin" },
    { id: 2, name: "Anna Smith", email: "anna@mail.com", role: "user" },
    { id: 3, name: "David Lee", email: "david@mail.com", role: "user" },
];

export const fetchUsers = (): Promise<User[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(users), 1000);
    });
};