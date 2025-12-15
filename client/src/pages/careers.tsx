import { useState, useMemo } from "react";
import { useMutation } from "@tanstack/react-query";
import SEOHead from "@/components/seo-head";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Search, MapPin, Building2, Clock, DollarSign, Briefcase, CheckCircle } from "lucide-react";
import { allJobs, searchJobs, type Job } from "@/data/jobs";

const VISA_CATEGORIES = [
  "US Citizen",
  "Green Card Holder",
  "H1B Visa",
  "H4 EAD",
  "L1 Visa",
  "L2 EAD",
  "OPT",
  "CPT",
  "TN Visa",
  "O1 Visa",
  "Other Work Authorization"
];

export default function Careers() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const filteredJobs = useMemo(() => {
    return searchJobs(searchQuery);
  }, [searchQuery]);

  const applyMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const data: Record<string, string> = {};
      formData.forEach((value, key) => {
        if (key !== "resume") {
          data[key] = value as string;
        }
      });

      if (resumeFile) {
        const base64 = await fileToBase64(resumeFile);
        data.resumeFileName = resumeFile.name;
        data.resumeFileData = base64;
      }

      const res = await fetch(`/api/jobs/${selectedJob?.id}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to submit application");
      }
      return res.json();
    },
    onSuccess: () => {
      setShowApplicationForm(false);
      setShowThankYou(true);
      setResumeFile(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
    });
  };

  const handleApply = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    applyMutation.mutate(formData);
  };

  return (
    <>
      <SEOHead
        title="Careers - Miracle Solutions LLC"
        description="Join our team at Miracle Solutions LLC. Explore exciting career opportunities in software development, cloud migration, and quality assurance."
        keywords="careers, jobs, software developer jobs, C++ developer, mobile developer, IT careers"
      />
      <Navbar />
      
      <main className="min-h-screen bg-gray-50">
        <section className="bg-gradient-to-r from-corporate-blue to-blue-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl text-black md:text-5xl font-bold mb-4">Join Our Team</h1>
            <p className="text-xl text-black max-w-2xl">
              Build your career with us. We're looking for talented individuals who are passionate about technology and innovation.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <div className="flex gap-2 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search jobs by title, skills, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <p className="text-center text-sm text-gray-500 mt-2">
              Try searching: C++, mobile, developer, iOS, Android
            </p>
          </div>

          {filteredJobs.length === 0 ? (
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8 text-center">
                <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-500">
                  {searchQuery
                    ? "Try adjusting your search terms."
                    : "Check back later for new opportunities."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="max-w-4xl mx-auto space-y-4">
              <p className="text-sm text-gray-500">{filteredJobs.length} job{filteredJobs.length !== 1 ? "s" : ""} found</p>
              {filteredJobs.map((job) => (
                <Card key={job.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedJob(job)}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Badge variant="secondary" className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {job.location}
                          </Badge>
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Building2 className="w-3 h-3" />
                            {job.department}
                          </Badge>
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {job.employmentType}
                          </Badge>
                        </div>
                      </div>
                      {job.salary && (
                        <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          {job.salary}
                        </Badge>
                      )}
                    </div>
                    <p className="text-gray-600 line-clamp-2">{job.description.split('\n')[0]}</p>
                    <div className="mt-4 flex justify-end">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <Dialog open={!!selectedJob && !showApplicationForm} onOpenChange={(open) => !open && setSelectedJob(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedJob && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedJob.title}</DialogTitle>
                <DialogDescription className="flex flex-wrap gap-2 mt-2">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {selectedJob.location}
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Building2 className="w-3 h-3" />
                    {selectedJob.department}
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {selectedJob.employmentType}
                  </Badge>
                  {selectedJob.salary && (
                    <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      {selectedJob.salary}
                    </Badge>
                  )}
                </DialogDescription>
              </DialogHeader>
              
              <div className="mt-4 space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Job Description</h4>
                  <p className="text-gray-600 whitespace-pre-wrap">{selectedJob.description}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Requirements</h4>
                  <p className="text-gray-600 whitespace-pre-wrap">{selectedJob.requirements}</p>
                </div>

                <div className="pt-4 border-t">
                  <Button onClick={() => setShowApplicationForm(true)} className="w-full" size="lg">
                    Apply Now
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showApplicationForm} onOpenChange={setShowApplicationForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Apply for {selectedJob?.title}</DialogTitle>
            <DialogDescription>
              Please fill out the form below to submit your application.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleApply} className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input id="firstName" name="firstName" required />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input id="lastName" name="lastName" required />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input id="email" name="email" type="email" required />
              </div>
              <div>
                <Label htmlFor="phone">Phone *</Label>
                <Input id="phone" name="phone" type="tel" required />
              </div>
            </div>

            <div>
              <Label htmlFor="address">Street Address</Label>
              <Input id="address" name="address" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">City</Label>
                <Input id="city" name="city" />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input id="state" name="state" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="zipCode">ZIP Code</Label>
                <Input id="zipCode" name="zipCode" />
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <Input id="country" name="country" />
              </div>
            </div>

            <div>
              <Label htmlFor="visaCategory">Visa Category / Work Authorization *</Label>
              <Select name="visaCategory" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select your visa category" />
                </SelectTrigger>
                <SelectContent>
                  {VISA_CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="linkedinUrl">LinkedIn Profile URL</Label>
              <Input id="linkedinUrl" name="linkedinUrl" type="url" placeholder="https://linkedin.com/in/yourprofile" />
            </div>

            <div>
              <Label htmlFor="resume">Resume *</Label>
              <Input 
                id="resume" 
                name="resume" 
                type="file" 
                accept=".pdf,.doc,.docx"
                required
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              />
              <p className="text-xs text-gray-500 mt-1">Accepted formats: PDF, DOC, DOCX</p>
            </div>

            <div>
              <Label htmlFor="coverLetter">Cover Letter</Label>
              <Textarea 
                id="coverLetter" 
                name="coverLetter" 
                rows={4}
                placeholder="Tell us why you're interested in this position..."
              />
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setShowApplicationForm(false)}>
                Cancel
              </Button>
              <Button type="submit" className="flex-1" disabled={applyMutation.isPending}>
                {applyMutation.isPending ? "Submitting..." : "Submit Application"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={showThankYou} onOpenChange={setShowThankYou}>
        <DialogContent className="text-center">
          <div className="py-6">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <DialogTitle className="text-2xl mb-2">Thank You!</DialogTitle>
            <DialogDescription className="text-base">
              Your application has been submitted successfully. We will review your application and get back to you soon.
            </DialogDescription>
            <Button 
              className="mt-6" 
              onClick={() => {
                setShowThankYou(false);
                setSelectedJob(null);
              }}
            >
              Back to Job Listings
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </>
  );
}
