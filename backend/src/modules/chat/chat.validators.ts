import Joi from "joi";

export const sendMessageSchema = Joi.object({
  receiverId: Joi.number().required(),
  text: Joi.string().min(1).max(1024).required(),
  replyToId: Joi.number().optional().allow(null),
});

