const mongoose = require('mongoose'); 
const quizSchema = new mongoose.Schema({ 
    course: { type: mongoose.Schema.Types.ObjectId, 
        ref: 'Course', required: true }, 
        title: { type: String, required: true }, 
        timeLimit: { type: Number, required: true }, // in minutes — used for Quiz Timer feature 
        questions: [{ questionText: String, 
            options: [String], 
            correctAnswer: Number // index of correct option 
            }], 
            attempts: [{ 
                student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, 
                score: Number, 
                submittedAt: Date }]
             }, { timestamps: true }); 
                module.exports = mongoose.model('Quiz', quizSchema);