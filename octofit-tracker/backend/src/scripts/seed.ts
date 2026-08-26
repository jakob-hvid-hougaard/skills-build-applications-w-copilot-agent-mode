import mongoose from 'mongoose';
import { Activity, LeaderboardEntry, Team, User, Workout } from '../models/index.js';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.create([
      { username: 'maya-chen', email: 'maya.chen@example.com', displayName: 'Maya Chen' },
      { username: 'noah-williams', email: 'noah.williams@example.com', displayName: 'Noah Williams' },
      { username: 'sofia-rodriguez', email: 'sofia.rodriguez@example.com', displayName: 'Sofia Rodriguez' },
      { username: 'liam-johnson', email: 'liam.johnson@example.com', displayName: 'Liam Johnson' },
    ]);

    const teams = await Team.create([
      {
        name: 'Trail Blazers',
        description: 'Building endurance one mile at a time.',
        memberIds: [users[0]._id, users[1]._id],
      },
      {
        name: 'Power Squad',
        description: 'Strength, consistency, and good form.',
        memberIds: [users[2]._id, users[3]._id],
      },
    ]);

    await User.bulkWrite([
      { updateOne: { filter: { _id: users[0]._id }, update: { teamId: teams[0]._id } } },
      { updateOne: { filter: { _id: users[1]._id }, update: { teamId: teams[0]._id } } },
      { updateOne: { filter: { _id: users[2]._id }, update: { teamId: teams[1]._id } } },
      { updateOne: { filter: { _id: users[3]._id }, update: { teamId: teams[1]._id } } },
    ]);

    await Activity.create([
      { userId: users[0]._id, type: 'running', durationMinutes: 35, points: 70 },
      { userId: users[1]._id, type: 'walking', durationMinutes: 45, points: 45 },
      { userId: users[2]._id, type: 'strength training', durationMinutes: 30, points: 60 },
      { userId: users[3]._id, type: 'running', durationMinutes: 25, points: 50 },
    ]);

    await LeaderboardEntry.create([
      { userId: users[0]._id, points: 320, rank: 1, period: 'monthly' },
      { userId: users[2]._id, points: 285, rank: 2, period: 'monthly' },
      { userId: users[1]._id, points: 240, rank: 3, period: 'monthly' },
      { userId: users[3]._id, points: 190, rank: 4, period: 'monthly' },
    ]);

    await Workout.create([
      {
        title: 'Easy Run',
        description: 'A steady run to build aerobic endurance.',
        difficulty: 'beginner',
        durationMinutes: 25,
        activityType: 'running',
      },
      {
        title: 'Full-Body Circuit',
        description: 'A balanced circuit using bodyweight exercises.',
        difficulty: 'intermediate',
        durationMinutes: 30,
        activityType: 'strength training',
      },
      {
        title: 'Hill Intervals',
        description: 'Short uphill efforts with recovery between rounds.',
        difficulty: 'advanced',
        durationMinutes: 35,
        activityType: 'running',
      },
    ]);

    console.log('Database seeding complete');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
