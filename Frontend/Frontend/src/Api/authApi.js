export async function verifyOtp({ email, otp }) {
  const res = await fetch("http://localhost:8080/api/auth/verifyotp", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, otp }),
  });

  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.message);
    error.field = "otp";
    throw error;
  }

  return data;
}

export async function resendOtp({ email }) {
  const res = await fetch("http://localhost:8080/api/auth/resendotp", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email }),
  });

  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.message);
    error.field = "otp";
    throw error;
  }

  return data;
}

export async function loginUser({ email, password }) {
  const res = await fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.message);
    error.field = "password";
    error.status = res.status;
    throw error;
  }

  return {
    token: data.token,
    user: { name: data.name, role: data.role, email: data.email },
  };
}