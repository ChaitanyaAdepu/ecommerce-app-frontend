import apiClient from "../utils/apiClient";

const tokenName = "token"

export function signup(user, profile) {
    const body = new FormData();
    body.append("name", user.name)
    body.append("email", user.email)
    body.append("password", user.password)
    body.append("deliveryAddress", user.deliveryAddress)
    const {data} = apiClient.post("/user/signup", body)
    localStorage.setItem(tokenName, data.token)
}

export function login(user) {
    const {data} = apiClient.post("/user/login", user)
    localStorage.setItem(tokenName, data.token)
}

export function getUser() {
    try {
        const jwt = localStorage.getItem(tokenName)
        return jwt
    } catch(err) {
        return null
    }
}