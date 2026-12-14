export type Role = "traveller" | "agent" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // bcrypt hash, never the plain password
  role: Role;
}

// Demo users. Passwords: traveller123 / agent123 / admin123
export const users: User[] = [
  {
    id: "u1",
    name: "Tara Traveller",
    email: "traveller@example.com",
    passwordHash: "$2a$10$l/S.2.QzISxzjOEXIihPKe005LAqxo9FwuXrYctbZdv.jidGEkESO",
    role: "traveller",
  },
  {
    id: "u2",
    name: "Arjun Agent",
    email: "agent@example.com",
    passwordHash: "$2a$10$8STfz0x8cDxCIV76w/UZj.1Bn271tOm6h8FD5FmuooGoftyOPvREO",
    role: "agent",
  },
  {
    id: "u3",
    name: "Asha Admin",
    email: "admin@example.com",
    passwordHash: "$2a$10$HFcgr0Iu8900J7aeiVaDgOqPgCmeKhMjumohwsypheXardaE0mrnO",
    role: "admin",
  },
];

export const findUserByEmail = (email: string) =>
  users.find((u) => u.email.toLowerCase() === email.toLowerCase());
