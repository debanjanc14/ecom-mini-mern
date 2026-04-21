import mongoose from "mongoose"

const connectDB = async() => {
    try {
        await mongoose.connect("mongodb+srv://debanjanc14:%4012345@cluster0.24ptjbp.mongodb.net/?appName=Cluster0")
        console.log("MongoDB Connected")
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

export default connectDB