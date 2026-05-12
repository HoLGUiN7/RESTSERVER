import { Request, Response } from "express";

const todos = [
  { id: 1, text: "Buy bread", createdAt: new Date() },
  { id: 2, text: "Buy Milk", createdAt: null },
  { id: 3, text: "Buy Cereal", createdAt: new Date() },
];

export class TodosController {
  //DI
  constructor() {}

  public getTodos = (req: Request, res: Response) => {
    return res.json(todos);
  };

  public getTodoById = (req: Request, res: Response) => {
    const id = +req.params.id;
    const todo = todos.find((todo) => todo.id === id);

    if (todo) {
      return res.json(todo);
    } else if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    } else {
      return res.status(404).json({ message: "Todo not found" });
    }
  };

  public createTodo = (req: Request, res: Response) => {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: "Text is required" });
    }

    const newTodo = {
      id: todos.length + 1,
      text: text,
      createdAt: null, 
    };

    todos.push(newTodo);

    res.json(newTodo);

  }

  public updateTodo = (req: Request, res: Response) => {
    const id = +req.params.id;
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
    const todo = todos.find((todo) => todo.id === id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    const { text, createdAt } = req.body;

    todo.text = text || todo.text;
    (createdAt ===  "null") 
     ? todo.createdAt = null
     : todo.createdAt = new Date(createdAt) || todo.createdAt;
    res.json(todo);
  }

  public deleteTodo = (req: Request, res: Response) => {
    const id = +req.params.id;
    const index = todos.find(todo => todo.id === id);
    if (!index) return res.status(404).json({ message: `Todo not found with id ${ id }` });
    todos.splice(todos.indexOf(index), 1);
    res.json(index);
  }
}
