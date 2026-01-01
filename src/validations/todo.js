import Joi from "joi";

export const createTodoValidation = (payload) => {
  const createTodoSchema = Joi.object({
    title: Joi.string().min(1).required(),
    status: Joi.string().valid("pending", "done").required(),
  });

  const { error } = createTodoSchema.validate(payload);
  if (error) throw error;
};

export const statusValidation = (payload) => {
  const statusTodoSchema = Joi.object({
    status: Joi.string().valid("pending", "done").required(),
  });

  const { error } = statusTodoSchema.validate(payload);
  if (error) throw error;
};
