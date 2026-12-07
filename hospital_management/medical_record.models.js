import mongoose from "mongoose"

const medicalRecordSchema = new mongoose.Schema({
    patientName:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Patient"
    },
    treatment:{
        type:String,
        required:true
    },
    medications:{
        type:String,
        required:true
    },
    encounterDate:{
        type:String,
        required:true
    }
},{timestamps:true})

export const MedicalRecord = mongoose.model("MedicalRecord",medicalRecordSchema)