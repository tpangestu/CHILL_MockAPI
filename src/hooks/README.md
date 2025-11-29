# Custom Hooks Documentation

Folder ini berisi custom hooks yang digunakan di aplikasi CHILL ReactJS untuk meningkatkan reusability dan clean code.

## 📁 Struktur Hooks

```
src/hooks/
├── useAuth.js          # Authentication logic
├── useForm.js          # Form handling
├── useModal.js         # Modal state management
└── index.js            # Export semua hooks
```

---

## 🔐 useAuth

Hook untuk mengelola authentication logic (login, register, logout).

### Usage

```jsx
import { useAuth } from '../hooks';

const MyComponent = () => {
  const { user, login, logout, loading, error } = useAuth();

  // User data tersedia di 'user'
  // Call login() untuk login
  // Call logout() untuk logout
};
```

### API

- `user` - Data user yang sedang login (dari localStorage)
- `loading` - Boolean untuk loading state
- `error` - String error message
- `login(email, password)` - Function untuk login
- `register(userData)` - Function untuk register
- `logout()` - Function untuk logout
- `isAuthenticated()` - Check apakah user sudah login
- `setError(message)` - Set error message manually

### Digunakan di:
- [Login.jsx](../pages/Login.jsx) - Login form
- [Register.jsx](../pages/Register.jsx) - Register form
- [Profile.jsx](../pages/Profile.jsx) - Profile page
- [Navbar.jsx](../components/Navbar.jsx) - Navbar component

---

## 📝 useForm

Hook untuk mengelola form state dan handling.

### Usage

```jsx
import { useForm } from '../hooks';

const MyComponent = () => {
  const { values, handleChange, handleSubmit } = useForm(
    { email: '', password: '' },
    async (formData) => {
      // Handle submit logic here
      console.log(formData);
    }
  );

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        value={values.email}
        onChange={handleChange}
      />
    </form>
  );
};
```

### API

- `values` - Object berisi nilai form
- `errors` - Object berisi error messages per field
- `isSubmitting` - Boolean untuk submit state
- `handleChange(e)` - Handler untuk input change
- `handleSubmit(e)` - Handler untuk form submit
- `resetForm()` - Reset form ke nilai awal
- `setError(field, message)` - Set error untuk field tertentu
- `setFormValues(newValues)` - Update multiple values sekaligus

### Digunakan di:
- [Login.jsx](../pages/Login.jsx) - Login form
- [Register.jsx](../pages/Register.jsx) - Register form

---

## 🪟 useModal

Hook untuk mengelola modal state (open/close).

### Usage

```jsx
import { useModal } from '../hooks';

const MyComponent = () => {
  const { isOpen, data, openModal, closeModal } = useModal();

  return (
    <>
      <button onClick={() => openModal({ id: 1, name: 'Movie' })}>
        Open Modal
      </button>

      {isOpen && (
        <Modal onClose={closeModal}>
          <p>{data?.name}</p>
        </Modal>
      )}
    </>
  );
};
```

### API

- `isOpen` - Boolean untuk status modal (buka/tutup)
- `data` - Data yang dibawa saat membuka modal
- `openModal(modalData)` - Buka modal dengan optional data
- `closeModal()` - Tutup modal
- `toggleModal()` - Toggle modal (buka jika tutup, tutup jika buka)

### Bisa digunakan untuk:
- Movie detail modal
- Movie form modal
- Confirmation modal
- Any modal component

---

## 🚀 Import Hooks

Semua hooks bisa diimport dari satu file:

```jsx
// Import single hook
import { useAuth } from '../hooks';

// Import multiple hooks
import { useAuth, useForm, useModal } from '../hooks';
```

---

## 📌 Best Practices

1. **Gunakan useAuth** untuk semua logic authentication
2. **Gunakan useForm** untuk handle form state, jangan manual useState per field
3. **Gunakan useModal** untuk manage modal state yang banyak
4. **Selalu destructure** hanya property yang dibutuhkan dari hook
5. **Jangan modify** state hook secara langsung, gunakan function yang disediakan

---

## 📖 Example: Complete Login Component

```jsx
import { useNavigate } from "react-router-dom";
import { useAuth, useForm } from "../hooks";

const Login = () => {
  const navigate = useNavigate();
  const { login, loading, error, setError } = useAuth();

  const { values, handleChange, handleSubmit } = useForm(
    { email: "", password: "" },
    async (formData) => {
      if (!formData.email || !formData.password) {
        setError("Email dan password harus diisi");
        return;
      }

      const result = await login(formData.email, formData.password);
      if (result.success) {
        navigate("/home");
      }
    }
  );

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}

      <input
        name="email"
        value={values.email}
        onChange={handleChange}
        placeholder="Email"
      />

      <input
        name="password"
        type="password"
        value={values.password}
        onChange={handleChange}
        placeholder="Password"
      />

      <button type="submit" disabled={loading}>
        {loading ? "Loading..." : "Login"}
      </button>
    </form>
  );
};
```

---

Dibuat dengan ❤️ untuk CHILL ReactJS Project
