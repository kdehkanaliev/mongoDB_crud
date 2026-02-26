import mongoose, { Schema } from "mongoose";

let foodSchema = new Schema({
  name: {
    type: String,
    required: [true, "Ism kiritish shart"],
    minlength: 2,
  },

  price: {
    type: Number,
    required: [true, "Qiymati bo‘lishi shart"],
    min: 0,
  },

  category: {
    type: String,
    required: [true, "Kategoriya bo‘lishi shart"],
  },

  isAvailable: {
    type: Boolean,
    required: [true, "Mavjudlik holati bo‘lishi shart"],
  },

  rating: {
    type: Number,
    required: [true, "Rating bo‘lishi shart"],
    min: 0,
    max: 5,
  },
});

let foodModel = mongoose.model("Food", foodSchema);

export default foodModel;
