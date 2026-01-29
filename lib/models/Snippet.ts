import { Schema, model, models } from "mongoose";

const SnippetSchema = new Schema({
    title: String,
    language: String,
    code: String,
    tags: [String],
    createdAt: { type: Date, default: Date.now },
});

export default models.Snippet || model("Snippet", SnippetSchema);
