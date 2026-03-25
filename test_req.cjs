const axios = require('axios');
axios.post('http://127.0.0.1:5000/api/auth/register', { username: 'reacttester6', password: 'password123' })
  .then(r => console.log("SUCCESS:", r.data))
  .catch(e => {
    console.log("STATUS:", e.response ? e.response.status : e.message);
    console.log("ERROR DATA:", e.response ? JSON.stringify(e.response.data, null, 2) : e.message);
  });
