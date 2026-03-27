// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword  } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCZlx92HsewGvxQMRmFEH7aFlDz3fYZHW4",
  authDomain: "luxe-mart-2d39a.firebaseapp.com",
  projectId: "luxe-mart-2d39a",
  storageBucket: "luxe-mart-2d39a.firebasestorage.app",
  messagingSenderId: "423195420359",
  appId: "1:423195420359:web:0b8bbc7e322e642d17c0e2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);



// inputs

const submitBtn = document.getElementById('lsubmit');
const errorMsg = document.getElementById('error-msg');

submitBtn.addEventListener('click', (event) => {
  event.preventDefault();

  const email = document.getElementById('lemail').value.trim();
  const password = document.getElementById('lpassword').value.trim();

  // clear previous error
  errorMsg.textContent = "";


  // 🔹 Validation
  if (!email || !password) {
    errorMsg.textContent = "All fields are required";
    return;
  }

  if (password.length < 6) {
    errorMsg.textContent = "Password must be at least 6 characters";
    return;
  }

  // 🔹 Firebase Signin
  signInWithEmailAndPassword (auth, email, password)
    .then((userCredential) => {
        const user = userCredential.user;
      errorMsg.style.color = "green";
      errorMsg.textContent = "Signed in successfully!";
      window.location.replace("index.html");
    })
    .catch((error) => {
      errorMsg.textContent = error.message;
    });
});

