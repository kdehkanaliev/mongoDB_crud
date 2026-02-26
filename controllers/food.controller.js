import foodModel from "../models/food.model.js";

let getAllFoods = async (req, res, next) => {
  try {
    let foods = await foodModel.find();

    if (req.query.isAvailable) {
      const isAvailable = req.query.isAvailable === "true";

      const filteredFoods = foods.filter(
        (val) => val.isAvailable === isAvailable,
      );

      return res.status(200).json({
        status: "success",
        message: "malumotlar muvaffaqiyatli olindi...",
        data: filteredFoods,
      });
    }

    res.status(200).json({
      status: "success",
      message: "malumotlar muvaffaqiyatli olindi...",
      data: foods,
    });
  } catch (error) {
    next(error);
  }
};

let stats = async (req, res, next) => {
  let data = await foodModel.find();
  let q = 0;
  let avarage = data.map((c) => (q += c.price));
  let totalRating = data.reduce((sum, item) => sum + item.rating, 0);
  let averageRating = totalRating / data.length;
  res.json({
    status: "success",
    data: {
      jami_taomlar: data.length,
      ortacha_narx: avarage / data.length,
      ortacha_reting: averageRating,
      eng_qimmati: Math.max(...data.map((item) => item.price)),
      eng_orzoni: Math.min(...data.map((item) => item.price)),
    },
  });
};

let createFood = async (req, res, next) => {
  try {
    let { name, price, category, isAvailable, rating } = req.body;
    let food = new foodModel({
      name,
      price,
      category,
      isAvailable,
      rating,
    });
    await food.save();
    res.status(200).json({
      status: "succes",
      message: "malumotlar muvaffaqiyatli yuklandi...",
      data: food,
    });
  } catch (error) {
    next(error);
  }
};

let findById = async (req, res, next) => {
  try {
    let food = await foodModel.findById(req.params.id);
    res.status(200).json({
      status: "succes",
      message: "malumot muvaffaqiyatli olindi...",
      data: food,
    });
    await food.save();
  } catch (error) {
    next(error);
  }
};

let updateById = async (req, res, next) => {
  try {
    let { name, price, category, isAvailable, rating } = req.body;
    let food = await foodModel.findById(req.params.id);
    food.name = name || food.name;
    food.price = price || food.price;
    food.category = category || food.category;
    food.isAvailable = isAvailable || food.isAvailable;
    food.rating = rating || food.rating;
    await food.save();
    res.status(200).json({
      status: "succes",
      message: "malumot muvaffaqiyatli olindi...",
      data: food,
    });
  } catch (error) {
    next(error);
  }
};

let available = async (req, res, next) => {
  try {
    let food = await foodModel.findById(req.params.id);
    let { isAvailable } = req.body;
    food.isAvailable = isAvailable;
    await food.save();
    res.status(201).json({
      status: "succes",
      message: "malumot muvaffaqiyatli yangilandi...",
      data: food,
    });
  } catch (error) {
    next(error);
  }
};

let deleteById = async (req, res, next) => {
  try {
    let food = await foodModel.findByIdAndDelete(req.params.id);
    res.status(202).json({
      status: "succes",
      message: "malumot muvaffaqiyatli ochirildi...",
    });

    await food.save();
  } catch (error) {
    next(error);
  }
};

export {
  getAllFoods,
  createFood,
  findById,
  updateById,
  deleteById,
  stats,
  available,
};
