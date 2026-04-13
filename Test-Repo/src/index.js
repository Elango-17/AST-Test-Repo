import { add, multiply } from "./utils/math.js";
import { capitalize } from "./utils/string.js";
import UserController from "./controllers/userController.js";

const main = async () => {
  console.log("Sum:", add(2, 3));
  console.log("Multiply:", multiply(4, 5));

  console.log(capitalize("hello world"));

  const controller = new UserController();
  const user = await controller.getUser(1);

  console.log(user);
};

main();