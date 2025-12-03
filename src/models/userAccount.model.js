import {model, Schema} from 'mongoose';

const userAccountSchema = new Schema({
    login: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    roles: {
        type: [String],
        default: []
    }
})

export default model('UserAccount', userAccountSchema);