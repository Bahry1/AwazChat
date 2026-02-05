// Basic Auth (Phone + Email) - FINAL

const AuthBasic = {
    state: {
        phone: null,
        email: null,
        token: null,
        isLoggedIn: false
    },

    loginWithPhone(phone, code) {
        if (!phone || !code) return false;

        this.state.phone = phone;
        this.state.token = "DUMMY_TOKEN_PHONE";
        this.state.isLoggedIn = true;
        return true;
    },

    loginWithEmail(email, password) {
        if (!email || !password) return false;

        this.state.email = email;
        this.state.token = "DUMMY_TOKEN_EMAIL";
        this.state.isLoggedIn = true;
        return true;
    },

    logout() {
        this.state.phone = null;
        this.state.email = null;
        this.state.token = null;
        this.state.isLoggedIn = false;
    },

    isAuthenticated() {
        return this.state.isLoggedIn && !!this.state.token;
    }
};

export default AuthBasic;
