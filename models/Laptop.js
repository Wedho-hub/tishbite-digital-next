import mongoose from "mongoose";

// Every store listing, whatever the gadget. The store began as laptops only;
// the model, collection and API keep that name so nothing has to migrate.
const laptopSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    condition: { type: String, trim: true, default: "Used" },
    specs: { type: String, required: false },
    price: { type: Number, required: true, min: 0 },
    images: { type: [String], default: [] },
    imagePublicIds: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["available", "sold"],
      default: "available",
    },
  },
  { timestamps: true }
);

laptopSchema.index({ status: 1, createdAt: -1 });

export default mongoose.models.Laptop || mongoose.model("Laptop", laptopSchema);
