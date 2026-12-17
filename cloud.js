// Google 登入與雲端存檔（Firebase Authentication + Cloud Firestore）
// 每個人的手帳存在 users/{登入帳號}/months/{年-月}，安全規則只讓本人讀寫。
import { firebaseConfig } from "./firebase-config.js";

const V = "10.12.2";
const cloud = { enabled: false, user: undefined };
window.lsgCloud = cloud;

const ready = () => { if (window.lsgOnUser) window.lsgOnUser(cloud.user); };

if (firebaseConfig && firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("貼上")) {
  try {
    const [{ initializeApp }, auth, fs] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`),
    ]);
    const app = initializeApp(firebaseConfig);
    const a = auth.getAuth(app);
    const db = fs.getFirestore(app);
    const ref = k => fs.doc(db, "users", cloud.user.uid, "months", k);

    Object.assign(cloud, {
      enabled: true,
      login: () => auth.signInWithPopup(a, new auth.GoogleAuthProvider()),
      logout: () => auth.signOut(a),
      // Firestore 不接受「陣列裡的陣列」，所以整個月份存成一段 JSON 文字
      get: async k => { const s = await fs.getDoc(ref(k)); return s.exists() ? JSON.parse(s.data().v || "null") : null; },
      set: (k, d) => fs.setDoc(ref(k), { v: JSON.stringify(d), t: fs.serverTimestamp() }),
    });

    auth.onAuthStateChanged(a, u => {
      cloud.user = u ? { uid: u.uid, email: u.email, name: u.displayName, photo: u.photoURL } : null;
      ready();
    });
  } catch (e) {
    console.warn("雲端功能沒有載入，先用這台電腦存檔", e);
    cloud.user = null; ready();
  }
} else {
  cloud.user = null; ready();
}
