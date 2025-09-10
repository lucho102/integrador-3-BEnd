import { Schema, model } from "mongoose";



const ImageSchema = new Schema ({
fileName: {
    type: String,
    require: true,
    unique: true
},
img: {
    data: Buffer,
    contentType:String
}
})
export const Images = model ("image", ImageSchema)