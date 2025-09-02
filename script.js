<script type="module">

  // Import the functions you need from the SDKs you need

  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";

  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-analytics.js";

  // TODO: Add SDKs for Firebase products that you want to use

  // https://firebase.google.com/docs/web/setup#available-libraries


  // Your web app's Firebase configuration

  // For Firebase JS SDK v7.20.0 and later, measurementId is optional

  const firebaseConfig = {

    apiKey: "AIzaSyBfNXAF0KIPA40-5j4qoJx455UtmgEF2Y8",

    authDomain: "esp32remote-e614a.firebaseapp.com",

    databaseURL: "https://esp32remote-e614a-default-rtdb.firebaseio.com",

    projectId: "esp32remote-e614a",

    storageBucket: "esp32remote-e614a.firebasestorage.app",

    messagingSenderId: "963477221044",

    appId: "1:963477221044:web:4dcf2f03516367992a31e1",

    measurementId: "G-T06847NRHV"

  };


  // Initialize Firebase

  const app = initializeApp(firebaseConfig);

  const analytics = getAnalytics(app);

</script>