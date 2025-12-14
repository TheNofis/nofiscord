import Joi from "joi";

export const updateStatusSchema = Joi.object({
  status: Joi.string().valid("ONLINE", "AWAY", "DND", "OFFLINE").required(),
});

