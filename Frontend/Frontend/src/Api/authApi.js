import { User, Users } from "lucide-react";
import { data, resolvePath } from "react-router-dom";

const USERS_KEY = "tf_users";
const delay = (ms = 500) => new Promise((resolvePath) => setTimeout(resolvePath, ms));


const getUsers = () => {
    const saved = JSON.parse(localStorage.getItem(USERS_KEY) || "null");
    if(saved) return saved;

    const seed = [
        {id: 1, name: "Nikhil singh", email: "admin@gmail.com", password: "admin123", role: "ADMIN"}, 
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(seed));
    return seed;
}

const savedUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

const fail = (message, field) => {
    const error = new Error(message);
    error.field = field;
    return error;
};

export async function registerUser({name, email, password}) {
        const res = await fetch('http://localhost:8080/api/auth/register', {
            method: 'POST',
            headers: {"content-type" : "application/json"},
            body: JSON.stringify({name, email, password})
        })

        const data = await res.json();
        if(!res.ok){
            const error = new Error(data.message);
            error.field = "email";
            throw error;
        }
    return data;      
}

export async function verifyOtp({email, otp}) {
    const res = await fetch ('http://localhost:8080/api/auth/verifyotp', {
        method: "POST",
        headers: {"content-type" : "application/json"},
        body: JSON.stringify({email, otp})
    })

    const data1 = await res.json();

    if(!res.ok){
        const error = new Error(data1.message);
        error.field = "otp";
        throw error;
    }

    return data1
}

export async function resendOtp({email}) {
    const res = await fetch ('http://localhost:8080/api/auth/resendotp', {
        method: "POST",
        headers: {"content-type" : "application/json"},
        body: JSON.stringify({email})
    });
    const data = await res.json();

    if(res.ok){
       const error = new Error (data.message);
       error.field = "otp";
       throw error;
    }
    return data;
}


export async function loginUser({ email, password }) {
  const res = await fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: {"content-type" : "application/json"},
    body: JSON.stringify({email, password})
  });

  const data = await res.json();

  if(!res.ok){
    const error = new Error(data.message);
    error.field = "password";
    error.status = res.status;
    throw error;
  }

  return{
    token: data.token,
    user: {name: data.name, role: data.role, email: data.email},
  };
}