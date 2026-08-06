const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

const getAdminStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const products = await Product.countDocuments();
    const orders = await Order.countDocuments();

    const revenueData = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" },
        },
      },
    ]);

    const revenue =
      revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    res.json({
      users,
      products,
      orders,
      revenue,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to load analytics",
    });
  }
};

module.exports = {
  getAdminStats,
};