import express from "express";
import {
  createHelper,
  getAllHelper,
  updateStatusHelper,
  removeHelper,
} from "../helper/todo.js";
import { createTodoValidation, statusValidation } from "../validations/todo.js";

const router = express.Router();

const respond = (res, success, data, message) =>
  res.json({ success, data, message });

router.post("/", (req, res, next) => {
  try {
    createTodoValidation(req.body);
    const todo = createHelper(req.body);
    respond(res, true, todo, "Todo created");
  } catch (err) {
    next(err);
  }
});

router.get("/", (req, res, next) => {
  try {
    if (req.query.status) {
      statusValidation({ status: req.query.status });
    }
    const todos = getAllHelper();
    respond(res, true, todos, "Success");
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", (req, res, next) => {
  try {
    statusValidation(req.body);
    const todo = updateStatusHelper(Number(req.params.id), req.body.status);
    respond(res, true, todo, "Todo updated");
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", (req, res, next) => {
  try {
    removeHelper(Number(req.params.id));
    respond(res, true, null, "Todo deleted");
  } catch (err) {
    next(err);
  }
});

export default router;
