import { Request, Response } from "express";
import { User } from "../models/User";

const users: User[] = [
    {id: 1, user_name: "Ronaldo"},
    {id: 2, user_name: "Henrique"},
    {id: 3, user_name: "Presolpina"},
    {id: 4, user_name: "Gabriel"}
];

export const getAllUsers = (req: Request, res: Response): void => {
    res.json(users);
};

export const getUserById = (req: Request, res: Response): void => {
    const { id } = req.params;
    const userId = parseInt(id, 10);
    const user = users.find(u => u.id === userId);

    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ message: "Usuário não encontrado 😭" });
    }
};