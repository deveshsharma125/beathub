import mongoose from "mongoose";
const { Schema, model } = mongoose.Schema;

const songSchema = new Schema({
  title: {
    type: String,  
    required: true,
  },
    artist: {  
        type: String,
        required: true,
        minlength: 3
    },
    genre: {  
        type: String,
        enum: ["Pop", "Rock", "Jazz", "Hip-Hop"],
        default: "Pop"
    },
    duration: {  
        type: Number,
        required: true,
        min: 0
    },
 }, {
    timestamps: true
});

const Song = model("Song", songSchema);
export default Song;