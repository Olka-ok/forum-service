import UserAccount from '../models/userAccount.model.js';

class UserAccountRepository {
    async register(userData) {
        const user = new UserAccount(userData);
        return user.save();
    }

    async getUser(login) {
        // TODO
    }

    async removeUser(login) {
        return UserAccount.findOneAndDelete({login});
    }

    async updateUser(login, userData) {
        return UserAccount.findOneAndUpdate({login}, userData, {new: true});
    }

    async changeRoles(login, newRoles) {
        const role = await UserAccount.findOneAndUpdate({login}, {roles:newRoles}, {new: true});
        return role;
    }

    async changePassword(login, newPassword) {
        // TODO
    }
}