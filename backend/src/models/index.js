const { sequelize } = require('../config/database');
const Branch = require('./Branch');
const User = require('./User');
const Category = require('./Category');
const Product = require('./Product');
const Inventory = require('./Inventory');
const SalesOrder = require('./SalesOrder');
const SalesOrderItem = require('./SalesOrderItem');
const DailySummary = require('./DailySummary');

// ============================================
// ASSOCIATIONS
// ============================================

// Branch associations
Branch.hasMany(User, { foreignKey: 'branchId', as: 'users' });
Branch.hasMany(Inventory, { foreignKey: 'branchId', as: 'inventory' });
Branch.hasMany(SalesOrder, { foreignKey: 'branchId', as: 'salesOrders' });
Branch.hasMany(DailySummary, { foreignKey: 'branchId', as: 'dailySummaries' });

// User associations
User.belongsTo(Branch, { foreignKey: 'branchId', as: 'branch' });
User.hasMany(SalesOrder, { foreignKey: 'cashierId', as: 'salesOrders' });

// Category associations
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Category.hasMany(Category, { foreignKey: 'parentId', as: 'children' });
Category.belongsTo(Category, { foreignKey: 'parentId', as: 'parent' });

// Product associations
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
Product.hasMany(Inventory, { foreignKey: 'productId', as: 'inventory' });
Product.hasMany(SalesOrderItem, { foreignKey: 'productId', as: 'salesOrderItems' });

// Inventory associations
Inventory.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
Inventory.belongsTo(Branch, { foreignKey: 'branchId', as: 'branch' });

// SalesOrder associations
SalesOrder.belongsTo(Branch, { foreignKey: 'branchId', as: 'branch' });
SalesOrder.belongsTo(User, { foreignKey: 'cashierId', as: 'cashier' });
SalesOrder.hasMany(SalesOrderItem, { foreignKey: 'orderId', as: 'items' });

// SalesOrderItem associations
SalesOrderItem.belongsTo(SalesOrder, { foreignKey: 'orderId', as: 'order' });
SalesOrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// DailySummary associations
DailySummary.belongsTo(Branch, { foreignKey: 'branchId', as: 'branch' });
DailySummary.belongsTo(User, { foreignKey: 'closedBy', as: 'closedByUser' });

module.exports = {
  sequelize,
  Branch,
  User,
  Category,
  Product,
  Inventory,
  SalesOrder,
  SalesOrderItem,
  DailySummary
};