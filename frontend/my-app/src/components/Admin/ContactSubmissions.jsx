import { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, getDocs, orderBy, query, updateDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';

const ContactSubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadSubmissions = async () => {
    setIsLoading(true);
    setError('');

    try {
      const submissionsQuery = query(
        collection(db, 'contactSubmissions'),
        orderBy('createdAt', 'desc')
      );
      const snapshot = await getDocs(submissionsQuery);
      setSubmissions(snapshot.docs.map((submission) => ({ id: submission.id, ...submission.data() })));
    } catch (loadError) {
      setError('Unable to load contact messages. Check your Firestore rules.');
      console.error('Contact submissions error:', loadError);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSubmissions();
  }, []);

  const markAsRead = async (submissionId) => {
    try {
      await updateDoc(doc(db, 'contactSubmissions', submissionId), { status: 'read' });
      setSubmissions((current) => current.map((submission) => (
        submission.id === submissionId ? { ...submission, status: 'read' } : submission
      )));
    } catch (updateError) {
      setError('Unable to update this message.');
      console.error('Contact submission update error:', updateError);
    }
  };

  const removeSubmission = async (submissionId) => {
    try {
      await deleteDoc(doc(db, 'contactSubmissions', submissionId));
      setSubmissions((current) => current.filter((submission) => submission.id !== submissionId));
    } catch (deleteError) {
      setError('Unable to delete this message.');
      console.error('Contact submission delete error:', deleteError);
    }
  };

  return (
    <section className="space-y-4 md:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">Contact Messages</h2>
          <p className="mt-1 text-sm text-gray-500">Messages submitted through the contact form</p>
        </div>
        <button onClick={loadSubmissions} className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700">
          Refresh
        </button>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      {isLoading && <p className="rounded-lg bg-white p-6 text-gray-500 shadow-md">Loading messages...</p>}
      {!isLoading && !submissions.length && <p className="rounded-lg bg-white p-6 text-gray-500 shadow-md">No contact messages yet.</p>}

      <div className="space-y-4">
        {submissions.map((submission) => (
          <article key={submission.id} className="rounded-lg bg-white p-4 shadow-md md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-gray-800">{submission.name}</h3>
                <a href={`mailto:${submission.email}`} className="text-sm text-blue-600 hover:underline">{submission.email}</a>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${submission.status === 'read' ? 'bg-gray-100 text-gray-600' : 'bg-green-100 text-green-700'}`}>
                {submission.status === 'read' ? 'Read' : 'New'}
              </span>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-gray-700">{submission.message}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {submission.status !== 'read' && (
                <button onClick={() => markAsRead(submission.id)} className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700">
                  Mark as read
                </button>
              )}
              <button onClick={() => removeSubmission(submission.id)} className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700">
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ContactSubmissions;
