import type { Express } from "express";

export default function QueryParameters(app: Express) {
  const calculator = (req, res) => {
    const { a, b, operation } = req.query;
    let result: number | string = 0;
    switch (operation) {
      case "add":
        result = parseInt(String(a)) + parseInt(String(b));
        break;
      case "subtract":
        result = parseInt(String(a)) - parseInt(String(b));
        break;
      // on your own
      case "multiply":
        result = parseInt(String(a)) * parseInt(String(b));
        break;
      case "divide":
        result = parseInt(String(a)) / parseInt(String(b));
        break;
      default:
        result = "Invalid operation";
    }
    res.send(result.toString());
  };
  app.get("/lab5/calculator", calculator);
}
