import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  department: { type: String, required: true },
  examName: { type: String, required: true },
  description: { type: String, required: true },
  qualification: { type: String, required: true },
  salary: { type: String, required: true },
  vacancy: String,
  lastDate: { type: String, required: true },
  notificationLink: { type: String, required: true },
  applyLink: String,
  education: {
    type: String,
    enum: [
      "Below 10th",
      "10th Pass",
      "12th Pass",
      "Graduate",
      "Post Graduate",
      "Diploma/ITI",
      "Professional Degree",
      "Other"
    ],
    required: true
  },
  applicationFee: {
    general: { type: String, default: "₹100" },
    obc: { type: String, default: "₹100" },
    ews: { type: String, default: "₹100" },
    sc_st: { type: String, default: "Nil" },
    women: { type: String, default: "Nil" }
  }
}, { timestamps: true });

export default mongoose.model('Job', jobSchema);
