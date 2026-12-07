export const USERS = [
  {
    id: 1,
    name: 'Asha Karki',
    email: 'asha@example.edu',
    role: 'Admin',
    bio: 'Leads the frontend lab and keeps the component library consistent.',
    location: 'Kathmandu',
  },
  {
    id: 2,
    name: 'Bikash Thapa',
    email: 'bikash@example.edu',
    role: 'Student',
    bio: 'Interested in React performance and accessible UI patterns.',
    location: 'Pokhara',
  },
  {
    id: 3,
    name: 'Sita Gurung',
    email: 'sita@example.edu',
    role: 'Student',
    bio: 'Working on routing, forms, and data fetching for the Unit 2 API.',
    location: 'Lalitpur',
  },
  {
    id: 4,
    name: 'Niraj Rai',
    email: 'niraj@example.edu',
    role: 'Mentor',
    bio: 'Reviews pull requests and helps debug tricky hook dependencies.',
    location: 'Biratnagar',
  },
];

export function getUserById(id) {
  return USERS.find((u) => u.id === Number(id)) ?? null;
}
