const axios = require('axios');
axios.post('http://localhost:5000/api/auth/register', { username: 'reacttester2', password: 'password123' })
  .then(r => console.log("SUCCESS:", r.data))
  .catch(e => {
    console.log("STATUS:", e.response ? e.response.status : 'Network Error');
    console.log("ERROR DATA:", e.response ? JSON.stringify(e.response.data, null, 2) : e.message);
  });
