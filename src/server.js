const app = require('./app');
const connectDB = require('./config/db');
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config({
    path: `.env.${process.env.NODE_ENV || 'development'}`
  });
}

// Connect to DB
connectDB();

const User = require('./models/User');

async function createDefaultUser() {
  const existing = await User.findOne({ email: 'jobportal@gmail.com' });
  if (!existing) {
    const user = new User({
      email: 'jobportal@gmail.com',
      password: 'Jobportal@1234'
    });
    await user.save();
    console.log('Default user created.');
  }
}

createDefaultUser().catch(console.error);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
