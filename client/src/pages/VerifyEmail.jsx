import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

function VerifyEmail() {
  const { token } = useParams();
  const [message, setMessage] = useState('Verifying...');

  useEffect(() => {
    api.get(`/auth/verify-email/${token}`)
      .then((res) => setMessage(res.data.message))
      .catch((err) => setMessage(err.response?.data?.message || 'Verification failed'));
  }, [token]);

  return (
    <div className="max-w-md mx-auto px-4 py-8 text-center">
      <p>{message}</p>
      <Link to="/login" className="text-green-700 underline mt-3 inline-block">Go to Login</Link>
    </div>
  );
}

export default VerifyEmail;