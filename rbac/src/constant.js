const user = {
  name: "asad",
};
const randomUser = [
  { ...user, role: "admin" },
  { ...user, role: "editor" },
  { ...user, role: "user" },
];

export const currentUser =
  randomUser[Math.floor(Math.random() * randomUser.length)];
