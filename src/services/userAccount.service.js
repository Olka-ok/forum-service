class UserAccountService {
    async register(user) {
        // TODO {
        //     "login": {{user}},
        //     "password": "1234",
        //     "firstName": "John",
        //     "lastName": "Smith"
        // }
    }

    async getUser(login) {
        // TODO return user profile
    }

    async removeUser(login) {
        // TODO remove user and return user profile
    }

    async updateUser(login, user) {
        // TODO update user and return user profile
    }

    async changeRoles(login, role, isAddRole) {
        // TODO add or remove role and return user profile
    }


    async changePassword(login, newPassword) {
        // TODO change password
    }
}

export default new UserAccountService();
