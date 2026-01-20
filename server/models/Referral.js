import mongoose from 'mongoose';

const referralSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  code: {
    type: String,
    required: true,
    unique: true
  },
  usageCount: {
    type: Number,
    default: 0
  },
  maxUses: {
    type: Number,
    default: 10
  },
  discountAmount: {
    type: Number,
    required: true,
    default: 200 // ₹200 discount
  },
  active: {
    type: Boolean,
    default: true
  },
  expiresAt: {
    type: Date,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster lookups
referralSchema.index({ code: 1 });
referralSchema.index({ userId: 1 });

const Referral = mongoose.model('Referral', referralSchema);

export default Referral;