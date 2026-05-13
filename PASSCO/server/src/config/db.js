import mongoose from 'mongoose';

const connectDatabase = async (uri) => {
  if (!uri) {
    throw new Error('MONGO_URI is required');
  }

  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  console.log('MongoDB connected');
};

export default connectDatabase;
