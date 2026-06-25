import { useState } from 'react';
import api from '../services/api';

function SubmitAssignment({ assignmentId }) {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.post(`/assignments/${assignmentId}/submit`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Submission failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border rounded-lg p-4 max-w-md">
      <h3 className="font-semibold mb-3">Submit Assignment</h3>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-3 block"
      />
      <button
        type="submit"
        className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
      >
        Submit
      </button>
      {message && <p className="mt-2 text-sm">{message}</p>}
    </form>
  );
}

export default SubmitAssignment;