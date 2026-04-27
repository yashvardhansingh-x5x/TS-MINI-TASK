import axios from "axios";

type User = {
  id: number;
  name: string;
};

class UserService {
  async getUsers(): Promise<User[]> {
    const res = await axios.get<User[]>(
      "https://jsonplaceholder.typicode.com/users"
    );
    return res.data;
  }
}

const service = new UserService();

service.getUsers().then(users => {
  users.forEach(u => console.log(u.name));
});