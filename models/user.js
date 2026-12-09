const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  phoneNumber: String,
  email: String,
  password: String,
  address: String,
  img: String,
  volunteerStatus: String,
  notify: Boolean,
  available: { type: Boolean, default: false },
  role: {
  type: String,
  enum: ['user', 'volunteer'],
  default: 'user'
}

});

// Never send the password hash to a client, including inside populated documents
userSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.password;
    return ret;
  }
});

module.exports = mongoose.model('User', userSchema);
