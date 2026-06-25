const mongoose = require('mongoose'); 
const assignmentSchema = new mongoose.Schema({ 
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true }, 
    title: { type: String, required: true }, 
    description: String, 
    dueDate: Date, 
    submissions: [{ 
        student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, 
        fileUrl: String, 
        submittedAt: { type: Date, default: Date.now }, 
        grade: Number, 
        feedback: String 
    }] 
}, { timestamps: true }); 
module.exports = mongoose.model('Assignment', assignmentSchema);