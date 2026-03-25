const axios = require('axios');
axios.post('http://localhost:5000/api/auth/register', { username: 'tester1', password: 'password' })
  .then(r => console.log(r.data))
  .catch(e => console.log(e.response ? e.response.data : e.message));
