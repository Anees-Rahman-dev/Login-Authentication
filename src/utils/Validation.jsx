export const validateRegister = (form) => {
  const errors = {};

  if (!form.username || form.username.length < 3) {
    errors.username = "Minimum 3 characters required";
  }

  if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) {
    errors.email = "Invalid email format";
  }

  if (!form.password || form.password.length < 4) {
    errors.password = "Minimum 4 characters required";
  }

  return errors;
};