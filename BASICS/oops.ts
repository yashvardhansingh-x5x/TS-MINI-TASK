class AppUser {
  public name: string;
  private password: string;
  protected age: number;

  constructor(name: string, password: string, age: number) {
    this.name = name;
    this.password = password;
    this.age = age;
  }

  getName() {
    return this.name;
  }
}

class Admin extends AppUser {
  public role: string;

  constructor(name: string, password: string, age: number, role: string) {
    super(name, password, age);
    this.role = role;
  }
}

const admin = new Admin("Yash", "1234", 21, "superadmin");

console.log(admin.getName());

export {};