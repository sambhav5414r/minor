import ContactMessage from "../models/ContactMessage.mjs";
import appError from "../utils/appError.mjs";

export const createContactMessage = async (req, res, next) => {
  try {
    const { email, fullName, category, message } = req.body;

    if (!email || !fullName || !category || !message) {
      return next(new appError("All fields are required", 400));
    }

    const newMessage = await ContactMessage.create({
      email,
      fullName,
      category,
      message,
    });

    res.status(201).json({
      status: "success",
      message: "Message sent successfully",
      data: newMessage,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllContactMessages = async (req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      results: messages.length,
      data: messages,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteContactMessage = async (req, res, next) => {
  try {
    const message = await ContactMessage.findByIdAndDelete(req.params.id);

    if (!message) {
      return next(new appError("Message not found", 404));
    }

    res.status(200).json({
      status: "success",
      message: "Message deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
