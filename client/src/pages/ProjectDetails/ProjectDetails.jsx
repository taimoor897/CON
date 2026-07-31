import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getProject } from "../services/projectService";
import CreateDeliveryModal from "../Delivery/CreateDeliveryModal";
import DailyReportModal from "../Reports/DailyReportModal";




export default function ProjectDetails() {
  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [photos, setPhotos] = useState(project?.photos || []);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);


  useEffect(() => {
    loadProject();
  }, []);

  const loadProject = async () => {
    try {
      const data = await getProject(id);
      setProject(data.project);
setPhotos(data.project.photos || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <h2 className="text-2xl font-semibold">Loading project...</h2>
      </DashboardLayout>
    );
  }

  if (!project) {
    return (
      <DashboardLayout>
        <h2 className="text-2xl font-semibold">Project not found.</h2>
      </DashboardLayout>
    );
  }


  const handleUpload = async () => {

  if (!selectedImage) {
    alert("Please select an image");
    return;
  }


  try {

    setUploading(true);


    const formData = new FormData();

    formData.append(
      "image",
      selectedImage
    );


    const response = await fetch(
      "http://localhost:5000/api/upload/project-image",
      {
        method:"POST",
        body:formData,
      }
    );


    const data = await response.json();


   await fetch(
  `http://localhost:5000/api/projects/${id}/photos`,
  {
    method:"POST",
    headers:{
      "Content-Type":"application/json",
    },
    body:JSON.stringify({
      url:data.url
    })
  }
);


setPhotos([
  ...photos,
  data.url
]);


    setSelectedImage(null);


    alert("Image uploaded");


  } catch(err){

    console.error(err);
    alert("Upload failed");

  } finally {

    setUploading(false);

  }

};

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}

        <div className="rounded-3xl bg-white p-8 shadow">

          <div className="flex flex-col justify-between gap-6 lg:flex-row">

            <div>
              <h1 className="text-4xl font-bold">
                {project.name}
              </h1>

              <p className="mt-2 text-lg text-slate-500">
                {project.client}
              </p>
            </div>

            <div className="w-full max-w-sm">

              <div className="mb-2 flex justify-between">

                <span className="font-medium">
                  Progress
                </span>

                <span className="font-bold">
                  {project.progress}%
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200">

                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{
                    width: `${project.progress}%`,
                  }}
                />

              </div>

            </div>

          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-4">

            <InfoCard
              title="Status"
              value={project.status}
            />

            <InfoCard
              title="Budget"
              value={`Rs. ${Number(project.budget).toLocaleString()}`}
            />

            <InfoCard
              title="Location"
              value={project.location || "Not specified"}
            />

            <InfoCard
              title="Client"
              value={project.client}
            />

          </div>

        </div>

        {/* Tabs */}

        <div className="flex flex-wrap gap-3">

          {[
            "overview",
            "photos",
            
            
            
            "share",
          ].map((tab) => (

            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-5 py-3 capitalize transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-white shadow hover:bg-slate-100"
              }`}
            >
              {tab}
            </button>

          ))}

        </div>
  

        {/* OVERVIEW */}

        {activeTab === "overview" && (

          <div className="grid gap-6 lg:grid-cols-2">

            <div className="rounded-3xl bg-white p-6 shadow">

              <h2 className="mb-4 text-2xl font-bold">
                Project Description
              </h2>

              <p className="leading-8 text-slate-600">
                {project.description ||
                  "No description has been added yet."}
              </p>

            </div>

            <div className="rounded-3xl bg-white p-6 shadow">

              <h2 className="mb-4 text-2xl font-bold">
                Project Information
              </h2>

       

              <div className="space-y-4">

                <InfoRow
                  label="Client"
                  value={project.client}
                />

                <InfoRow
                  label="Location"
                  value={project.location}
                />

                <InfoRow
                  label="Status"
                  value={project.status}
                />

                <InfoRow
                  label="Budget"
                  value={`Rs. ${Number(project.budget).toLocaleString()}`}
                />

                <InfoRow
                  label="Progress"
                  value={`${project.progress}%`}
                />

              </div>

            </div>

          </div>

        )}

        {/* PHOTOS */}

        {activeTab === "photos" && (

          <div className="rounded-3xl bg-white p-10 shadow">

            <h2 className="text-3xl font-bold">
              📷 Site Gallery
            </h2>

            <p className="mt-2 text-slate-500">
              Upload site photos to track project progress.
            </p>

            <div className="mt-8">

<input
  type="file"
  accept="image/*"
  className="block w-full rounded-xl border border-slate-300 p-3"
  onChange={(e) => {
    console.log(e.target.files[0]);
    setSelectedImage(e.target.files[0]);
  }}
/>
{
  selectedImage && (
    <p className="mt-2 text-green-600">
      Selected: {selectedImage.name}
    </p>
  )
}


<button
onClick={handleUpload}
disabled={uploading}
className="mt-4 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
>

{
uploading
?
"Uploading..."
:
"Upload Photo"
}

</button>

</div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">

              {
photos.length === 0 ? (

<div className="flex h-48 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300">

No Photos Yet

</div>

) : (

photos.map((photo,index)=>(

<img
key={index}
src={photo}
className="h-48 w-full rounded-2xl object-cover"
/>

))

)
}

            </div>

          </div>

        )}

        {/* TIMELINE */}

        {activeTab === "timeline" && (

          <div className="rounded-3xl bg-white p-8 shadow">

            <div className="flex items-center justify-between">

              <h2 className="text-3xl font-bold">
                Construction Timeline
              </h2>

              <button className="rounded-xl bg-blue-600 px-5 py-3 text-white">
                + Add Update
              </button>

            </div>

            <div className="mt-8 rounded-2xl border border-dashed p-10 text-center text-slate-500">

              No updates have been added yet.

            </div>

          </div>

        )}

        {/* DOCUMENTS */}

        {activeTab === "documents" && (

          <div className="rounded-3xl bg-white p-8 shadow">

            <div className="flex items-center justify-between">

              <h2 className="text-3xl font-bold">
                Project Documents
              </h2>

              <button className="rounded-xl bg-blue-600 px-5 py-3 text-white">
                Upload Document
              </button>

            </div>

            <div className="mt-8 rounded-2xl border border-dashed p-10 text-center text-slate-500">

              No documents uploaded.

            </div>

          </div>

        )}






        {/* SHARE */}

        {activeTab === "share" && (

          <div className="rounded-3xl bg-white p-8 shadow">

            <h2 className="text-3xl font-bold">
              Share Project
            </h2>

            <p className="mt-2 text-slate-500">
              Share this project with your client using a secure link.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

             <div className="mt-8 flex flex-wrap gap-4">

  <button
  onClick={() => {
    const shareLink = `${window.location.origin}/share/${project._id}`;

    navigator.clipboard.writeText(shareLink);

    alert("Share link copied!");
  }}
  className="rounded-xl bg-green-600 px-6 py-3 text-white hover:bg-green-700"
>
  Copy Share Link
</button>

<button
  onClick={() => setShowReportModal(true)}
  className="rounded-xl bg-green-600 px-5 py-3 text-white hover:bg-green-700"
>
  📝 Daily Site Report
</button>

{showReportModal && (
  <DailyReportModal
    project={project}
    onClose={() => setShowReportModal(false)}
    onSaved={() => {
      // Optional: refresh project data or reports
    }}
  />
)}


  <button
    onClick={() => {
      const subject = encodeURIComponent(
        `Project Update: ${project.name}`
      );

      const body = encodeURIComponent(
        `Hello,\n\nHere is the project update for ${project.name}.\n\nProject Link:\n${window.location.href}`
      );

      window.location.href =
        `mailto:?subject=${subject}&body=${body}`;
    }}
    className="rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
  >
    Share via Email
  </button>


  <button
    onClick={() => {
      window.print();
    }}
    className="rounded-xl bg-slate-700 px-6 py-3 text-white hover:bg-black"
  >
    Download PDF
  </button>

</div>

            </div>

          </div>

        )}

        {showDeliveryModal && (
  <CreateDeliveryModal
    project={project}
    onClose={() => setShowDeliveryModal(false)}
  />
)}

      </div>


    </DashboardLayout>
  );
}

function InfoCard({ title, value }) {
  return (
    <div className="rounded-2xl bg-slate-100 p-5">
      <p className="text-slate-500">{title}</p>

      <h2 className="mt-2 text-xl font-bold">
        {value}
      </h2>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between border-b pb-3">
      <span className="font-medium text-slate-500">
        {label}
      </span>

      <span className="font-semibold">
        {value || "-"}
      </span>
    </div>
  );
}