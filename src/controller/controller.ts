import { NextFunction, Request, Response } from "express";
import TodoModel from "../model/model";

export const todos = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const results = await TodoModel.find();
        return res.status(200).json({ todos: results, count: results.length });
    } catch (err) {
        next(err);
    }
};

export const todo = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const title = req.body?.title;
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({ error: "A non-empty title is required" });
        }
        const result = await new TodoModel({ title: title.trim() }).save();
        return res.status(201).json({ todo: result });
    } catch (err) {
        next(err);
    }
};
