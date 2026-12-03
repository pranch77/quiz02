// =========================================================
// Firebase Realtime Database 연결 설정 파일
// Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에서 복사한 값을 아래 빈칸("")에 채워 넣으세요.
// =========================================================

const firebaseConfig = {
  apiKey: "AIzaSyDkwGdArNPU85o6guj6ReWYr8a_cjx1GHU",
  authDomain: "quiz-e8c51.firebaseapp.com",
  databaseURL: "https://quiz-e8c51-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "quiz-e8c51",
  storageBucket: "quiz-e8c51.firebasestorage.app",
  messagingSenderId: "688023241309",
  appId: "1:688023241309:web:337c7337bf79a71662c3b4"
};


// Firebase 앱 초기화
firebase.initializeApp(firebaseConfig);

// 다른 HTML 파일(index.html, join.html, present.html)에서 공통으로 사용할 데이터베이스 객체
const db = firebase.database();