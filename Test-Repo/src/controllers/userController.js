import { fetchUser } from "../services/apiService.js";
import User from "../models/User.js";

export default class UserController {
  async getUser(id) {
    const data = await fetchUser(id);
    return new User(data.id, data.name, data.email);
  }
}