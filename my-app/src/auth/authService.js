const login = async (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fakeUser = JSON.parse(localStorage.getItem("users"));
      const user = fakeUser?.find(
        (u) => u.email === userData.email && u.password === userData.password
      );
      if (user) {
        const token = "fake-jwt-token" + Date.now();
        resolve({ user, token });
      } else {
        reject({ message: "Invalid email or password" });
      }
    }, 1000);
  });
};

const register = async (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fakeUser = JSON.parse(localStorage.getItem("users"));

      const exists = fakeUser?.find((u) => u.email === userData.email);

      if (exists) {
        reject({ message: "User already exists" });
      } else {
        fakeUser?.push(userData);
        localStorage.setItem("users", JSON.stringify(fakeUser));
        resolve({ user: userData, token: "fake-jwt-token" + Date.now() });
      }
    }, 1000);
  });
};

const authService = { login, register };
export default authService;
