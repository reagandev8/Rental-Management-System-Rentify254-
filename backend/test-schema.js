const mongoose = require('mongoose');
const User = require('./models/User');

console.log("Schema paths:", Object.keys(User.schema.paths));
console.log("Role enum:", User.schema.paths.role.enumValues);
