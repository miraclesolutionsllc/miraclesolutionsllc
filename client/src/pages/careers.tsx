import React, { useEffect, useState } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Job, searchJobs } from "@/data/jobs";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORMSPREE_ID";

const Careers: React.FC = () => {
  const [query, setQuery] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * 🔍 EXACT SAME SEARCH BEHAVIOR AS BEFORE
   */
  useEffect(() => {
    setJobs(searchJobs(query));
  }, [query]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);

    if (selectedJob) {
      formData.append("jobId", selectedJob.id);
      formData.append("jobTitle", selectedJob.title);
      formData.append("department", selectedJob.department);
      formData.append("employmentType", selectedJob.employmentType);
      formData.append("location", selectedJob.location);
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!res.ok) throw new Error();

      setSuccess(true);
      e.currentTarget.reset();
    } catch (err: any) {
      console.error("Form submission error:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unknown error occurred while submitting application.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-6">Careers</h1>

          {/* 🔍 SEARCH — powered by searchJobs() */}
          <input
            type="text"
            placeholder="Search jobs by keyword"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full mb-8 px-4 py-2 border rounded"
          />

          {/* JOB LIST */}
          <div className="grid gap-6">
            {jobs.length === 0 && (
              <div className="text-gray-500">
                No matching job openings found.
              </div>
            )}

            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white p-6 rounded shadow"
              >
                <h2 className="text-xl font-semibold">{job.title}</h2>

                <div className="text-sm text-gray-500 space-y-1">
                  <div>{job.location}</div>
                  <div>{job.employmentType}</div>
                  <div>{job.salary}</div>
                </div>

                <p className="mt-3 text-gray-700">{job.description}</p>

                <button
                  onClick={() => {
                    setSelectedJob(job);
                    setSuccess(false);
                    setError(null);
                  }}
                  className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* APPLY MODAL */}
        {selectedJob && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-full max-w-2xl p-6 relative">
              <button
                className="absolute top-3 right-3 text-gray-500"
                onClick={() => setSelectedJob(null)}
              >
                ✕
              </button>

              {success ? (
                 <div className="text-center py-10">
                    <h2 className="text-2xl font-semibold mb-4 text-green-600">
                      Thank you for submitting your application
                    </h2>

                    <p className="text-gray-700 mb-6">
                      Thank you for taking the time to apply. Our team will carefully review
                      your resume, and we’ll contact you if your experience aligns with our
                      requirements.
                    </p>

                    <button
                      onClick={() => setSelectedJob(null)}
                      className="mt-4 bg-blue-600 text-white px-6 py-2 rounded"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                <form onSubmit={handleSubmit} encType="multipart/form-data">
                  <h2 className="text-xl font-semibold mb-4">
                    Apply for {selectedJob.title}
                  </h2>

                  <div className="grid grid-cols-2 gap-4">
                    <input name="firstName" placeholder="First Name" required />
                    <input name="lastName" placeholder="Last Name" required />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <input name="email" type="email" placeholder="Email" required />
                    <input name="phone" placeholder="Phone" required />
                  </div>

                  <select name="visaStatus" className="mt-4 w-full" required>
                    <option value="">Visa / Work Authorization</option>
                    <option>US Citizen</option>
                    <option>Green Card</option>
                    <option>H1B</option>
                    <option>H4 EAD</option>
                    <option>L1</option>
                    <option>TN</option>
                    <option>O1</option>
                    <option>OPT/CPT</option>
                    <option>Other</option>
                  </select>

                  <div className="mt-4">
                    <label className="block mb-1 font-medium">Resume</label>
                    <input
                      type="file"
                      name="resume"
                      accept=".pdf,.doc,.docx"
                      required
                    />
                  </div>

                  <textarea
                    name="coverLetter"
                    placeholder="Cover Letter"
                    className="mt-4 w-full"
                    rows={4}
                  />

                  {/* Honeypot */}
                  <input
                    type="text"
                    name="_gotcha"
                    style={{ display: "none" }}
                  />

                  {error && (
                    <div className="text-red-600 mt-3">{error}</div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 w-full bg-blue-600 text-white py-2 rounded"
                  >
                    {submitting ? "Submitting..." : "Submit Application"}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
};

export default Careers;
