import Joi from 'joi';

// Validation middleware
export const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

// User validation schemas
export const userSchemas = {
  register: Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
  }),
  
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),
  
  updateProfile: Joi.object({
    name: Joi.string().min(2).max(50),
    email: Joi.string().email(),
    phone: Joi.string().optional(),
    password: Joi.string().min(6).optional()
  })
};

// Car validation schemas
export const carSchemas = {
  create: Joi.object({
    brand: Joi.string().required(),
    model: Joi.string().required(),
    type: Joi.string().required(),
    price: Joi.number().positive().required(),
    seats: Joi.number().integer().positive().required(),
    transmission: Joi.string().valid('Automatic', 'Manual').required(),
    image: Joi.string().uri().required()
  }),
  
  update: Joi.object({
    brand: Joi.string().optional(),
    model: Joi.string().optional(),
    type: Joi.string().optional(),
    price: Joi.number().positive().optional(),
    seats: Joi.number().integer().positive().optional(),
    transmission: Joi.string().valid('Automatic', 'Manual').optional(),
    image: Joi.string().uri().optional()
  })
};

// Booking validation schemas
export const bookingSchemas = {
  create: Joi.object({
    carId: Joi.string().required(),
    pickupDate: Joi.date().iso().required(),
    returnDate: Joi.date().iso().greater(Joi.ref('pickupDate')).required()
  }),
  
  updateStatus: Joi.object({
    status: Joi.string().valid('pending', 'confirmed', 'active', 'completed', 'cancelled').required()
  })
};