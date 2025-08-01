import { useState } from 'react'
import CryptoJS from 'crypto-js'
import { motion, AnimatePresence } from 'framer-motion'



const SECRET_SALT = 'mySuperSecretSalt123!';
const HASH_ROUNDS = 10;

function hashPassword(password) {
  let hash = password + SECRET_SALT;
  for (let i = 0; i < HASH_ROUNDS; i++) {
    hash = CryptoJS.HmacSHA256(hash, SECRET_SALT).toString(CryptoJS.enc.Hex);
  }
  return hash;
}


function App() {
  const [password, setPassword] = useState('');
  const [hashed, setHashed] = useState('');
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleHash = () => {
    setHashed(hashPassword(password));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (hashed) {
      await navigator.clipboard.writeText(hashed);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-indigo-200 to-purple-100 px-4">
      <motion.div
        className="w-full max-w-md bg-gradient-to-br from-white via-blue-100 to-indigo-100 rounded-3xl shadow-2xl p-8 flex flex-col items-center border-2 border-indigo-200/80 backdrop-blur-md"
        initial={{ rotate: -20, scale: 0.6, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1, boxShadow: "0 0 80px 10px #6d28d9cc" }}
        transition={{ type: 'spring', stiffness: 80, damping: 8, duration: 1.5 }}
      >
        <motion.h1
          className="text-3xl md:text-4xl font-extrabold mb-8 text-indigo-700 text-center drop-shadow-lg tracking-widest select-none"
          initial={{ scale: 0.5, opacity: 0, rotate: -10, textShadow: "0 0 0 #fff" }}
          animate={{ scale: 1.1, opacity: 1, rotate: 0, textShadow: "0 0 16px #818cf8, 0 0 8px #fff" }}
          transition={{ delay: 0.2, duration: 1, type: 'spring', bounce: 0.7 }}
        >
          <span className="animate-pulse">Password Hasher</span>
        </motion.h1>

        <motion.div
          className="relative w-full mb-6"
          initial={{ x: -120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 60 }}
        >
          <motion.input
            type={showPassword ? 'text' : 'password'}
            className="w-full px-4 py-3 pr-12 border-2 border-indigo-200 bg-white text-indigo-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-200 text-lg placeholder-indigo-300 shadow-inner shadow-indigo-200/30"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            whileFocus={{ scale: 1.08, boxShadow: '0 0 0 6px #818cf855' }}
            transition={{ type: 'spring', stiffness: 400 }}
          />
          <motion.button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword(v => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 hover:text-indigo-700 focus:outline-none drop-shadow-lg"
            tabIndex={0}
            whileHover={{ scale: 1.2, rotate: 20 }}
            whileTap={{ scale: 0.9, rotate: -20 }}
            transition={{ type: 'spring', stiffness: 500 }}
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9-4.03-9-7 0-1.07.37-2.09 1.03-2.97m2.1-2.53A9.97 9.97 0 0112 5c5 0 9 4.03 9 7 0 1.07-.37 2.09-1.03 2.97m-2.1 2.53A9.97 9.97 0 0112 19c-1.07 0-2.09-.37-2.97-1.03m-2.53-2.1A9.97 9.97 0 015 12c0-1.07.37-2.09 1.03-2.97m2.1-2.53A9.97 9.97 0 0112 5c1.07 0 2.09.37 2.97 1.03m2.53 2.1A9.97 9.97 0 0119 12c0 1.07-.37 2.09-1.03 2.97m-2.1 2.53A9.97 9.97 0 0112 19c-1.07 0-2.09-.37-2.97-1.03m-2.53-2.1A9.97 9.97 0 015 12" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </motion.button>
        </motion.div>
        <motion.button
          className="w-full bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold py-3 rounded-xl transition-all duration-200 shadow-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-300 tracking-widest text-lg border-2 border-indigo-200/80"
          onClick={handleHash}
          whileHover={{ scale: 1.08, rotate: -4, boxShadow: '0 0 16px #818cf8' }}
          whileTap={{ scale: 0.97, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <span className="drop-shadow animate-pulse">Hash Password</span>
        </motion.button>
        <AnimatePresence>
          {hashed && (
            <motion.div
              className="w-full flex flex-col items-center"
              initial={{ y: 80, scale: 0.7, opacity: 0, filter: 'blur(4px)' }}
              animate={{ y: 0, scale: 1, opacity: 1, filter: 'blur(0px)', rotate: 0 }}
              exit={{ y: 80, scale: 0.7, opacity: 0, filter: 'blur(4px)' }}
              transition={{ type: 'spring', stiffness: 120, damping: 10 }}
            >
              <motion.div
                className="break-all bg-gradient-to-br from-white via-blue-100 to-indigo-100 rounded-xl px-4 py-3 mb-3 text-indigo-700 text-base font-mono w-full text-center border-2 border-indigo-200/80 shadow-lg shadow-indigo-200/30"
                initial={{ rotate: -8, scale: 0.8, opacity: 0, filter: 'blur(4px)' }}
                animate={{ rotate: 0, scale: 1, opacity: 1, filter: 'blur(0px)' }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
              >
                {hashed}
              </motion.div>
              <motion.button
                className={`w-full bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold py-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 border-2 border-indigo-200/80 shadow-lg shadow-indigo-200/30 ${copied ? 'opacity-80' : ''}`}
                onClick={handleCopy}
                whileHover={{ scale: 1.08, rotate: 4, boxShadow: '0 0 16px #818cf8' }}
                whileTap={{ scale: 0.97, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <span className="drop-shadow animate-pulse">{copied ? 'Copied!' : 'Copy Hashed Password'}</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.p
          className="mt-8 text-xs text-indigo-500 text-center opacity-80 select-none tracking-wider"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          Hashing uses a secret salt and 10 rounds for extra security.
        </motion.p>
      </motion.div>
    </div>
  );
}

export default App
