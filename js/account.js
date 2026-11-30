// ==========================================
// QUEEN NOVA STYLE - ACCOUNT SYSTEM
// ==========================================


// REGISTER
async function registerUser(event) {

    event.preventDefault();

    const message = document.getElementById("registerMessage");

    const button = document.querySelector(
        "#registerForm .submit-button"
    );

    const fullName = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value;

    message.style.color = "#b78b4a";
    message.textContent = "Creating your account...";

    button.disabled = true;

    try {

        // CHECK SUPABASE
        if (!window.supabaseClient) {

            throw new Error(
                "Supabase connection is missing. Please check supabase.js."
            );

        }

        // CREATE ACCOUNT
        const { data, error } =
            await window.supabaseClient.auth.signUp({

                email: email,
                password: password,

                options: {
    data: {
        full_name: fullName,
        phone: phone
    },

    emailRedirectTo: "http://127.0.0.1:5500/Queen_style/account.html"
}

            });

        if (error) throw error;

        // SAVE PROFILE WHEN SESSION EXISTS
        if (data.user && data.session) {

            const { error: profileError } =
                await window.supabaseClient
                    .from("profiles")
                    .upsert({

                        id: data.user.id,
                        full_name: fullName,
                        phone: phone

                    });

            if (profileError) {

                console.error("Profile save error:", profileError.message);

            }

            message.style.color = "green";
            message.textContent = "Account created successfully!";

            setTimeout(function () {

                window.location.href = "customer_dashboard.html";

            }, 1500);

        } else {

            message.style.color = "#b78b4a";

            message.textContent =
                "Account created! Please verify your email before logging in.";

        }

    } catch (error) {

        console.error("Registration error:", error);

        message.style.color = "red";
        message.textContent = error.message;

    }

    button.disabled = false;

}


// LOGIN
async function loginUser(event) {

    event.preventDefault();

    const message = document.getElementById("loginMessage");

    const button = document.querySelector(
        "#loginForm .submit-button"
    );

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    message.style.color = "#b78b4a";
    message.textContent = "Signing in...";

    button.disabled = true;

    try {

        if (!window.supabaseClient) {

            throw new Error("Supabase is not connected.");

        }

        const { data, error } =
            await window.supabaseClient.auth.signInWithPassword({

                email: email,
                password: password

            });

        if (error) throw error;

        message.style.color = "green";
        message.textContent = "Login successful!";

        setTimeout(function () {

            window.location.href = "customer_dashboard.html";

        }, 1000);

    } catch (error) {

        console.error("Login error:", error);

        message.style.color = "red";
        message.textContent = error.message;

    }

    button.disabled = false;

}


// FORGOT PASSWORD
async function forgotPassword() {

    const email = document.getElementById("loginEmail").value.trim();

    if (!email) {

        alert("Enter your email address first.");

        return;

    }

    try {

        const { error } =
            await window.supabaseClient.auth.resetPasswordForEmail(email);

        if (error) throw error;

        alert("Password reset email sent. Check your inbox.");

    } catch (error) {

        alert(error.message);

    }

}


// LOGOUT
async function logoutUser() {

    try {

        const { error } =
            await window.supabaseClient.auth.signOut();

        if (error) throw error;

        window.location.href = "account.html";

    } catch (error) {

        alert(error.message);

    }

}


// GET CUSTOMER
async function getCurrentCustomer() {

    const { data, error } =
        await window.supabaseClient.auth.getUser();

    if (error) return null;

    return data.user;

}


// CHECK LOGIN
async function checkLoginStatus() {

    const { data, error } =
        await window.supabaseClient.auth.getSession();

    if (error) return null;

    return data.session;

}