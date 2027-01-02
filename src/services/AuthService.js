
import api from '../utils/apiUrl';

const LOCAL_USERS_KEY = 'shop-local-users';

function getLocalUsers() {
  const users = localStorage.getItem(LOCAL_USERS_KEY);

  if (users) {
    return JSON.parse(users);
  }

  return [];
}

function saveLocalUsers(users) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

export async function login(credentials) {
  const username = credentials.username.trim();
  const password = credentials.password.trim();

  if (!username || !password) {
    throw new Error('Please enter username and password.');
  }

  try {
    const response = await api.post('/auth/login', {
      username,
      password,
    });

    return response.data;

  } catch (error) {

    const users = getLocalUsers();

    const user = users.find(function (item) {
      return (
        item.username.toLowerCase() === username.toLowerCase() &&
        item.password === password
      );
    });

    if (user) {
      return {
        ...user,
        token: `local-${user.id}`,
      };
    }

    throw new Error(
      error.response?.data?.message || 'Invalid username or password.'
    );
  }
}

export function register(userData) {
  const users = getLocalUsers();

  const username = userData.username.trim();
  const password = userData.password.trim();

  if (!username || !password) {
    throw new Error('Username and password are required.');
  }

  const userExists = users.find(function (user) {
    return user.username.toLowerCase() === username.toLowerCase();
  });

  if (userExists) {
    throw new Error('Username already exists.');
  }

  const newUser = {
    id: Date.now(),
    username: username,
    firstName: userData.firstName || username,
    lastName: userData.lastName || '',
    email: userData.email || `${username}@example.com`,
    image: '',
    password: password,
  };

  users.push(newUser);

  saveLocalUsers(users);

  return {
    ...newUser,
    token: `local-${newUser.id}`,
  };
}

export default {
  login,
  register,
};
