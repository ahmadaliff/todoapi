import request from "supertest";
import app from "../src/app.js";

describe("Todo API - Full Test Cases", () => {
  describe("POST /todos", () => {
    it("should create todo successfully", async () => {
      const res = await request(app)
        .post("/todos")
        .send({ title: "Belajar Test", status: "pending" });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe("Belajar Test");
    });

    it("should fail when title is empty", async () => {
      const res = await request(app).post("/todos").send({ status: "pending" });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it("should fail when status is invalid", async () => {
      const res = await request(app)
        .post("/todos")
        .send({ title: "Test", status: "invalid" });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe("GET /todos", () => {
    it("should return all todos", async () => {
      const res = await request(app).get("/todos");
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it("should filter todos by status", async () => {
      const res = await request(app).get("/todos?status=pending");
      expect(res.statusCode).toBe(200);
    });

    it("should fail on invalid status filter", async () => {
      const res = await request(app).get("/todos?status=invalid");
      expect(res.statusCode).toBe(400);
    });
  });

  describe("PATCH /todos/:id", () => {
    it("should update todo status", async () => {
      const create = await request(app)
        .post("/todos")
        .send({ title: "Update Test", status: "pending" });

      const id = create.body.data.id;

      const res = await request(app)
        .patch(`/todos/${id}`)
        .send({ status: "done" });

      expect(res.statusCode).toBe(200);
      expect(res.body.data.status).toBe("done");
    });

    it("should fail if todo not found", async () => {
      const res = await request(app)
        .patch("/todos/9999")
        .send({ status: "done" });

      expect(res.statusCode).toBe(400);
    });
  });

  describe("DELETE /todos/:id", () => {
    it("should delete todo", async () => {
      const create = await request(app)
        .post("/todos")
        .send({ title: "Delete Test", status: "pending" });

      const id = create.body.data.id;

      const res = await request(app).delete(`/todos/${id}`);
      expect(res.statusCode).toBe(200);
    });

    it("should fail if todo not found", async () => {
      const res = await request(app).delete("/todos/9999");
      expect(res.statusCode).toBe(400);
    });
  });
});
