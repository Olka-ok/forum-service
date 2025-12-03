import userAccountService from "../services/userAccount.service.js";

class UserAccountController {
    // не делаем login and password
    // controller and router
    // *middleware
    //** repositories and models
    async register(req, res, next) {
        try {
            const user = await userAccountService.register(req.body);
            return res.status(200).send(user);
        } catch (error) {
            return next(error)
        }
    }

    async getLogin(req, res, next) {
        // TODO
    }

    async removeUser(req, res, next) {
        try {
            const {login} = req.body;
            const user = await userAccountService.removeUser(login);
            return res.json(user);
        } catch (error) {
            return next(error)
        }
    }

    async updateUser(req, res, next) {
        try{
            const user = await userAccountService.updateUser(req.body);
            return res.json(user);
        } catch (error) {
            return next(error)
        }
    }

    async changeRoles(req, res, next) {
        try {
            const {login, role, isAddRole} = req.body;
            const user = await userAccountService.changeRoles(login, role, isAddRole);
            return res.json(user);
        } catch (error) {
            return next(error)
        }
    }

    async changePassword(req, res, next) {
        // TODO
    }
}

export default new UserAccountController();