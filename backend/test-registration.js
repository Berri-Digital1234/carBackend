import axios from 'axios';

const testRegistration = async () => {
  try {
    const response = await axios.post('http://localhost:5000/api/users/register', {
      name: 'Test User',
      email: `test${Date.now()}@example.com`, // Unique email with timestamp
      password: 'password123'
    });
    console.log('Registration successful:', response.data);
  } catch (error) {
    console.error('Registration failed:');
    console.error('Status:', error.response?.status);
    console.error('Data:', error.response?.data);
    console.error('Message:', error.message);
    if (error.request) {
      console.error('Request:', error.request);
    }
  }
};

testRegistration();