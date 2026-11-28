const USERS_KEY = 'titipoleh_users';
const CURRENT_USER_KEY = 'titipoleh_current_user';
const ORDERS_KEY = 'titipoleh_orders';

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function getCurrentUser() {
  return readJson(CURRENT_USER_KEY, null);
}

export function logoutUser() {
  try {
    window.localStorage.removeItem(CURRENT_USER_KEY);
  } catch {
    // Ignore
  }
}

export function registerUser({ name, contact, password }) {
  const cleanName = name.trim();
  const cleanContact = contact.trim();
  const normalizedContact = cleanContact.toLowerCase();

  const users = readJson(USERS_KEY, []);
  const exists = users.some(
    (u) => u.contact.trim().toLowerCase() === normalizedContact
  );

  if (exists) {
    return {
      ok: false,
      error: 'Email atau No. WhatsApp ini sudah terdaftar. Silakan masuk.',
    };
  }

  const newUser = {
    id: `usr_${Date.now()}`,
    name: cleanName,
    contact: cleanContact,
    password,
  };

  writeJson(USERS_KEY, [...users, newUser]);

  const sessionUser = {
    id: newUser.id,
    name: newUser.name,
    contact: newUser.contact,
  };
  writeJson(CURRENT_USER_KEY, sessionUser);

  return { ok: true, user: sessionUser };
}

export function loginUser({ contact, password }) {
  const normalizedContact = contact.trim().toLowerCase();
  const users = readJson(USERS_KEY, []);

  const matched = users.find(
    (u) =>
      u.contact.trim().toLowerCase() === normalizedContact &&
      u.password === password
  );

  if (!matched) {
    return {
      ok: false,
      error: 'Email / No. WhatsApp atau password tidak sesuai.',
    };
  }

  const sessionUser = {
    id: matched.id,
    name: matched.name,
    contact: matched.contact,
  };
  writeJson(CURRENT_USER_KEY, sessionUser);

  return { ok: true, user: sessionUser };
}

export function getOrdersForUser(userId) {
  if (!userId) return [];
  const orders = readJson(ORDERS_KEY, []);
  return orders.filter((order) => order.userId === userId);
}

export function saveOrder(order) {
  const orders = readJson(ORDERS_KEY, []);
  const updated = [order, ...orders];
  writeJson(ORDERS_KEY, updated);
  return updated;
}
