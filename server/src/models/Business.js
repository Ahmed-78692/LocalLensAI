const mongoose = require('mongoose');

const competitorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: String,
  products: [String],
  pricing: String,
  onlinePresence: String,
  strengths: [String],
  weaknesses: [String],
  notes: String
});

const businessSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'restaurant',
      'cafe',
      'salon',
      'boutique',
      'grocery',
      'electronics',
      'pharmacy',
      'gym',
      'tuition',
      'bakery',
      'laundry',
      'repair',
      'other'
    ]
  },
  description: {
    type: String,
    maxlength: 1000
  },
  location: {
    city: { type: String, required: true },
    area: { type: String, required: true },
    state: { type: String, required: true }
  },
  products: [{
    name: String,
    price: Number,
    description: String
  }],
  targetCustomers: {
    type: String,
    maxlength: 500
  },
  monthlyRevenue: {
    type: String,
    enum: ['below_10k', '10k_50k', '50k_1l', '1l_5l', '5l_10l', 'above_10l']
  },
  employeeCount: {
    type: Number,
    default: 1
  },
  yearsInBusiness: {
    type: Number,
    default: 0
  },
  onlinePresence: {
    website: String,
    instagram: String,
    facebook: String,
    google_business: String
  },
  challenges: [String],
  competitors: [competitorSchema],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

businessSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Business', businessSchema);
