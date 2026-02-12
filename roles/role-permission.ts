const roles = [
  {
    id: 1,
    name: "Admin",
    permissions: ["create", "read", "update", "delete"],
  },
  {
    id: 2,
    name: "Moderator",
    permissions: ["read"],
  },
];

export default roles;
