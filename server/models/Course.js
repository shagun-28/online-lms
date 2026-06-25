const mongoose = require('mongoose'); 
const courseSchema = new mongoose.Schema({ 
    title: { type: String, required: true }, 
    description: { type: String, required: true }, 
    category: { type: String, required: true }, // used for Filter feature 
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] }, 
    thumbnail: { type: String, default: '' }, // used for File Upload feature 
    price: { type: Number, default: 0 }, 
    instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
    studentsEnrolled: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], 
    lessons: [{ 
        title: String, 
        videoUrl: String,
        duration: Number }], 
    createdAt: { type: Date, default: Date.now } }, { timestamps: true }); 
    module.exports = mongoose.model('Course', courseSchema);