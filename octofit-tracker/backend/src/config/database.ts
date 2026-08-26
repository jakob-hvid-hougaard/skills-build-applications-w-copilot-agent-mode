import mongoose from 'mongoose';

export const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

export const db = mongoose.connection;

export async function connectDatabase(): Promise<void> {
  await mongoose.connect(connectionString, { serverSelectionTimeoutMS: 2000 });
  console.log('Connected to octofit_db');
}

db.on('error', (error) => console.error('MongoDB connection error:', error));
